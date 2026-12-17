export type ConsentCategory = "essential" | "preferences" | "analytics" | "advertising";

export type OptionalConsentCategory = Exclude<ConsentCategory, "essential">;

export interface ConsentPreferences {
  essential: true;
  preferences: boolean;
  analytics: boolean;
  advertising: boolean;
}

export interface ConsentRecord {
  version: number;
  timestamp: string;
  expiresAt: string;
  categories: ConsentPreferences;
  saleOfDataOptOut: boolean;
  gpcDetected: boolean;
}

export interface ShopifyConsentPayload {
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
  sale_of_data: boolean;
  headlessStorefront?: boolean;
  checkoutRootDomain?: string;
  storefrontRootDomain?: string;
  storefrontAccessToken?: string;
}

export type ShopifySyncStatus =
  | { status: "idle"; reason?: string }
  | { status: "not_configured"; reason: string }
  | { status: "domain_mismatch"; reason: string }
  | { status: "synced"; reason?: string }
  | { status: "error"; reason: string };
