"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { PlaceholderImage } from "../ui/PlaceholderImage";
import { gsap, registerGSAP, prefersReducedMotion } from "../../lib/animations/gsap";

export function JewelleryShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Opposing subtle scroll movement
      if (leftColRef.current && rightColRef.current) {
        gsap.to(leftColRef.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(rightColRef.current, {
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-zd-white py-20 md:py-32 border-b border-zd-border/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-zd-black tracking-tight leading-tight">
            The Finishing Touch
          </h2>

          <p className="text-xs sm:text-sm text-zd-muted font-sans">
            Little details. Lasting impressions.
          </p>
        </div>

        {/* 2-Column Asymmetrical Editorial Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Column 1: Imitation Jewellery */}
          <div ref={leftColRef} className="space-y-6">
            <div className="bg-zd-ivory p-6 sm:p-8 rounded-xs border border-zd-border/80 shadow-md hover:border-zd-gold transition-colors">
              <PlaceholderImage
                aspectRatio="4/5"
                category="Royal Heritage"
                label="Traditional Jewellery"
                sizeHint="4:5 Fine Polki & Gold"
              />

              <div className="pt-6 space-y-3">
                <div className="flex items-center justify-between border-b border-zd-border/60 pb-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-zd-black">
                    Imitation Jewellery
                  </h3>
                  <span className="font-mono text-xs text-zd-gold font-semibold">01</span>
                </div>

                <p className="text-xs sm:text-sm text-zd-charcoal/80 leading-relaxed font-sans">
                  Heirloom polki chokers, handcrafted temple bangles, and kundan chandelier earrings cast in 24k antique gold finishes.
                </p>

                <div className="pt-2">
                  <Link
                    href="/collections/jewellery"
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-zd-black hover:text-zd-gold transition-colors"
                  >
                    <span>Explore Collection</span>
                    <span className="text-zd-gold">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Anti-Tarnished Jewellery */}
          <div ref={rightColRef} className="space-y-6 md:pt-12">
            <div className="bg-zd-ivory p-6 sm:p-8 rounded-xs border border-zd-border/80 shadow-md hover:border-zd-gold transition-colors">
              <PlaceholderImage
                aspectRatio="1/1"
                category="Modern Sculpture"
                label="Contemporary Jewellery"
                sizeHint="1:1 Minimalist Cuffs"
              />

              <div className="pt-6 space-y-3">
                <div className="flex items-center justify-between border-b border-zd-border/60 pb-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-zd-black">
                    Anti-Tarnished Jewellery
                  </h3>
                  <span className="font-mono text-xs text-zd-gold font-semibold">02</span>
                </div>

                <p className="text-xs sm:text-sm text-zd-charcoal/80 leading-relaxed font-sans">
                  Fluid curved gold cuffs, geometric ear jackets, and modern everyday accents designed for effortless layering.
                </p>

                <div className="pt-2">
                  <Link
                    href="/collections/jewellery"
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-zd-black hover:text-zd-gold transition-colors"
                  >
                    <span>Explore Collection</span>
                    <span className="text-zd-gold">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
