import React from "react";
import type { Metadata } from "next";
import HoverRevealCards, { CardItem } from "../../components/ui/cards";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore all Zamaria Dzyns collections — Ethnic Wear, Gowns, Sarees, and Jewellery.",
};

const collections: CardItem[] = [
  {
    id: "ethnic-wear",
    title: "Ethnic Wear",
    subtitle: "Blouses • Sharara • Garara • Lehenga • Kurta • Cord Set • Salwar",
    imageUrl: "/images/placeholder.png",
    href: "/collections/ethnic-wear",
  },
  {
    id: "gowns",
    title: "Gowns",
    subtitle: "Evening & Reception",
    imageUrl: "/images/placeholder.png",
    href: "/collections/gowns",
  },
  {
    id: "sarees",
    title: "Sarees",
    subtitle: "Kanchipuram • Semi-Kanchipuram • Party • Kerala Saree",
    imageUrl: "/images/placeholder.png",
    href: "/collections/sarees",
  },
  {
    id: "jewellery",
    title: "Jewellery",
    subtitle: "Imitation Jewellery • Anti-Tarnished Jewellery",
    imageUrl: "/images/placeholder.png",
    href: "/collections/jewellery",
  },
];

export default function CollectionsPage() {
  return (
    <main className="bg-zd-ivory min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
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
              Explore our signature collections crafted for every style, celebration, and occasion.
            </p>
          </div>
        </div>

        <HoverRevealCards items={collections} />
      </div>
    </main>
  );
}
