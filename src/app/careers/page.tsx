import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Zamaria Dzyns in Missouri City, Texas — Full-time Sales Associate positions.",
};

export default function CareersPage() {
  return (
    <InfoPageLayout
      eyebrow="About Zamaria"
      title="Careers"
      subtitle="Full-time Sales Associate • 2 positions — In person at Zamaria Dzyns, Missouri City, Texas"
    >
      <section className="space-y-4 text-xs sm:text-sm text-zd-charcoal">
        <p>
          Help customers choose clothing and jewelry, answer questions about fit and fabric, and make sure the details are right from the sales floor to checkout.
        </p>

        <div className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">What you&apos;ll do</h2>
          <p>
            Assist customers with styling and sizing, process purchases and approved exchanges, support Shopify product and order updates, check stock and keep displays organized.
          </p>
        </div>

        <div className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">What we&apos;re looking for</h2>
          <p>
            One to three years of retail sales experience, working knowledge of Shopify, familiarity with Indian ethnic wear and strong customer service skills. Inventory management experience is a plus.
          </p>
        </div>

        <div className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">How to apply</h2>
          <p>
            Email your résumé to{" "}
            <a
              href="mailto:zamariadzyns@gmail.com?subject=Sales%20Associate%20%E2%80%93%20Missouri%20City"
              className="text-zd-gold underline hover:text-zd-black font-medium"
            >
              zamariadzyns@gmail.com
            </a>{" "}
            with the subject &ldquo;Sales Associate – Missouri City&rdquo;. Please do not include identity documents, banking details or government identification numbers.{" "}
            <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
              Contact us
            </Link>{" "}
            if you need assistance applying.
          </p>
        </div>

        <p className="text-xs text-zd-muted pt-2 border-t border-zd-border">
          We welcome qualified applicants and provide equal employment opportunities. We use application information to review qualifications, communicate about hiring and maintain required records. Read our{" "}
          <Link href="/policies/privacy" className="text-zd-gold underline hover:text-zd-black">
            Privacy Policy
          </Link>{" "}
          for more information.
        </p>
      </section>
    </InfoPageLayout>
  );
}
