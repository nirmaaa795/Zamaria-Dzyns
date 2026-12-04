"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { PlaceholderImage } from "../ui/PlaceholderImage";
import { gsap, registerGSAP, prefersReducedMotion } from "../../lib/animations/gsap";

export function CinematicBannerSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Full-bleed curtain expansion on scroll
      if (curtainRef.current) {
        gsap.fromTo(
          curtainRef.current,
          { clipPath: "inset(8% 8% 8% 8%)", scale: 0.94 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }

      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-zd-black text-zd-ivory py-16 md:py-28 relative overflow-hidden border-b border-zd-charcoal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={curtainRef} className="relative w-full rounded-xs overflow-hidden shadow-2xl">
          {/* Large Cinematic Full-Width Placeholder */}
          <PlaceholderImage
            aspectRatio="16/9"
            category="Artisanal Heritage"
            label="Rooted in Tradition. Styled for Today."
            sizeHint="16:9 Cinematic Horizon"
            border={false}
            className="w-full min-h-[320px] md:min-h-[460px] opacity-90"
          />

          {/* Editorial Content: below image on mobile, overlay on desktop */}
          <div className="relative md:absolute md:inset-0 md:bg-gradient-to-t md:from-zd-black/90 md:via-zd-black/40 md:to-transparent flex items-end pt-6 px-2 pb-2 sm:p-8 md:p-16">
            <div ref={textRef} className="max-w-2xl space-y-4">

              <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-zd-ivory leading-tight">
                Rooted in Tradition. <br />
                <span className="italic font-serif text-zd-gold">Styled for Today.</span>
              </h2>

              <p className="text-sm sm:text-base text-zd-ivory/80 leading-relaxed font-sans max-w-lg">
                Where timeless craftsmanship meets contemporary expression.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="px-8 py-3.5 bg-zd-gold text-zd-black text-xs uppercase tracking-[0.2em] font-semibold hover:bg-zd-goldLight transition-all duration-300 rounded-xs shadow-md inline-block"
                >
                  Discover More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
