import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Return, Exchange & Refund Policy",
  description:
    "Online and in-store return, seven-day in-person exchange, store credit, Final Sale, and order problem policies at Zamaria Dzyns LLC.",
};

export default function ReturnsPolicyPage() {
  return (
    <InfoPageLayout
      eyebrow="Policies & Legal"
      title="Return, Exchange & Refund Policy"
      subtitle="Online and in-store purchases • We want you to feel confident about your purchase. Please check sizes, measurements, colors and product details before ordering. We're happy to answer questions."
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-zd-black">If you change your mind</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Eligible purchases can be exchanged or returned for store credit only. We do not refund cash or your original payment method for a change of mind. This includes a style or color preference or a size you selected when we supplied the item as described.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          <strong className="text-zd-black">In person only:</strong> Bring the item to Zamaria Dzyns, 4899 Hwy 6, Unit 108D, Missouri City, TX 77459. We do not accept change-of-mind returns or exchanges by mail or courier, even if you pay for shipping. Please consider this before ordering from outside the area.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          <strong className="text-zd-black">Seven calendar days:</strong> For store purchases, count the purchase date as day one. For online purchases, count the date you receive the item as day one. Weekends and holidays count. If you receive an item on Monday, Sunday is day seven. If we are closed on the last day, bring it on our next open day.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          <strong className="text-zd-black">Order problems:</strong> If an item is damaged, defective, missing, incorrect or materially different from its description, see &ldquo;Report an order problem&rdquo; below. You can contact us from home.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">What to bring</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Bring your original receipt or order confirmation. Keep all original labels and tags attached and include the original packaging where applicable, accessories, blouse pieces and all other components.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Merchandise must be unused, unworn, unwashed and unaltered. It must be free of stains, makeup, perfume, other odors and signs of wear. We inspect items before approving an exchange or credit. Items that fail these conditions do not qualify for our voluntary offer.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">Clothing, accessories and jewelry</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          This policy covers sarees, blouses, lehengas, churidars, kurtis, dress materials, gowns, other clothing, accessories and other merchandise, regardless of collection name.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Imitation, fashion and anti-tarnish jewelry qualify under the same seven-day rules. Jewelry must be completely unused, unworn and undamaged. Bring all original components in the original, unaltered packaging with every tag, label and seal intact. Online jewelry purchases follow the same in-person rule.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">Sale items, credit &amp; order problems</h2>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Clearance, promotions and final sale</h3>
          <p>
            Sale, clearance and promotional items follow our usual policy unless clearly marked Final Sale before purchase. Final Sale items cannot be exchanged or returned for store credit because of a change of mind. You can still report an order problem.
          </p>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Store credit</h3>
          <p>
            We base credit on the amount paid after discounts and adjust applicable tax. We charge no restocking fee. Original shipping charges are not refundable for a change of mind. If you select a higher-priced item, you pay the difference. We issue any remaining balance as store credit. We provide the credit terms when we issue it.
          </p>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">Report an order problem</h3>
          <p>
            Reach out via{" "}
            <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
              Contact Us
            </Link>{" "}
            with your order number or proof of purchase and a description. Please report visible damage, missing items or incorrect shipments within 24 hours of delivery if possible. Report hidden defects promptly after discovery. We will review later reports. The seven-day voluntary policy does not set the deadline for legal claims.
          </p>
          <p>
            For wrong or damaged deliveries, we require a continuous unboxing video. Start with the sealed package and show its condition and order identifier. Record the opening and each item without interruption. Cover your address and keep faces and payment details out of view. Photos are optional.
          </p>
          <p>
            Ask us for a secure upload link. Please do not post your video publicly. You can report a problem from home, even if the tags are no longer intact. This video requirement does not limit your rights under applicable law.
          </p>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-zd-charcoal">
          <h3 className="font-semibold text-zd-black">How we resolve it</h3>
          <p>
            Contact us before mailing goods so we can arrange the next step. For verified damage, defects or errors in what we supplied, we cover necessary return and replacement shipping. We will address missing items and offer the appropriate remedy, including replacement or refund where applicable. We will not substitute credit for a legally required refund.
          </p>
          <p>
            Texas law applies subject to mandatory federal, state and local protections. Nothing here limits rights or remedies you cannot waive.
          </p>
        </div>
      </section>
    </InfoPageLayout>
  );
}
