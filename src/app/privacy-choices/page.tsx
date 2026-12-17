import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Privacy Choices",
  description:
    "Your cookie, opt-out, access, correction, deletion, and appeal rights at Zamaria Dzyns LLC.",
};

export default function PrivacyChoicesPage() {
  return (
    <InfoPageLayout
      eyebrow="Policies & Legal"
      title="Privacy Choices"
      subtitle="Manage your privacy preferences and learn how to exercise your information rights with Zamaria Dzyns LLC."
    >
      <section className="space-y-3 text-xs sm:text-sm text-zd-charcoal">
        <h2 className="font-serif text-2xl text-zd-black">Cookies and tracking</h2>
        <p>
          Essential cookies support security, sign-in, carts and checkout. You can review cookie categories in Cookie Preferences in the website footer. Blocking essential cookies in your browser may affect checkout.
        </p>
        <p>
          We honor applicable opt-out preference signals such as Global Privacy Control.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border text-xs sm:text-sm text-zd-charcoal">
        <h2 className="font-serif text-2xl text-zd-black">Requests about your information</h2>
        <p>
          Depending on where you live and which laws apply, you may be able to confirm processing, access, correct, delete or obtain a portable copy of your data, learn who receives it, withdraw consent or opt out of sales, sharing, targeted advertising and certain significant automated decisions. You may also have rights to limit sensitive data use or question a profiling decision.
        </p>
        <p>
          Provide only the information needed to locate your records. You do not need an account. An authorized agent or parent may act where permitted. We may verify identity or authority when appropriate. Do not send card numbers or identity documents by ordinary email. You can also reach out via{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact Us
          </Link>
          .
        </p>
        <p>
          We respond within the time required by law, explain any permitted extension and identify any reasons we cannot fulfill a request. For example, we may need to keep tax records. We will not discriminate against you for exercising your rights.
        </p>
        <p>
          <strong className="text-zd-black">Appeals:</strong> If we decline a request, reply with &ldquo;Privacy Appeal&rdquo; and include the request reference. We will explain our decision and provide any required regulator contact. You may contact your state attorney general.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border text-xs sm:text-sm text-zd-charcoal">
        <h2 className="font-serif text-2xl text-zd-black">Children, security and changes</h2>
        <p>
          Our store is intended for adults. We do not knowingly collect personal information online from children under 13. If you believe a child provided information, please contact us so we can investigate and address it.
        </p>
        <p>
          No system is completely secure. We update the date on our{" "}
          <Link href="/policies/privacy" className="text-zd-gold underline hover:text-zd-black">
            Privacy Policy
          </Link>{" "}
          when it changes and will obtain consent where required.
        </p>
      </section>
    </InfoPageLayout>
  );
}
