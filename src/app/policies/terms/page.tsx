import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions governing boutique browsing, orders, and services at Zamaria Dzyns.",
};

export default function TermsPolicyPage() {
  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zd-white p-8 md:p-12 rounded-xs border border-zd-border shadow-xs space-y-6 text-xs text-zd-charcoal leading-relaxed">
          <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold block">
            Legal & Governance
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-zd-black">
            Terms of Service
          </h1>
          <p className="text-zd-muted text-[11px]">Last Updated: January 2026</p>

          <div className="space-y-4 pt-4 border-t border-zd-border">
            <h2 className="font-serif text-xl text-zd-black">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or placing an order on this website (zamariadzyns.com), you acknowledge and agree to be bound by these Terms of Service and applicable United States commercial regulations.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">2. Product Accuracy & Craft Variations</h2>
            <p>
              Zamaria Dzyns pieces are handcrafted by skilled artisans. Minor organic variations in hand embroidery, mirror alignment, and natural gemstone colorations are inherent hallmarks of artisanal craftsmanship and are not considered manufacturing defects.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">3. Pricing & Currency</h2>
            <p>
              All prices are listed in United States Dollars ($ USD). In the event a product is mistakenly listed at an incorrect price due to technical error, Zamaria Dzyns reserves the right to cancel or refund the affected order.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">4. Intellectual Property</h2>
            <p>
              The official Zamaria Dzyns brand identity, geometric ZD emblem, monogram lattice patterns, photography, and editorial copy are protected trademarks and intellectual property of Zamaria Dzyns LLC.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
