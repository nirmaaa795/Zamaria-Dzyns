import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description:
    "U.S. shipping coverage, processing & delivery, delays, cancellations, refunds, and missing packages at Zamaria Dzyns LLC.",
};

export default function ShippingPolicyPage() {
  return (
    <InfoPageLayout
      eyebrow="Policies & Legal"
      title="Shipping & Delivery Policy"
      subtitle="U.S. orders only • Zamaria Dzyns LLC, 4899 Hwy 6, Unit 108D, Missouri City, TX 77459"
    >
      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">Where we ship</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          We ship to eligible addresses within the United States. We do not offer international shipping. Enter your delivery address at checkout to see available services and costs.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">Processing and delivery</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Any different shipping timing for a particular item appears before you place your order. Shipping time is the time until we hand your order to the carrier, and delivery time includes transit after shipment. Carrier disruptions, severe weather and holidays can affect arrival. Tracking details will be provided once available.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">If shipment is delayed</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          If we cannot ship on time, we will contact you with a revised shipping date if available and explain your options. We will ask whether you agree to wait or prefer to cancel for a full refund of the unshipped portion. If we do not receive the consent we need in time, we will cancel that portion and issue a prompt refund.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">If you want to cancel</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Reach out via{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact Us
          </Link>{" "}
          as soon as possible with your order number. We may be unable to stop an order once processing, packing or shipping begins. We will tell you whether we could cancel it. This does not change any cancellation right you have under applicable law.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">Refunds for cancellations</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          We refund amounts collected for canceled items, including related taxes and applicable shipping charges, to the original payment method where possible. If we cancel the entire unshipped order, we refund the full amount paid. We issue refunds within applicable legal deadlines. Your payment provider&apos;s posting time may vary.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">Lost packages and delivery problems</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Reach out via{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact Us
          </Link>{" "}
          if your order has not arrived or tracking shows delivery but you cannot find the package. We will investigate with the carrier and follow up with you. For missing contents, damage or incorrect goods, see our{" "}
          <Link href="/policies/returns" className="text-zd-gold underline hover:text-zd-black">
            Return, Exchange &amp; Refund Policy
          </Link>
          .
        </p>
      </section>
    </InfoPageLayout>
  );
}
