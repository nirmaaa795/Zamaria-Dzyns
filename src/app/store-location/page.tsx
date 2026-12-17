import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Store Location",
  description:
    "Visit Zamaria Dzyns LLC at Tang City Plaza, 4899 Hwy 6, Unit 108D, Missouri City, TX 77459.",
};

export default function StoreLocationPage() {
  return (
    <InfoPageLayout
      eyebrow="About Zamaria"
      title="Store Location"
      subtitle="Coming soon to Missouri City, Texas"
    >
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 bg-zd-ivory/70 border border-zd-border rounded-xs space-y-2">
          <h2 className="font-serif text-2xl text-zd-black">Address</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            Zamaria Dzyns LLC
            <br />
            Tang City Plaza
            <br />
            4899 Hwy 6, Unit 108D
            <br />
            Missouri City, TX 77459
          </p>
          <div className="pt-2">
            <a
              href="https://maps.google.com/?q=4899+Hwy+6+Unit+108D+Missouri+City+TX+77459"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors rounded-xs"
            >
              Get Directions
            </a>
          </div>
        </div>

        <div className="p-6 bg-zd-ivory/70 border border-zd-border rounded-xs space-y-2">
          <h2 className="font-serif text-2xl text-zd-black">Store Hours &amp; Updates</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            Our Missouri City store is opening soon. Store hours will be published here once confirmed. Follow us on{" "}
            <Link href="/social-media" className="text-zd-gold underline hover:text-zd-black">
              Instagram (@zamariadzyns)
            </Link>{" "}
            for opening updates, or reach out via{" "}
            <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
              Contact Us
            </Link>{" "}
            before traveling.
          </p>
        </div>
      </section>
    </InfoPageLayout>
  );
}
