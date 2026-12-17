import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Zamaria Dzyns LLC in Missouri City, Texas regarding tailoring, product details, or an existing order.",
};

const inquiryTopics = [
  "Product question",
  "Tailoring inquiry",
  "Order status",
  "Report an order problem",
  "Exchange or store credit",
  "Website accessibility",
  "Other",
];

export default function ContactPage() {
  return (
    <InfoPageLayout
      eyebrow="Customer Care"
      title="Contact Us"
      subtitle="For sizing, use the chart on the product page. To ask about tailoring, product details or an order, send us a message and we'll follow up by email."
    >
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-zd-ivory/70 border border-zd-border rounded-xs space-y-3">
          <h2 className="font-serif text-2xl text-zd-black">Get in touch</h2>
          <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
            <p>
              <strong className="text-zd-black">Visit:</strong> Zamaria Dzyns LLC, 4899 Hwy 6, Unit 108D, Missouri City, TX 77459
            </p>
            <p>
              <strong className="text-zd-black">Store hours:</strong>{" "}
              See{" "}
              <Link href="/store-location" className="text-zd-gold underline hover:text-zd-black">
                Store Location
              </Link>{" "}
              for current hours and directions.
            </p>
          </div>
        </div>

        <div className="p-6 bg-zd-ivory/70 border border-zd-border rounded-xs space-y-3">
          <h2 className="font-serif text-2xl text-zd-black">Have a problem with a delivery?</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            If you receive the wrong item or it arrives damaged, we require a continuous unboxing video. Contact us for a secure upload link. If an item is missing, please tell us what was missing. You can report any issue from home.
          </p>
        </div>
      </section>

      <section className="p-6 bg-zd-ivory/40 border border-zd-border rounded-xs space-y-4">
        <h2 className="font-serif text-2xl text-zd-black">Send a message</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              disabled
              className="w-full p-3 bg-zd-white border border-zd-border rounded-xs opacity-70"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
              Email address
            </label>
            <input
              id="contact-email"
              type="email"
              disabled
              className="w-full p-3 bg-zd-white border border-zd-border rounded-xs opacity-70"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="contact-topic" className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
              What can we help with?
            </label>
            <select
              id="contact-topic"
              disabled
              className="w-full p-3 bg-zd-white border border-zd-border rounded-xs opacity-70"
            >
              {inquiryTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="contact-order" className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
              Order number (Optional)
            </label>
            <input
              id="contact-order"
              type="text"
              disabled
              className="w-full p-3 bg-zd-white border border-zd-border rounded-xs opacity-70"
            />
          </div>
        </div>
        <div className="space-y-1.5 text-xs">
          <label htmlFor="contact-message" className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            disabled
            className="w-full p-3 bg-zd-white border border-zd-border rounded-xs resize-none opacity-70"
          />
          <p className="text-zd-muted text-[11px]">
            For product or tailoring inquiries, include the item name or link. For tailoring, tell us what you&apos;d like adjusted.
          </p>
        </div>
        <p className="text-xs text-zd-muted leading-relaxed">
          We use your contact details and message to respond to your inquiry. Read our{" "}
          <Link href="/policies/privacy" className="text-zd-gold underline hover:text-zd-black">
            Privacy Policy
          </Link>
          . Please leave out passwords, card numbers, government IDs and other sensitive information. Direct email submission will be enabled once support routing is connected.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">Looking for something else?</h2>
        <ul className="space-y-2 text-xs sm:text-sm">
          <li>
            <Link href="/track-order" className="font-semibold text-zd-gold hover:underline">
              Track Your Order
            </Link>{" "}
            — Find delivery updates and help with a missing package.
          </li>
          <li>
            <Link href="/policies/returns" className="font-semibold text-zd-gold hover:underline">
              Return, Exchange &amp; Refund Policy
            </Link>{" "}
            — Check the seven-day in-store exchange conditions.
          </li>
          <li>
            <Link href="/privacy-choices" className="font-semibold text-zd-gold hover:underline">
              Privacy Choices
            </Link>{" "}
            — Request access, correction or deletion, or ask about how we use your information.
          </li>
        </ul>
      </section>
    </InfoPageLayout>
  );
}
