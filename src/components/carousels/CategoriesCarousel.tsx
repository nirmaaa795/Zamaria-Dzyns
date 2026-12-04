"use client";

import React from "react";
import HoverRevealCards, { CardItem } from "../ui/cards";

const categories: CardItem[] = [
  {
    id: "ethnic-wear",
    title: "Ethnic Wear",
    subtitle: "ROOTED IN TRADITION",
    imageUrl: "/images/placeholder.png",
    href: "/collections/ethnic-wear",
  },
  {
    id: "gowns",
    title: "Gowns",
    subtitle: "MADE FOR GRAND MOMENTS",
    imageUrl: "/images/placeholder.png",
    href: "/collections/gowns",
  },
  {
    id: "sarees",
    title: "Sarees",
    subtitle: "DRAPED IN ELEGANCE",
    imageUrl: "/images/placeholder.png",
    href: "/collections/sarees",
  },
  {
    id: "jewellery",
    title: "Jewellery",
    subtitle: "DETAILS THAT DEFINE YOU",
    imageUrl: "/images/placeholder.png",
    href: "/collections/jewellery",
  },
];

export function CategoriesCarousel() {
  return (
    <section className="bg-zd-ivory py-16 md:py-24 border-b border-zd-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black tracking-tight">
              Explore Our World
            </h2>
            <p className="text-xs sm:text-sm text-zd-muted max-w-md font-sans">
              Something beautiful for every style, every mood, and every occasion.
            </p>
          </div>
        </div>

        <HoverRevealCards items={categories} />
      </div>
    </section>
  );
}
