import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { InstagramIcon } from "../../components/icons";

export const metadata: Metadata = {
  title: "Social Media",
  description:
    "Follow Zamaria Dzyns on Instagram @zamariadzyns for opening updates, new arrivals, styling ideas, fabrics, and jewelry.",
};

const instagramUrl = "https://www.instagram.com/zamariadzyns?utm_source=qr";

export default function SocialMediaPage() {
  return (
    <InfoPageLayout
      eyebrow="About Zamaria"
      title="Social Media"
      subtitle="Follow Zamaria Dzyns on Instagram for opening updates, new arrivals, styling ideas and a closer look at our fabrics and jewelry."
    >
      <section className="p-6 sm:p-8 bg-zd-ivory/70 border border-zd-border rounded-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-zd-gold font-semibold">
            Official Instagram
          </p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-serif text-2xl sm:text-3xl text-zd-black hover:text-zd-gold transition-colors"
          >
            <InstagramIcon className="w-6 h-6 text-zd-gold" />
            <span>@zamariadzyns</span>
          </a>
          <p className="text-xs text-zd-muted">
            Tap to open Zamaria Dzyns on Instagram.
          </p>
        </div>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-zd-black text-zd-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors rounded-xs"
        >
          Open Instagram
        </a>
      </section>

      <section className="pt-4 border-t border-zd-border text-xs sm:text-sm text-zd-charcoal">
        <p>
          Need help with an order? Please use{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact Us
          </Link>
          . Keep order numbers, addresses and payment details out of public comments.
        </p>
      </section>
    </InfoPageLayout>
  );
}
