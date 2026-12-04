"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { PlaceholderImage } from "../ui/PlaceholderImage";
import { gsap, registerGSAP, prefersReducedMotion } from "../../lib/animations/gsap";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const textSubRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    registerGSAP();
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Line-by-line / masked entrance
      gsap.fromTo(
        headlineRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.15 }
      );

      gsap.fromTo(
        textSubRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power3.out", delay: 0.35 }
      );

      // 2. Image mask reveal & scroll parallax
      if (imageWrapperRef.current) {
        gsap.fromTo(
          imageWrapperRef.current,
          { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)", scale: 1.08 },
          {
            clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
            scale: 1,
            duration: 1.4,
            ease: "power3.inOut",
            delay: 0.2,
          }
        );

        // Scroll parallax
        gsap.to(imageWrapperRef.current, {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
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
      className="relative w-full min-h-[85vh] lg:min-h-[92vh] flex items-center bg-zd-ivory pt-8 pb-16 lg:py-20 overflow-hidden border-b border-zd-border/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Asymmetrical Editorial Typography */}
          <div className="lg:col-span-6 space-y-6 z-10 order-2 lg:order-1">

            <h1
              ref={headlineRef}
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-zd-black leading-[1.04] tracking-tight"
            >
              Elegance, <br />
              <span className="italic font-serif font-light text-zd-black/90 ml-2 sm:ml-4">
                In Every
              </span>{" "}
              <br />
              <span className="text-zd-gold">Expression.</span>
            </h1>

            <p
              ref={textSubRef}
              className="text-sm sm:text-base text-zd-charcoal/80 max-w-md font-sans leading-relaxed"
            >
              Discover styles that celebrate tradition, individuality, and every moment in between.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/collections/bestsellers"
                className="px-8 py-3.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-zd-gold hover:text-zd-black transition-all duration-300 rounded-xs shadow-md group inline-flex items-center space-x-2"
              >
                <span>Explore Collections</span>
                <span className="text-zd-gold group-hover:translate-x-1 transition-transform">→</span>
              </Link>

              <Link
                href="/collections/sarees"
                className="px-6 py-3.5 bg-transparent border border-zd-border text-zd-black text-xs uppercase tracking-[0.2em] font-medium hover:border-zd-gold hover:text-zd-gold transition-colors rounded-xs"
              >
                The Saree Edit
              </Link>
            </div>
          </div>

          {/* Right Column: Large Editorial Image Placeholder */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            {/* Subtle decorative background frame */}
            <div className="absolute -top-4 -right-4 w-full h-full border border-zd-gold/40 rounded-xs hidden sm:block pointer-events-none" />

            <div ref={imageWrapperRef} className="relative z-10 shadow-2xl rounded-xs overflow-hidden">
              <PlaceholderImage
                aspectRatio="3/4"
                category="Campaign Editorial"
                label="Elegance In Every Expression"
                sizeHint="Primary Portrait Canvas"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
