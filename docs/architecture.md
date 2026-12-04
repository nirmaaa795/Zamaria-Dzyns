# Architecture & System Design — Zamaria Dzyns

## 1. Architectural Philosophy

Zamaria Dzyns is built as a modern headless e-commerce application using Next.js App Router. The core design principles are:

1. **Universal Commerce Layer:** UI components and React contexts interface only with the abstract `CommerceProvider` interface. Switching from mock to Shopify requires changing a single environment variable (`COMMERCE_PROVIDER=shopify`).
2. **Server-First Rendering:** Pages (`/`, `/shop`, `/collections/[handle]`, `/products/[handle]`) are React Server Components that fetch data at build or request time, optimizing Core Web Vitals and SEO.
3. **Optimized Client Boundaries:** Interactive features (cart drawer, lookbook hotspots, quick-add, filters, wishlist) run in isolated Client Components without hydrating unnecessary static page trees.
4. **Lightweight Footprint:** Built-in React state (`useReducer`, `useContext`), zero external icon packages (handcrafted inline SVGs), and zero heavy third-party state managers.

---

## 2. Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                     # Global Root Layout (Fonts, Cart/Wishlist Providers, Header, Footer)
│   ├── page.tsx                       # Homepage (13 Sections matching reference PDF order)
│   ├── shop/
│   │   └── page.tsx                   # Main Shop Catalogue
│   ├── collections/
│   │   └── [handle]/page.tsx          # Dynamic Collection routes (Dresses, Jewellery, etc.)
│   ├── products/
│   │   └── [handle]/page.tsx          # Dynamic Product Detail Page (PDP)
│   ├── search/
│   │   ├── page.tsx                   # Search container
│   │   └── SearchClient.tsx           # Search interactive client
│   ├── cart/
│   │   └── page.tsx                   # Dedicated Cart checkout overview
│   ├── wishlist/
│   │   └── page.tsx                   # Wishlist saved items
│   ├── about/
│   │   └── page.tsx                   # Brand story & philosophy
│   ├── contact/
│   │   └── page.tsx                   # Contact & concierge inquiry form
│   └── policies/
│       ├── shipping/page.tsx          # Shipping policy
│       ├── returns/page.tsx           # Returns policy
│       ├── privacy/page.tsx           # Privacy policy
│       └── terms/page.tsx             # Terms of service
├── components/
│   ├── layout/                        # Header, AnnouncementBar, MegaMenu, MobileMenu, SearchModal, Footer
│   ├── home/                          # HeroBanner, ValuePropsBar, CategoryView, CuratedEdit, Lookbook, etc.
│   ├── products/                      # ProductCard, ProductGrid, ProductDetailView, SizeGuideModal
│   ├── collections/                   # CatalogView (Faceted filters, sort, mobile filter sheet)
│   ├── cart/                          # CartDrawer (Slide-out mini-cart, free shipping meter)
│   └── icons/                         # ZamariaLogo, ZamariaPattern, custom SVG icons
├── lib/
│   ├── commerce/
│   │   ├── types.ts                   # Universal Product, Cart, Collection types
│   │   ├── index.ts                   # Commerce Provider switcher (mock vs shopify)
│   │   ├── mock/                      # Mock data catalogue & mock provider
│   │   └── shopify/                   # Storefront API queries, mutations, client & mapper
│   ├── animations/                    # GSAP registration & reduced motion utilities
│   └── utils/                         # Price formatting ($ USD), classNames utility
├── context/
│   ├── CartContext.tsx                # Cart state provider (useReducer & localStorage persistence)
│   └── WishlistContext.tsx            # Wishlist state provider (localStorage persistence)
└── styles/
    └── globals.css                    # Tailwind directives, custom scrollbars, monogram lattice classes
```

---

## 3. Data Flow

```
[ Browser / Customer ]
       │
       ▼
[ Next.js Server Components / Client Contexts ]
       │
       ▼
[ Commerce Provider Layer: `src/lib/commerce` ]
       │
       ├── (COMMERCE_PROVIDER=mock)    ──► [ Mock In-Memory Provider & Local Storage ]
       │
       └── (COMMERCE_PROVIDER=shopify) ──► [ Shopify Storefront API GraphQL Client ]
                                                       │
                                                       ▼
                                            [ Shopify Cloud & Hosted Checkout ]
```
