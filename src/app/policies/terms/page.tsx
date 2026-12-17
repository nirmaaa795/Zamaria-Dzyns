import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing use of zamariadzyns.com and online purchases with Zamaria Dzyns LLC.",
};

export default function TermsPolicyPage() {
  return (
    <InfoPageLayout
      eyebrow="Policies & Legal"
      title="Terms & Conditions"
      subtitle="Zamaria Dzyns LLC • Missouri City, Texas"
    >
      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">1. About our store</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          We are a Texas retailer of Indian ethnic clothing, fashion accessories and jewelry. These terms cover use of zamariadzyns.com and online purchases. Our{" "}
          <Link href="/policies/shipping" className="text-zd-gold underline hover:text-zd-black">
            Shipping &amp; Delivery Policy
          </Link>{" "}
          and{" "}
          <Link href="/policies/returns" className="text-zd-gold underline hover:text-zd-black">
            Return, Exchange &amp; Refund Policy
          </Link>{" "}
          form part of these terms. By placing an order, you agree to these terms. Our{" "}
          <Link href="/policies/privacy" className="text-zd-gold underline hover:text-zd-black">
            Privacy Policy
          </Link>{" "}
          describes how we handle personal information.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">2. Website use</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Use this site lawfully. Do not submit fraudulent information, access another person&apos;s account without permission or interfere with the website or checkout.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">3. Products and descriptions</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Collection names and selections may vary on our website. We offer sarees, blouses, lehengas, kurtis, churidars, dress materials, gowns, other clothing, imitation jewelry, fashion jewelry and anti-tarnish jewelry. See each listing for measurements, materials, contents and care.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Screens can display colors differently. Handcrafted fabrics, embroidery, patterns and finishes can vary slightly. Those variations do not excuse material differences from our descriptions.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">4. Pricing, currency and payment</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          We display prices in U.S. dollars (USD). Review your items, discounts, taxes, shipping and total before paying. Use only a payment method you are authorized to use. Shopify provides our commerce platform and processes information about store visits and purchases as described in our Privacy Policy.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">5. Order acceptance</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          An automated confirmation acknowledges receipt. We accept your order once your payment has been successfully processed. Where permitted, we may decline or cancel for suspected fraud, payment failure, stock errors or incorrect pricing. We will notify you and refund amounts collected for canceled items as explained in our Shipping &amp; Delivery Policy.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">6. Shipping, returns and cancellation</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          We deliver only to eligible U.S. addresses. See our Shipping &amp; Delivery Policy for timing and cancellations. For a change of mind we offer seven days, in person in Missouri City, Texas, for exchange or credit only. See our Return, Exchange &amp; Refund Policy for conditions and order problems.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl text-zd-black">7. Promotions and applicable law</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Each offer states its dates, eligibility, exclusions and combination rules. Texas law governs subject to mandatory protections where you live. These terms preserve all nonwaivable rights. Visit{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact Us
          </Link>{" "}
          with questions.
        </p>
      </section>
    </InfoPageLayout>
  );
}
