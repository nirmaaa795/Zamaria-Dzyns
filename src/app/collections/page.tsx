import React from "react";
import type { Metadata } from "next";
import HoverRevealCards, { CardItem } from "../../components/ui/cards";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore all Zamaria Dzyns collections — Ethnic Wear, Gowns, Sarees, and Jewellery.",
};

interface CollectionSection {
  title: string;
  items: CardItem[];
}

const collectionSections: CollectionSection[] = [
  {
    title: "Ethnic Wear",
    items: [
      { id: "blouses", title: "Blouses", subtitle: "Ethnic Wear", imageUrl: "/images/placeholder.png", href: "/collections/ethnic-wear?sub=blouses" },
      { id: "sharara", title: "Sharara", subtitle: "Ethnic Wear", imageUrl: "/images/placeholder.png", href: "/collections/ethnic-wear?sub=sharara" },
      { id: "garara", title: "Garara", subtitle: "Ethnic Wear", imageUrl: "/images/placeholder.png", href: "/collections/ethnic-wear?sub=garara" },
      { id: "lehenga", title: "Lehenga", subtitle: "Ethnic Wear", imageUrl: "/images/placeholder.png", href: "/collections/ethnic-wear?sub=lehenga" },
      { id: "kurta", title: "Kurta", subtitle: "Ethnic Wear", imageUrl: "/images/placeholder.png", href: "/collections/ethnic-wear?sub=kurta" },
      { id: "cord-set", title: "Cord Set", subtitle: "Ethnic Wear", imageUrl: "/images/placeholder.png", href: "/collections/ethnic-wear?sub=cord-set" },
      { id: "salwar", title: "Salwar", subtitle: "Ethnic Wear", imageUrl: "/images/placeholder.png", href: "/collections/ethnic-wear?sub=salwar" },
    ],
  },
  {
    title: "Gowns",
    items: [
      { id: "gowns", title: "Gowns", subtitle: "Evening & Reception", imageUrl: "/images/placeholder.png", href: "/collections/gowns" },
    ],
  },
  {
    title: "Sarees",
    items: [
      { id: "kanchipuram", title: "Kanchipuram", subtitle: "Sarees", imageUrl: "/images/placeholder.png", href: "/collections/sarees?sub=kanchipuram" },
      { id: "semi-kanchipuram", title: "Semi-Kanchipuram", subtitle: "Sarees", imageUrl: "/images/placeholder.png", href: "/collections/sarees?sub=semi-kanchipuram" },
      { id: "party-wear", title: "Party Wear", subtitle: "Sarees", imageUrl: "/images/placeholder.png", href: "/collections/sarees?sub=party-wear" },
      { id: "semi-party-wear", title: "Semi-Party Wear", subtitle: "Sarees", imageUrl: "/images/placeholder.png", href: "/collections/sarees?sub=semi-party-wear" },
      { id: "kerala-saree", title: "Kerala Saree", subtitle: "Sarees", imageUrl: "/images/placeholder.png", href: "/collections/sarees?sub=kerala-saree" },
    ],
  },
  {
    title: "Jewellery",
    items: [
      { id: "imitation-jewellery", title: "Imitation Jewellery", subtitle: "Jewellery", imageUrl: "/images/placeholder.png", href: "/collections/jewellery?sub=imitation-jewellery" },
      { id: "anti-tarnished-jewellery", title: "Anti-Tarnished Jewellery", subtitle: "Jewellery", imageUrl: "/images/placeholder.png", href: "/collections/jewellery?sub=anti-tarnished-jewellery" },
    ],
  },
];

export default function CollectionsPage() {
  return (
    <main className="bg-zd-ivory min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-zd-gold/60" />
            <span className="text-[11px] uppercase tracking-[0.25em] text-zd-gold font-semibold">
              Curated Departments
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-zd-black tracking-tight">
            Our Collections
          </h1>
          <p className="text-sm sm:text-base text-zd-muted max-w-lg font-sans">
            Explore our signature collections and sub-categories crafted for every style, celebration, and occasion.
          </p>
        </div>

        {collectionSections.map((section) => (
          <section key={section.title} className="space-y-6">
            <div className="flex items-center gap-4 border-b border-zd-border/80 pb-3">
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-zd-black tracking-tight">
                {section.title}
              </h2>
            </div>
            <HoverRevealCards items={section.items} />
          </section>
        ))}
      </div>
    </main>
  );
}
