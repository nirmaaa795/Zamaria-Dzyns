# Zamaria Dzyns — Headless Shopify E-Commerce Website

A modern, responsive fashion e-commerce website for **Zamaria Dzyns**, a US-based women's clothing and fine jewellery boutique.

The architecture combines **SHEIN-inspired shopping efficiency** (high product discoverability, quick-add size selectors on hover, free shipping progress meters, faceted filters, and complete outfit bundle checkouts) with **Zamaria Dzyns' elegant black, gold, and ivory branding**.

---

## Technology Stack

- **Framework:** Next.js 15+ (App Router, Server Components first)
- **Language:** TypeScript (Strict mode enabled)
- **Styling:** Tailwind CSS with centralized design tokens
- **Animations:** GSAP + ScrollTrigger (respects `prefers-reduced-motion`)
- **State Management:** Native React (`useState`, `useContext`, `useReducer` — zero Redux/Zustand dependencies)
- **Iconography:** Custom handcrafted inline SVGs (zero external icon bundles)
- **Commerce Backend:** Universal Provider Pattern supporting both an in-memory **Mock Provider** and live **Shopify Storefront API** (GraphQL with hosted checkout).

---

## Getting Started

### 1. Installation

```bash
# Clone repository
git clone <repo-url>
cd "Zamaria Dzyns Web"

# Install dependencies
npm install
```

### 2. Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
# Switch between 'mock' and 'shopify'
COMMERCE_PROVIDER=mock

# Live Shopify Storefront API Credentials (used when COMMERCE_PROVIDER=shopify)
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=replace_with_real_token
SHOPIFY_STOREFRONT_API_VERSION=2025-01

# Public Site Configuration
NEXT_PUBLIC_SITE_NAME="Zamaria Dzyns"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_CURRENCY="USD"
NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD=150
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the boutique.

### 4. Run Automated Tests

Automated unit tests verify Shopify GraphQL response mapping, cart cost calculations, and provider contracts:

```bash
npm test
```

### 5. Production Build

```bash
npm run build
npm start
```

---

## Key Features

1. **Brand Identity & Design System:**
   - 80% Ivory (`#F8F4EC`), Cream (`#F1E8DA`), and White (`#FFFFFF`).
   - 15% Charcoal (`#211D1C`) and Deep Black (`#111111`).
   - 5% Gold Accents (`#C39A6B` and `#A88655`).
   - Cormorant Garamond for editorial headings; Inter for UI, pricing, and body typography.
   - Exact vector reproductions of the official geometric ZD monogram, wordmark, and repeating lattice pattern.

2. **Interactive Lookbook (*The Empress Bridal Ensemble*):**
   - Clickable golden hotspots (`+`) on the high-fashion bridal model.
   - Real-time product highlights: *Noorjehan Raw Silk Lehenga*, *24k Uncut Polki Choker*, and *Temple Gold Kada Pair*.
   - Single-click *"Add Complete Ensemble to Cart"* with automatic bundle savings ($500 off).

3. **High-Speed Shopping (SHEIN Usability):**
   - Quick-add size selection directly from product cards without leaving the catalog.
   - Dynamic slide-out mini-cart with animated Free Shipping progress meter ($150 threshold).
   - Instant search modal with live query matching and trending tags.
   - Faceted category, price, and size filters with a responsive mobile filter drawer.

4. **Modular Hero Architecture:**
   - Clean semantic slots ready for the upcoming custom scroll animation plugin.

5. **Shopify Integration Code:**
   - Fully implemented Storefront API GraphQL queries (`products`, `collections`, `search`) and cart mutations (`cartCreate`, `cartLinesAdd`, `cartLinesUpdate`, `cartLinesRemove`).
   - Ready for instant connection when live credentials are provided.

---

## Documentation

- [Architecture & Data Flow](docs/architecture.md)
- [Shopify Integration Guide](docs/shopify-integration.md)
- [Animation & Hero Plugin Guide](docs/animation-guide.md)
