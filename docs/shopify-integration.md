# Shopify Integration Guide — Zamaria Dzyns

## 1. Overview

The website is architected with complete, production-ready **Shopify Storefront API** integration code.

The application allows seamless switching between a realistic **Mock Commerce Provider** (for offline design, client reviews, and local development) and the live **Shopify Provider** via environment variables without rewriting any UI or cart logic.

---

## 2. Environment Configuration

To connect your live Shopify store, edit `.env.local`:

```env
# Change provider from 'mock' to 'shopify'
COMMERCE_PROVIDER=shopify

# Your myshopify.com domain (e.g. zamaria-dzyns.myshopify.com)
SHOPIFY_STORE_DOMAIN=zamaria-dzyns.myshopify.com

# Storefront API Public Access Token
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_public_storefront_access_token_here

# Supported Shopify Storefront API Version
SHOPIFY_STOREFRONT_API_VERSION=2025-01
```

> **Security Note:** Only use a **Storefront API** public access token (`shpat_...` or Storefront app key). Never expose Shopify Admin API secrets on the client or in frontend environment variables.

---

## 3. Implemented GraphQL Operations

The Shopify provider (`src/lib/commerce/shopify/provider.ts`) implements the following GraphQL queries and mutations:

### Queries (`src/lib/commerce/shopify/queries.ts`)
* `GET_PRODUCTS_QUERY`: Fetches product collections with pagination (`first`, `after`), sorting, and tags.
* `GET_PRODUCT_BY_HANDLE_QUERY`: Retrieves single product details, full high-res media gallery, options (Size, Metal), and all variant SKUs.
* `GET_COLLECTIONS_QUERY`: Lists all public storefront collections.
* `GET_COLLECTION_PRODUCTS_QUERY`: Fetches products belonging to a specific collection handle (e.g. `dresses`, `jewellery`, `bridal-ensemble`).
* `SEARCH_PRODUCTS_QUERY`: Performs full-text Storefront API searches across titles, descriptions, and tags.
* `GET_CART_QUERY`: Retrieves an existing cart by ID with full cost breakdown and line merchandise details.

### Mutations (`src/lib/commerce/shopify/mutations.ts`)
* `CART_CREATE_MUTATION`: Creates a new cart session and returns a secure `checkoutUrl`.
* `CART_LINES_ADD_MUTATION`: Adds merchandise variants to the cart.
* `CART_LINES_UPDATE_MUTATION`: Modifies quantities of cart line items.
* `CART_LINES_REMOVE_MUTATION`: Removes lines from the cart session.

---

## 4. Checkout Flow

1. Customer adds pieces (individual or complete lookbook ensembles) to their shopping bag.
2. The cart session is created and managed directly in Shopify via Storefront API GraphQL mutations.
3. When the customer clicks **"Proceed to Checkout"**, they are redirected directly to Shopify's secure, PCI-DSS Level 1 compliant checkout page (`checkoutUrl`).
4. In **Mock Provider** mode, an informative modal indicates that the mock cart calculated subtotals accurately and guides the developer/client to configure Shopify credentials.

---

## 5. Automated Testing

Unit tests for data mapping and cart operations are located in `test/shopify-commerce.test.mjs`.

Run tests:
```bash
npm test
```
All GraphQL mapper functions (`mapShopifyProduct`, `mapShopifyCart`) and cart threshold calculations are tested.
