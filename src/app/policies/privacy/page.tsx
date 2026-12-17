import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Zamaria Dzyns LLC collects, uses, and shares personal information across our website, checkout, and Missouri City, Texas store.",
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      eyebrow="Policies & Legal"
      title="Privacy Policy"
      subtitle="Zamaria Dzyns LLC is responsible for the information described here. This notice covers our website, checkout, store transactions and customer service. Write to 4899 Hwy 6, Unit 108D, Missouri City, TX 77459 or reach out via Contact Us."
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-zd-black">What we collect, why and who receives it</h2>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Contact and account details</h3>
          <p>
            You give us your name, email, billing and delivery addresses, phone number if provided and account information. We use these to manage accounts, fulfill orders, send updates and answer questions. Shopify and our delivery partners receive the details needed for these tasks.
          </p>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Orders and payments</h3>
          <p>
            We collect products, sizes, prices, discounts, purchase history, exchanges and credit balances. Payment providers process payment credentials. Recipients include Shopify and our accounting and payment providers for billing, fraud prevention, refunds, tax and recordkeeping.
          </p>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Support and evidence</h3>
          <p>
            We collect messages, order details and any photos or unboxing videos you provide. We require an unboxing video for wrong or damaged deliveries. Authorized support staff handle evidence, and we share necessary details with carriers or payment providers to resolve disputes. Please avoid sensitive information. We do not use evidence for advertising.
          </p>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Device and activity</h3>
          <p>
            Our site receives IP addresses, browser and device information, cookie identifiers, viewed pages and cart activity for security and checkout. Visit{" "}
            <Link href="/privacy-choices" className="text-zd-gold underline hover:text-zd-black">
              Privacy Choices
            </Link>{" "}
            for additional privacy controls.
          </p>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Marketing</h3>
          <p>
            If you subscribe, you can unsubscribe in any promotional email. We may still send order and service messages.
          </p>
        </div>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border text-xs sm:text-sm text-zd-charcoal">
        <h2 className="font-serif text-2xl text-zd-black">Other disclosures and retention</h2>
        <p>
          We may disclose necessary records to meet legal obligations, protect rights or respond to lawful requests. Please refer to Shopify&apos;s Consumer Privacy Policy for Shopify&apos;s own platform practices.
        </p>
        <p>
          We keep transaction records for tax, accounting and dispute periods, account details while needed to maintain your account, and support files until claims and related disputes close. We keep a limited opt-out record to honor your choice. Legal holds can extend these periods.
        </p>
      </section>
    </InfoPageLayout>
  );
}
