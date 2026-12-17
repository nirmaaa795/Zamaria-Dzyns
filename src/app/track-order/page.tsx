import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Track Your Order",
  description:
    "How to check order status and shipping tracking details for Zamaria Dzyns purchases.",
};

export default function TrackOrderPage() {
  return (
    <InfoPageLayout
      eyebrow="Customer Care"
      title="Track Your Order"
      subtitle="Open your order confirmation email and select View your order. Once your order ships, available tracking details will appear on the order status page. You may need to verify your order details first."
    >
      <div className="space-y-4">
        <section className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">Can&apos;t find your email?</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            Check your spam folder or search for Zamaria Dzyns. If you still need help, use{" "}
            <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
              Contact Us
            </Link>{" "}
            from the email address used for your order.
          </p>
        </section>

        <section className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">Tracking hasn&apos;t changed?</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            The carrier may still be waiting to scan your parcel. If the expected delivery date has passed, contact us with your order number so we can check.
          </p>
        </section>

        <section className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">Delivered but missing?</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            Check your delivery area and building reception, then contact us promptly. Please keep your order link private.
          </p>
        </section>
      </div>
    </InfoPageLayout>
  );
}
