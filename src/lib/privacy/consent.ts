import { ConsentPreferences, ConsentRecord, OptionalConsentCategory } from "./types";

export const CONSENT_VERSION = 1;
export const CONSENT_COOKIE_NAME = "zamaria_consent";
export const CONSENT_STORAGE_KEY = "zamaria_cookie_consent";

const DEFAULT_CONSENT_MAX_AGE_DAYS = 180;

const OPTIONAL_FIRST_PARTY_COOKIES = [
  "_ga",
  "_gid",
  "_gat",
  "_fbp",
  "_fbc",
  "_shopify_y",
  "_shopify_s",
  "_shopify_sa_p",
  "_shopify_sa_t",
];

export function getConsentMaxAgeDays(): number {
  const raw = process.env.NEXT_PUBLIC_CONSENT_MAX_AGE_DAYS;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : DEFAULT_CONSENT_MAX_AGE_DAYS;
}

export function getDefaultPreferences(): ConsentPreferences {
  return {
    essential: true,
    preferences: false,
    analytics: false,
    advertising: false,
  };
}

export function detectGlobalPrivacyControl(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true;
}

export function createConsentRecord(
  partial: Partial<Pick<ConsentPreferences, OptionalConsentCategory>>,
  options?: {
    saleOfDataOptOut?: boolean;
    gpcDetected?: boolean;
    now?: number;
    maxAgeDays?: number;
  }
): ConsentRecord {
  const now = options?.now ?? Date.now();
  const maxAgeDays = options?.maxAgeDays ?? getConsentMaxAgeDays();
  const gpcDetected = options?.gpcDetected ?? detectGlobalPrivacyControl();
  const saleOfDataOptOut = gpcDetected ? true : Boolean(options?.saleOfDataOptOut);

  return {
    version: CONSENT_VERSION,
    timestamp: new Date(now).toISOString(),
    expiresAt: new Date(now + maxAgeDays * 86_400_000).toISOString(),
    categories: {
      essential: true,
      preferences: Boolean(partial.preferences),
      analytics: Boolean(partial.analytics),
      advertising: gpcDetected ? false : Boolean(partial.advertising),
    },
    saleOfDataOptOut,
    gpcDetected,
  };
}

export function parseConsentRecord(raw: string | null | undefined, now = Date.now()): ConsentRecord | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.expiresAt !== "string" ||
      !parsed.categories
    ) {
      return null;
    }

    const expiresMs = Date.parse(parsed.expiresAt);
    if (!Number.isFinite(expiresMs) || expiresMs <= now) {
      return null;
    }

    return {
      version: parsed.version,
      timestamp: typeof parsed.timestamp === "string" ? parsed.timestamp : new Date(now).toISOString(),
      expiresAt: parsed.expiresAt,
      categories: {
        essential: true,
        preferences: Boolean(parsed.categories.preferences),
        analytics: Boolean(parsed.categories.analytics),
        advertising: Boolean(parsed.categories.advertising),
      },
      saleOfDataOptOut: Boolean(parsed.saleOfDataOptOut),
      gpcDetected: Boolean(parsed.gpcDetected),
    };
  } catch {
    return null;
  }
}

export function isCategoryAllowed(
  record: ConsentRecord | null,
  category: "essential" | OptionalConsentCategory,
  gpcActive = false
): boolean {
  if (category === "essential") return true;
  if (!record) return false;
  if (Date.parse(record.expiresAt) <= Date.now()) return false;
  if (category === "advertising" && (gpcActive || record.saleOfDataOptOut)) {
    return false;
  }
  return record.categories[category] === true;
}

export function readStoredConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;

  try {
    const fromStorage = parseConsentRecord(window.localStorage.getItem(CONSENT_STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // Ignore blocked localStorage
  }

  try {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    const target = cookies.find((c) => c.startsWith(`${CONSENT_COOKIE_NAME}=`));
    if (target) {
      const value = decodeURIComponent(target.slice(CONSENT_COOKIE_NAME.length + 1));
      return parseConsentRecord(value);
    }
  } catch {
    // Ignore unavailable cookies
  }

  return null;
}

export function persistConsent(record: ConsentRecord): void {
  if (typeof window === "undefined") return;

  const serialized = JSON.stringify(record);
  const maxAgeSeconds = Math.max(
    60,
    Math.floor((Date.parse(record.expiresAt) - Date.now()) / 1000)
  );

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
  } catch {
    // Ignore blocked localStorage
  }

  try {
    const isHttps = window.location.protocol === "https:";
    const secureFlag = isHttps ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(serialized)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore blocked cookies
  }
}

export function cleanupOptionalCookies(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const hostname = window.location.hostname;
  const hostParts = hostname.split(".");
  const rootDomain =
    hostParts.length >= 2 ? `.${hostParts.slice(-2).join(".")}` : "";

  for (const name of OPTIONAL_FIRST_PARTY_COOKIES) {
    try {
      document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
      if (rootDomain && hostname !== "localhost") {
        document.cookie = `${name}=; Path=/; Domain=${rootDomain}; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
      }
    } catch {
      // Best-effort cleanup
    }
  }
}
