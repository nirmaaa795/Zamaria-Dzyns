import { ConsentRecord, ShopifyConsentPayload, ShopifySyncStatus } from "./types";

declare global {
  interface Window {
    Shopify?: {
      loadFeatures?: (
        features: Array<{ name: string; version: string }>,
        callback: (error?: Error) => void
      ) => void;
      customerPrivacy?: {
        setTrackingConsent?: (
          consent: ShopifyConsentPayload,
          callback?: (result?: { error?: string }) => void
        ) => void;
        currentVisitorConsent?: () => Record<string, string>;
      };
    };
  }
}

const CONSENT_TRACKING_SCRIPT_URL =
  "https://cdn.shopify.com/shopifycloud/consent-tracking-api/v0.1/consent-tracking-api.js";

function getRootDomain(hostname: string): string {
  const clean = hostname.replace(/^https?:\/\//, "").split("/")[0].split(":")[0];
  const parts = clean.split(".");
  return parts.length >= 2 ? parts.slice(-2).join(".") : clean;
}

export function mapToShopifyConsent(
  record: ConsentRecord,
  gpcActive = false
): ShopifyConsentPayload {
  const checkoutDomain = process.env.NEXT_PUBLIC_SHOPIFY_CHECKOUT_DOMAIN || "";
  const storefrontDomain = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_DOMAIN || "";
  const storefrontToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

  const allowSaleOrShare = !(gpcActive || record.saleOfDataOptOut);

  return {
    preferences: record.categories.preferences,
    analytics: record.categories.analytics,
    marketing: record.categories.advertising,
    sale_of_data: allowSaleOrShare,
    ...(storefrontToken
      ? {
          headlessStorefront: true,
          checkoutRootDomain: checkoutDomain ? getRootDomain(checkoutDomain) : undefined,
          storefrontRootDomain: storefrontDomain ? getRootDomain(storefrontDomain) : undefined,
          storefrontAccessToken: storefrontToken,
        }
      : {}),
  };
}

export function checkShopifyPrivacyConfig(currentHostname?: string): ShopifySyncStatus {
  const checkoutDomain = process.env.NEXT_PUBLIC_SHOPIFY_CHECKOUT_DOMAIN || "";
  const storefrontToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

  if (!checkoutDomain || !storefrontToken) {
    return {
      status: "not_configured",
      reason:
        "Shopify Customer Privacy headless variables (NEXT_PUBLIC_SHOPIFY_CHECKOUT_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN) are not configured. Consent is saved locally and optional tracking remains blocked.",
    };
  }

  if (currentHostname) {
    const storefrontRoot = getRootDomain(currentHostname);
    const checkoutRoot = getRootDomain(checkoutDomain);
    if (storefrontRoot !== checkoutRoot) {
      return {
        status: "domain_mismatch",
        reason: `Current host (${currentHostname}) does not share a root domain with Shopify checkout domain (${checkoutDomain}). Shopify checkout consent cookies cannot sync across unrelated domains such as preview URLs.`,
      };
    }
  }

  return { status: "idle" };
}

function loadShopifyPrivacyScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Browser environment required"));
      return;
    }

    if (window.Shopify?.customerPrivacy?.setTrackingConsent) {
      resolve();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${CONSENT_TRACKING_SCRIPT_URL}"]`
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Shopify Customer Privacy API")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = CONSENT_TRACKING_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Shopify Customer Privacy API script"));
    document.head.appendChild(script);
  });
}

export async function syncShopifyCustomerPrivacy(
  record: ConsentRecord,
  gpcActive = false
): Promise<ShopifySyncStatus> {
  if (typeof window === "undefined") {
    return { status: "not_configured", reason: "Browser environment required" };
  }

  const precheck = checkShopifyPrivacyConfig(window.location.hostname);
  if (precheck.status !== "idle") {
    return precheck;
  }

  try {
    await loadShopifyPrivacyScript();

    const api = window.Shopify?.customerPrivacy;
    if (!api?.setTrackingConsent) {
      return {
        status: "error",
        reason: "Shopify Customer Privacy API loaded without setTrackingConsent.",
      };
    }

    const payload = mapToShopifyConsent(record, gpcActive);

    return await new Promise<ShopifySyncStatus>((resolve) => {
      api.setTrackingConsent!(payload, (result) => {
        if (result?.error) {
          resolve({ status: "error", reason: result.error });
        } else {
          resolve({ status: "synced" });
        }
      });
    });
  } catch (err) {
    return {
      status: "error",
      reason: err instanceof Error ? err.message : "Failed to sync consent with Shopify",
    };
  }
}
