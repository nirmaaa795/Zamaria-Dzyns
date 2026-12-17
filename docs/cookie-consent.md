# Zamaria Dzyns — Cookie Consent & Privacy Integration Guide

This document explains how the Phase 3 cookie consent system works in this Next.js App Router storefront and how future analytics or marketing tools (e.g., Google Analytics, Meta Pixel) must integrate with it.

---

## 1. Existing Storage & Tracker Audit

- **Third-Party Analytics / Ad Scripts Installed:** None. No Google Analytics (`gtag`), Meta Pixel (`fbq`), or Google Tag Manager scripts are installed.
- **Browser Storage Reviewed:**
  - `zamaria_cart_id` (`localStorage`, `src/context/CartContext.tsx`) — **Essential:** Preserves the customer's cart session across pages and checkout.
  - `zamaria_wishlist_items` (`localStorage`, `src/context/WishlistContext.tsx`) — **User-initiated saved wishlist:** Only written when a visitor clicks the wishlist button on a product card/page; continues functioning reliably without tracking cross-site behavior.
  - `zamaria_cookie_consent` (`localStorage`) & `zamaria_consent` (first-party cookie, `SameSite=Lax`, configurable lifetime via `NEXT_PUBLIC_CONSENT_MAX_AGE_DAYS`, default `180` days) — **Essential:** Stores the visitor's consent version, timestamp, expiration, category choices, and sale/sharing opt-out state.

---

## 2. Consent Categories & Behavior

| Category | Default | Locked | Purpose |
| :--- | :--- | :--- | :--- |
| **Essential** | Enabled | Yes | Site security, session protection, cart & checkout (`zamaria_cart_id`, `zamaria_consent`). |
| **Preferences** | Disabled | No | Optional display & storefront preference memory. |
| **Analytics** | Disabled | No | Usage measurement and error diagnostics. |
| **Advertising** | Disabled | No | Campaign measurement and ad personalization. Blocked when Global Privacy Control (GPC) or Sale/Sharing opt-out is active. |

### Key Guarantees
- **Opt-in by default:** Optional tracking is completely blocked (`canTrack(...) === false`) until the visitor makes a choice.
- **Equal prominence:** The banner offers equally styled **Accept Optional Cookies** and **Reject Optional Cookies** actions alongside **Manage Preferences**.
- **Withdrawal & cookie cleanup:** Selecting **Reject Optional Cookies** or toggling a category off and clicking **Save My Choices** immediately updates state, removes known optional first-party cookies (`_ga`, `_gid`, `_gat`, `_fbp`, `_fbc`, `_shopify_y`, `_shopify_s`, `_shopify_sa_p`, `_shopify_sa_t`), and stops optional consumers.
- **Global Privacy Control (GPC):** If `navigator.globalPrivacyControl === true`, `saleOfDataOptOut` is enforced (`true`), `advertising` stays disabled, and accepting optional cookies will never override an active privacy opt-out.

---

## 3. How Future Integrations Must Gate Tracking

Use `useConsent()` from `@/context/ConsentContext` inside client components before initializing or firing any optional tracker:

```tsx
"use client";

import { useEffect } from "react";
import { useConsent } from "@/context/ConsentContext";

export function FutureAnalyticsGate() {
  const { isReady, canTrack } = useConsent();

  useEffect(() => {
    if (!isReady || !canTrack("analytics")) return;
    // Safe to initialize or fire analytics events only here
  }, [isReady, canTrack]);

  return null;
}
```

Use:
- `canTrack("preferences")` for optional UI/product display preference storage
- `canTrack("analytics")` for Google Analytics or behavioral analytics
- `canTrack("advertising")` for Meta Pixel / advertising tags

---

## 4. Shopify Customer Privacy API (Headless Storefronts)

Implemented in `src/lib/privacy/shopifyPrivacy.ts`:
- Maps Zamaria Dzyns categories to Shopify's four parameters:
  - `preferences` -> `preferences`
  - `analytics` -> `analytics`
  - `advertising` -> `marketing`
  - `!(gpcActive || saleOfDataOptOut)` -> `sale_of_data` (kept separate from `marketing`)
- Dynamically loads `https://cdn.shopify.com/shopifycloud/consent-tracking-api/v0.1/consent-tracking-api.js` **only** when required public headless environment variables are set and the storefront hostname shares a root domain with `NEXT_PUBLIC_SHOPIFY_CHECKOUT_DOMAIN`.
- **Important:** On preview domains (such as `*.vercel.app` or `localhost`) where the storefront host differs from Shopify's `myshopify.com` checkout domain, cross-domain consent cookies cannot synchronize with Shopify Checkout. In this state, `checkShopifyPrivacyConfig()` returns `"not_configured"` or `"domain_mismatch"`, optional tracking stays blocked, and no false sync success is reported.
