import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: "Shipping timelines, domestic US rates, and international delivery policies for Zamaria Dzyns.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zd-white p-8 md:p-12 rounded-xs border border-zd-border shadow-xs space-y-6 text-xs text-zd-charcoal leading-relaxed">
          <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold block">
            Client Services
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-zd-black">
            Shipping & Delivery Policy
          </h1>
          <p className="text-zd-muted text-[11px]">Last Updated: January 2026</p>

          <div className="space-y-4 pt-4 border-t border-zd-border">
            <h2 className="font-serif text-xl text-zd-black">1. Domestic US Shipping</h2>
            <p>
              Zamaria Dzyns offers complimentary standard domestic shipping across all 50 US states on orders with a subtotal exceeding <strong>$150.00 USD</strong>. For domestic orders below $150.00, a flat standard shipping rate of $15.00 applies.
            </p>
            <ul className="list-disc list-inside space-y-1 text-zd-muted">
              <li>Standard Delivery: 3–5 business days via USPS Priority or FedEx Ground.</li>
              <li>Expedited Air: 2 business days (rates calculated dynamically at checkout).</li>
              <li>Next-Day Overnight: Available for ready-to-ship jewellery and cocktail attire.</li>
            </ul>

            <h2 className="font-serif text-xl text-zd-black pt-4">2. International Shipping</h2>
            <p>
              We deliver worldwide to over 20 countries via DHL Express. International delivery takes approximately 4–7 business days depending on customs clearance. Import duties, local taxes, and clearance fees are calculated at checkout where supported or assessed by local border authorities.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">3. Bespoke & Made-to-Order Ensembles</h2>
            <p>
              Artisanal bridal lehengas, custom-tailored occasionwear, and special order jewellery require an atelier production timeline of approximately 4 to 6 weeks. Once ready, bespoke orders are dispatched via insured priority courier requiring signature upon delivery.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">4. Order Tracking</h2>
            <p>
              Upon dispatch from our fulfillment facility, you will receive an automated email confirmation containing tracking credentials and real-time transit updates.
            </p>

            <div className="p-4 bg-zd-cream/40 border border-zd-border rounded-xs text-[11px] text-zd-muted">
              <strong>Support Note:</strong> For specific inquiries regarding delivery timelines or address modifications, please reach out to our concierge team at <span className="text-zd-gold">concierge@zamariadzyns.com</span>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
