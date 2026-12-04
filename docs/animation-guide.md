# Animation & Hero Integration Guide — Zamaria Dzyns

## 1. Animation Setup

The project uses **GSAP 3** and **ScrollTrigger** for selective, performance-conscious micro-interactions and reveals:
* Section entrances (`animateFadeUp`, `animateStagger`)
* Lookbook hotspot pulsating micro-animations
* Smooth drawer slide-outs and backdrop blurs

All animations are defined in `src/lib/animations/gsap.ts` and strictly respect `prefers-reduced-motion`. When a customer has reduced motion enabled in their operating system, animations degrade gracefully to instant visibility.

---

## 2. Hero Component Architecture & Future Scroll Animation Hook

As requested, the homepage hero section (`src/components/home/HeroBanner.tsx`) is currently delivered as a visually complete, modular static section. **No custom scroll animation has been invented or applied to the hero.**

The component is engineered with semantic slots and forwardable ref hooks to make plugging in your upcoming custom scroll animation seamless.

### Component Structure:
```tsx
// src/components/home/HeroBanner.tsx
<section
  ref={heroRef}
  id="hero-banner"
  data-section="hero"
>
  {/* Background Campaign Image Slot */}
  <div ref={imageRef} data-slot="hero-image">
    <Image ... />
  </div>

  {/* Content Container Slot */}
  <div data-slot="hero-content">
    <h1 ref={headlineRef} data-slot="hero-headline">...</h1>
    ...
  </div>
</section>
```

### How to Attach Your Custom Scroll Animation Later:

1. Create your custom animation hook or component (e.g. `src/components/animations/HeroScrollAnimation.tsx`).
2. Attach GSAP ScrollTrigger to `#hero-banner` (or pass `heroRef`, `imageRef`, `headlineRef` directly):
   ```tsx
   "use client";

   import { useEffect, useRef } from "react";
   import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

   export function useHeroScrollAnimation() {
     const heroRef = useRef<HTMLDivElement>(null);
     const imageRef = useRef<HTMLDivElement>(null);
     const headlineRef = useRef<HTMLHeadingElement>(null);

     useEffect(() => {
       if (!heroRef.current) return;

       const ctx = gsap.context(() => {
         // >>> INSERT YOUR CUSTOM SCROLL ANIMATION HERE <<<
         // Example pin, zoom, scrub, or multi-panel transition:
         // ScrollTrigger.create({
         //   trigger: heroRef.current,
         //   start: "top top",
         //   end: "+=100%",
         //   pin: true,
         //   scrub: 1,
         // });
       }, heroRef);

       return () => ctx.revert();
     }, []);

     return { heroRef, imageRef, headlineRef };
   }
   ```
3. In `src/components/home/HeroBanner.tsx` or `src/app/page.tsx`, pass your refs or import your animation wrapper. No other section of the site needs to be refactored.
