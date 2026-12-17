import test from "node:test";
import assert from "node:assert/strict";

// Mirror core pure consent logic from src/lib/privacy/consent.ts & shopifyPrivacy.ts
// so node --test runs cleanly without TS transpiler setup.

const CONSENT_VERSION = 1;

function createConsentRecord(partial, options = {}) {
  const now = options.now ?? 1700000000000;
  const maxAgeDays = options.maxAgeDays ?? 180;
  const gpcDetected = Boolean(options.gpcDetected);
  const saleOfDataOptOut = gpcDetected ? true : Boolean(options.saleOfDataOptOut);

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

function parseConsentRecord(raw, now = 1700000000000) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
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
    if (!Number.isFinite(expiresMs) || expiresMs <= now) return null;
    return {
      version: parsed.version,
      timestamp: parsed.timestamp,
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

function isCategoryAllowed(record, category, gpcActive = false, now = 1700000000000) {
  if (category === "essential") return true;
  if (!record) return false;
  if (Date.parse(record.expiresAt) <= now) return false;
  if (category === "advertising" && (gpcActive || record.saleOfDataOptOut)) return false;
  return record.categories[category] === true;
}

test("Optional tracking is blocked before consent while essential remains allowed", () => {
  assert.equal(isCategoryAllowed(null, "essential"), true);
  assert.equal(isCategoryAllowed(null, "preferences"), false);
  assert.equal(isCategoryAllowed(null, "analytics"), false);
  assert.equal(isCategoryAllowed(null, "advertising"), false);
});

test("Accepting optional cookies enables preferences, analytics, and advertising when GPC is off", () => {
  const record = createConsentRecord({ preferences: true, analytics: true, advertising: true });
  assert.equal(isCategoryAllowed(record, "essential"), true);
  assert.equal(isCategoryAllowed(record, "preferences"), true);
  assert.equal(isCategoryAllowed(record, "analytics"), true);
  assert.equal(isCategoryAllowed(record, "advertising"), true);
});

test("Rejecting or withdrawing consent blocks all optional categories", () => {
  const rejected = createConsentRecord({ preferences: false, analytics: false, advertising: false });
  assert.equal(isCategoryAllowed(rejected, "essential"), true);
  assert.equal(isCategoryAllowed(rejected, "preferences"), false);
  assert.equal(isCategoryAllowed(rejected, "analytics"), false);
  assert.equal(isCategoryAllowed(rejected, "advertising"), false);
});

test("Saving granular preferences only allows selected categories", () => {
  const granular = createConsentRecord({ preferences: true, analytics: true, advertising: false });
  assert.equal(isCategoryAllowed(granular, "preferences"), true);
  assert.equal(isCategoryAllowed(granular, "analytics"), true);
  assert.equal(isCategoryAllowed(granular, "advertising"), false);
});

test("Global Privacy Control enforces saleOfDataOptOut and blocks advertising even on Accept All", () => {
  const record = createConsentRecord(
    { preferences: true, analytics: true, advertising: true },
    { gpcDetected: true }
  );
  assert.equal(record.gpcDetected, true);
  assert.equal(record.saleOfDataOptOut, true);
  assert.equal(record.categories.advertising, false);
  assert.equal(isCategoryAllowed(record, "analytics", true), true);
  assert.equal(isCategoryAllowed(record, "advertising", true), false);
});

test("Disabling GPC later does not automatically enable previously saved advertising=false", () => {
  const savedWhileGpcOn = createConsentRecord(
    { preferences: true, analytics: true, advertising: true },
    { gpcDetected: true }
  );
  const reloadedWithoutGpc = parseConsentRecord(JSON.stringify(savedWhileGpcOn), 1700000000000);
  assert.equal(isCategoryAllowed(reloadedWithoutGpc, "advertising", false), false);
  assert.equal(reloadedWithoutGpc.saleOfDataOptOut, true);
});

test("Accepting optional cookies preserves existing saleOfDataOptOut when GPC is inactive", () => {
  const next = createConsentRecord(
    { preferences: true, analytics: true, advertising: false },
    { gpcDetected: false, saleOfDataOptOut: true }
  );
  assert.equal(next.saleOfDataOptOut, true);
  assert.equal(isCategoryAllowed(next, "preferences", false), true);
  assert.equal(isCategoryAllowed(next, "analytics", false), true);
  assert.equal(isCategoryAllowed(next, "advertising", false), false);
});

test("Expired, mismatched version, or malformed storage safely falls back to null", () => {
  assert.equal(parseConsentRecord("not-json{"), null);
  const expired = createConsentRecord({ analytics: true }, { now: 1700000000000, maxAgeDays: 1 });
  assert.equal(parseConsentRecord(JSON.stringify(expired), 1700000000000 + 2 * 86_400_000), null);
  const wrongVersion = { ...expired, version: 99 };
  assert.equal(parseConsentRecord(JSON.stringify(wrongVersion), 1700000000000), null);
});
