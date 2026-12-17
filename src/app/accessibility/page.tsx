import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Website accessibility commitment and how to request assistance or report barriers at Zamaria Dzyns LLC.",
};

export default function AccessibilityPage() {
  return (
    <InfoPageLayout
      eyebrow="Policies & Legal"
      title="Accessibility Statement"
      subtitle="We want you to be able to browse our collections, compare sizes and complete a purchase using the device or assistive technology that works for you."
    >
      <section className="space-y-3 text-xs sm:text-sm text-zd-charcoal">
        <p>
          If you have difficulty reading a size chart, viewing a product, using checkout or accessing a policy, please choose Website accessibility on our{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact Us
          </Link>{" "}
          page. We can help with product information or an alternative way to complete a task.
        </p>

        <div className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">What to include</h2>
          <p>
            Tell us which page or product you were viewing, what you were trying to do and what happened. If helpful, include your browser or assistive technology. You do not need to disclose a disability or medical information.
          </p>
        </div>

        <p className="text-zd-muted text-xs">
          Please do not email payment details or passwords. We use your report to respond and investigate the issue.
        </p>
      </section>
    </InfoPageLayout>
  );
}
