import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about U.S. shipping, seven-day in-store exchanges, unboxing video requirements, sarees, and order tracking at Zamaria Dzyns.",
};

const faqs = [
  {
    q: "Where do you ship?",
    a: (
      <>
        We ship only to eligible U.S. addresses. Enter your address at checkout to see available delivery options. See our{" "}
        <Link href="/policies/shipping" className="text-zd-gold underline hover:text-zd-black">
          Shipping &amp; Delivery Policy
        </Link>{" "}
        for timing and exclusions.
      </>
    ),
  },
  {
    q: "Can I exchange an online order by mailing it back?",
    a: "For a change of mind, no. Bring eligible items to our Missouri City, Texas store within seven calendar days. We cannot accept mailed or courier exchanges, even if you pay the postage. You can choose an exchange or store credit. We do not issue change-of-mind refunds.",
  },
  {
    q: "When do the seven days start?",
    a: "The purchase date counts as day one for in-store purchases. For online orders, day one is the date you receive the item. Weekends and holidays count. If the store is closed on day seven, visit on our next open day.",
  },
  {
    q: "What should I bring? Is jewelry eligible?",
    a: (
      <>
        Bring the receipt or order confirmation and the unused, unworn merchandise with tags, packaging and accessories. Jewelry must also have intact seals and original packaging. Check the{" "}
        <Link href="/policies/returns" className="text-zd-gold underline hover:text-zd-black">
          Return, Exchange &amp; Refund Policy
        </Link>{" "}
        for all conditions and Final Sale exclusions.
      </>
    ),
  },
  {
    q: "My order is wrong or damaged. Do I need a video?",
    a: "Yes. We require a continuous unboxing video for wrong or damaged deliveries. Start recording before opening the sealed package and show each item clearly. Contact us with your order number for a secure upload link. Please report visible issues within 24 hours if possible and hidden issues as soon as you discover them.",
  },
  {
    q: "What comes with my saree?",
    a: "Check “What’s included” on the product page. If a blouse piece is included, it may be attached to the saree or packed separately.",
  },
  {
    q: "Can I change my address or cancel an order?",
    a: (
      <>
        Contact us immediately with your order number. We’ll check whether we can make the change before shipment. See the{" "}
        <Link href="/policies/shipping" className="text-zd-gold underline hover:text-zd-black">
          Shipping &amp; Delivery Policy
        </Link>{" "}
        for cancellation rights.
      </>
    ),
  },
  {
    q: "How can I find my package?",
    a: (
      <>
        Open{" "}
        <Link href="/track-order" className="text-zd-gold underline hover:text-zd-black">
          Track Your Order
        </Link>{" "}
        for instructions. If tracking shows delivery but you cannot find the package, please contact us so we can investigate.
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <InfoPageLayout
      eyebrow="Customer Care"
      title="Frequently Asked Questions"
      subtitle="Everything you need to know about U.S. orders, store exchanges, sarees, and delivery support."
    >
      <div className="divide-y divide-zd-border">
        {faqs.map((item) => (
          <section key={item.q} className="py-5 first:pt-0 last:pb-0 space-y-2">
            <h2 className="font-serif text-xl sm:text-2xl text-zd-black">
              {item.q}
            </h2>
            <p className="text-xs sm:text-sm text-zd-charcoal leading-relaxed">
              {item.a}
            </p>
          </section>
        ))}
      </div>
    </InfoPageLayout>
  );
}
