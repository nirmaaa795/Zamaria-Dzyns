export interface CollectionSubItem {
  name: string;
  href: string;
}

export interface CollectionCategoryItem {
  id: string;
  name: string;
  href: string;
  subItems?: CollectionSubItem[];
}

export interface FooterLinkItem {
  name: string;
  href?: string;
  action?: "cookie-preferences";
}

export const footerCollections: CollectionCategoryItem[] = [
  {
    id: "ethnic-wear",
    name: "Ethnic Wear",
    href: "/collections/ethnic-wear",
    subItems: [
      { name: "Blouses", href: "/collections/ethnic-wear?sub=blouses" },
      { name: "Sharara", href: "/collections/ethnic-wear?sub=sharara" },
      { name: "Garara", href: "/collections/ethnic-wear?sub=garara" },
      { name: "Lehenga", href: "/collections/ethnic-wear?sub=lehenga" },
      { name: "Kurta", href: "/collections/ethnic-wear?sub=kurta" },
      { name: "Cord Set", href: "/collections/ethnic-wear?sub=cord-set" },
      { name: "Salwar", href: "/collections/ethnic-wear?sub=salwar" },
    ],
  },
  {
    id: "gowns",
    name: "Gown",
    href: "/collections/gowns",
  },
  {
    id: "sarees",
    name: "Sarees",
    href: "/collections/sarees",
    subItems: [
      { name: "Kanchipuram", href: "/collections/sarees?sub=kanchipuram" },
      { name: "Semi Kanchipuram", href: "/collections/sarees?sub=semi-kanchipuram" },
      { name: "Party", href: "/collections/sarees?sub=party-wear" },
      { name: "Semi-Party", href: "/collections/sarees?sub=semi-party-wear" },
      { name: "Kerala Saree", href: "/collections/sarees?sub=kerala-saree" },
    ],
  },
  {
    id: "jewellery",
    name: "Jewellery",
    href: "/collections/jewellery",
    subItems: [
      { name: "Imitation Jewellery", href: "/collections/jewellery?sub=imitation-jewellery" },
      { name: "Anti-Tarnished Jewellery", href: "/collections/jewellery?sub=anti-tarnished-jewellery" },
    ],
  },
];

export const footerColumns: {
  id: string;
  heading: string;
  links: FooterLinkItem[];
}[] = [
  {
    id: "customer-care",
    heading: "Customer Care",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "Frequently Asked Questions", href: "/faq" },
      { name: "Size Guide", href: "/size-guide" },
      { name: "Jewelry Care", href: "/jewelry-care" },
      { name: "Fabric & Garment Care", href: "/garment-care" },
      { name: "Track Your Order", href: "/track-order" },
    ],
  },
  {
    id: "policies-legal",
    heading: "Policies & Legal",
    links: [
      { name: "Terms & Conditions", href: "/policies/terms" },
      { name: "Privacy Policy", href: "/policies/privacy" },
      { name: "Shipping & Delivery Policy", href: "/policies/shipping" },
      { name: "Return, Exchange & Refund Policy", href: "/policies/returns" },
      { name: "Cookie Preferences", action: "cookie-preferences" },
      { name: "Accessibility Statement", href: "/accessibility" },
      { name: "Privacy Choices", href: "/privacy-choices" },
    ],
  },
  {
    id: "about-zamaria",
    heading: "About Zamaria",
    links: [
      { name: "Our Story", href: "/about" },
      { name: "Our Store", href: "/our-store" },
      { name: "Careers", href: "/careers" },
      { name: "Store Location", href: "/store-location" },
      { name: "Social Media", href: "/social-media" },
    ],
  },
];
