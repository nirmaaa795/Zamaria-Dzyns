"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { PlaceholderImage } from "../ui/PlaceholderImage";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";

const sareeTypes = [
  {
    title: "Kanchipuram Sarees",
    detail: "TIMELESS TRADITION & REGAL ELEGANCE",
    aspect: "3/4" as const,
    href: "/collections/sarees",
  },
  {
    title: "Semi-Kanchipuram Sarees",
    detail: "TRADITION REIMAGINED FOR TODAY",
    aspect: "3/4" as const,
    href: "/collections/sarees",
  },
  {
    title: "Party Wear Sarees",
    detail: "DESIGNED TO MAKE YOU STAND OUT",
    aspect: "3/4" as const,
    href: "/collections/sarees",
  },
  {
    title: "Semi-Party Wear Sarees",
    detail: "EFFORTLESS ELEGANCE FOR EVERY CELEBRATION",
    aspect: "3/4" as const,
    href: "/collections/sarees",
  },
  {
    title: "Kerala Sarees",
    detail: "ROOTED IN CULTURE, DRAPED IN GRACE",
    aspect: "3/4" as const,
    href: "/collections/sarees",
  },
];

export function SareeEditCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (trackRef.current) {
      const offset = direction === "left" ? -320 : 320;
      trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-zd-ivory py-16 md:py-24 border-b border-zd-border/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        {/* Center Aligned Editorial Header */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black tracking-tight">
            The Saree Edit
          </h2>
          <p className="text-xs sm:text-sm text-zd-muted font-sans">
            Discover drapes that tell their own story.
          </p>
        </div>
      </div>

      {/* Continuous Right-to-Left Marquee (pauses on hover) */}
      <div className="overflow-hidden pt-8 pb-10">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-4 sm:gap-0 animate-marquee hover:[animation-play-state:paused]"
        >
          {[...sareeTypes, ...sareeTypes].map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="flex shrink-0">
              <Link
                href={item.href}
                className="group relative w-[250px] sm:w-[290px] flex flex-col bg-zd-white p-4 sm:p-5 rounded-xs border border-zd-border hover:border-zd-gold transform-gpu transition-all duration-300 ease-out hover:-translate-y-3 hover:scale-[1.04] hover:shadow-2xl hover:z-10"
              >
                <div className="overflow-hidden rounded-xs bg-zd-cream/50">
                  <PlaceholderImage
                    aspectRatio={item.aspect}
                    category="Saree Craft"
                    label={item.title}
                    border={false}
                  />
                </div>

                <div className="pt-4 border-t border-zd-border/60 mt-4 space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl text-zd-black group-hover:text-zd-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-zd-muted uppercase tracking-wider font-sans leading-tight">
                    {item.detail}
                  </p>
                </div>
              </Link>

              {/* Thin Gold Vertical Divider between cards */}
              <div className="hidden sm:flex items-center px-4">
                <div className="w-[2px] h-32 bg-zd-gold/30" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation Chevrons */}
      <div className="flex items-center justify-center gap-3 mt-2">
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
    </section>
  );
}
