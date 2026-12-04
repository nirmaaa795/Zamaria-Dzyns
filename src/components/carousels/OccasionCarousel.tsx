"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { PlaceholderImage } from "../ui/PlaceholderImage";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";

const occasions = [
  {
    num: "01",
    title: "Weddings",
    tagline: "Regal Weaves & Heirlooms",
    aspect: "9/16" as const,
    heightClass: "h-[440px] sm:h-[500px]",
    href: "/collections/sarees",
  },
  {
    num: "02",
    title: "Festive Celebrations",
    tagline: "Chanderi Drapes & Polki",
    aspect: "3/4" as const,
    heightClass: "h-[360px] sm:h-[420px]",
    href: "/collections/dresses",
  },
  {
    num: "03",
    title: "Casual Elegance",
    tagline: "Linen Vests & Modern Silk",
    aspect: "4/5" as const,
    heightClass: "h-[420px] sm:h-[480px]",
    href: "/collections/clothing",
  },
  {
    num: "04",
    title: "Special Events",
    tagline: "Gala Gowns & Statement Cuffs",
    aspect: "3/4" as const,
    heightClass: "h-[370px] sm:h-[430px]",
    href: "/collections/jewellery",
  },
];

export function OccasionCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (trackRef.current) {
      const offset = direction === "left" ? -350 : 350;
      trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-zd-cream/40 py-16 md:py-24 border-b border-zd-border/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black tracking-tight">
              Dressed for Every Moment
            </h2>
            <p className="text-xs sm:text-sm text-zd-muted font-sans">
              From everyday celebrations to unforgettable occasions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="p-3 rounded-full border border-zd-border bg-zd-white text-zd-charcoal hover:border-zd-gold hover:text-zd-gold transition-colors shadow-xs"
              aria-label="Scroll left"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 rounded-full border border-zd-border bg-zd-white text-zd-charcoal hover:border-zd-gold hover:text-zd-gold transition-colors shadow-xs"
              aria-label="Scroll right"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Carousel with Alternating Heights & Oversized Typography */}
      <div
        ref={trackRef}
        className="flex items-end gap-6 sm:gap-8 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-12 pb-6 snap-x snap-mandatory"
      >
        {occasions.map((occ) => (
          <Link
            key={occ.num}
            href={occ.href}
            className={`group relative shrink-0 w-[270px] sm:w-[320px] ${occ.heightClass} snap-start flex flex-col justify-between bg-zd-white p-5 border border-zd-border hover:border-zd-gold transition-all duration-500 rounded-xs shadow-sm hover:shadow-xl`}
          >
            {/* Top Numerals & Line */}
            <div className="flex items-center justify-between pb-3 border-b border-zd-border/50">
              <span className="font-mono text-xs text-zd-gold font-bold">{occ.num}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-zd-muted group-hover:text-zd-gold transition-colors">
                Explore Edit →
              </span>
            </div>

            {/* Vertical Image Placeholder with Alternating Height */}
            <div className="my-3 flex-1 flex items-center justify-center overflow-hidden rounded-xs bg-zd-cream/30">
              <PlaceholderImage
                aspectRatio={occ.aspect}
                category="Occasion Edit"
                label={occ.title}
                border={false}
                className="h-full"
              />
            </div>

            {/* Oversized Occasion Typography */}
            <div className="pt-3 border-t border-zd-border/50">
              <h3 className="font-serif text-2xl sm:text-3xl text-zd-black group-hover:text-zd-gold transition-colors leading-tight">
                {occ.title}
              </h3>
              <p className="text-[11px] text-zd-muted tracking-wider uppercase font-sans mt-1">
                {occ.tagline}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
