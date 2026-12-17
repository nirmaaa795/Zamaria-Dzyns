import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Our Store",
  description:
    "Coming soon to Tang City Plaza, 4899 Hwy 6, Unit 108D, Missouri City, TX 77459 — sarees, outfits, dress materials, and jewelry.",
};

export default function OurStorePage() {
  return (
    <InfoPageLayout
      eyebrow="About Zamaria"
      title="Our Store"
      subtitle="Coming soon to Missouri City, Texas"
    >
      <section className="p-5 bg-zd-ivory/70 border border-zd-border rounded-xs">
        <p className="text-sm text-zd-black font-medium">
          Find us at Tang City Plaza, 4899 Hwy 6, Unit 108D, Missouri City, TX 77459.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-zd-black">What you&apos;ll find</h2>
        <div className="space-y-3 text-xs sm:text-sm text-zd-charcoal">
          <div className="p-4 bg-zd-ivory/50 border border-zd-border rounded-xs space-y-1">
            <h3 className="font-semibold text-zd-black">Sarees and blouses</h3>
            <p>
              Explore colors, fabrics and borders. Check each saree listing to see whether a blouse piece is included and how it is packed.
            </p>
          </div>
          <div className="p-4 bg-zd-ivory/50 border border-zd-border rounded-xs space-y-1">
            <h3 className="font-semibold text-zd-black">Outfits and dress materials</h3>
            <p>
              Browse lehengas, kurtis, churidars, gowns, coordinated sets and dress materials. Check each listing for the pieces included.
            </p>
          </div>
          <div className="p-4 bg-zd-ivory/50 border border-zd-border rounded-xs space-y-1">
            <h3 className="font-semibold text-zd-black">Jewelry and accessories</h3>
            <p>
              Explore imitation, fashion and anti-tarnish jewelry to pair with a new outfit or a favorite you already own.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">Plan your visit</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Check{" "}
          <Link href="/store-location" className="text-zd-gold underline hover:text-zd-black">
            Store Location
          </Link>{" "}
          for opening updates and directions before traveling. For questions about a particular piece, send us the product link through{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact Us
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold uppercase tracking-wider">
          <Link href="/store-location" className="text-zd-gold hover:underline">
            Store Location
          </Link>
          <span className="text-zd-muted">/</span>
          <Link href="/size-guide" className="text-zd-gold hover:underline">
            Size Guide
          </Link>
          <span className="text-zd-muted">/</span>
          <Link href="/social-media" className="text-zd-gold hover:underline">
            Social Media
          </Link>
        </div>
      </section>
    </InfoPageLayout>
  );
}
