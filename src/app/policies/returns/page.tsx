import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns & Exchanges Policy",
  description: "30-day return policy, exchange procedures, and refund guidelines for Zamaria Dzyns.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zd-white p-8 md:p-12 rounded-xs border border-zd-border shadow-xs space-y-6 text-xs text-zd-charcoal leading-relaxed">
          <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold block">
            Client Services
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-zd-black">
            Returns & Exchanges Policy
          </h1>
          <p className="text-zd-muted text-[11px]">Last Updated: January 2026</p>

          <div className="space-y-4 pt-4 border-t border-zd-border">
            <h2 className="font-serif text-xl text-zd-black">1. 30-Day Returns &amp; Exchanges</h2>
            <p>
              We want you to feel extraordinary in every piece you select from Zamaria Dzyns. If your purchase does not meet your expectations, eligible items may be returned within <strong>30 days of delivery</strong> for a full refund to your original payment method or store credit.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">2. Eligibility Conditions</h2>
            <p>To qualify for a refund or size exchange:</p>
            <ul className="list-disc list-inside space-y-1 text-zd-muted">
              <li>Garments must be unworn, unwashed, unaltered, and free of makeup, perfume, or deodorant marks.</li>
              <li>All original designer tags, spare embellishment packets, and branded packaging must be attached.</li>
              <li>Jewellery items must be returned inside their original velvet keepsake boxes with tamper seals intact.</li>
            </ul>

            <h2 className="font-serif text-xl text-zd-black pt-4">3. Non-Returnable Items</h2>
            <p>
              Custom-tailored bespoke bridal ensembles (made to custom personal measurements) and final archive sale items marked &ldquo;Final Sale&rdquo; are non-returnable and non-refundable.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">4. Return Process & Refunds</h2>
            <p>
              To initiate a return or size exchange, submit a request via our Contact Concierge or email returns@zamariadzyns.com with your Order Number. Prepaid return shipping labels are generated for all domestic US returns. Once inspected at our atelier, refunds are credited within 3–5 business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
