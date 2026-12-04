import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy, data collection, and customer information handling at Zamaria Dzyns.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zd-white p-8 md:p-12 rounded-xs border border-zd-border shadow-xs space-y-6 text-xs text-zd-charcoal leading-relaxed">
          <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold block">
            Legal & Governance
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-zd-black">
            Privacy Policy
          </h1>
          <p className="text-zd-muted text-[11px]">Last Updated: January 2026</p>

          <div className="space-y-4 pt-4 border-t border-zd-border">
            <h2 className="font-serif text-xl text-zd-black">1. Information We Collect</h2>
            <p>
              When you browse our boutique, create a shopping account, subscribe to our newsletter, or execute an order via Shopify-hosted checkout, we collect essential operational details including your name, email address, shipping destination, billing address, and contact telephone number.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">2. Payment Processing Security</h2>
            <p>
              Zamaria Dzyns utilizes Shopify&apos;s Level 1 PCI-DSS certified payment gateway infrastructure. We do not store or process complete credit card numbers directly on our servers. All financial transactions are transmitted using 256-bit SSL encryption.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">3. Use of Information</h2>
            <p>
              Your data is utilized solely for processing orders, delivering package notifications, providing concierge assistance, and delivering optional newsletter updates if opted in. We never sell, lease, or trade your personal information to third-party data brokers.
            </p>

            <h2 className="font-serif text-xl text-zd-black pt-4">4. Your Rights (CCPA & International)</h2>
            <p>
              Residents of California and other jurisdictions hold the right to request access to personal data, request deletion, or opt out of promotional communications at any time by contacting privacy@zamariadzyns.com.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
