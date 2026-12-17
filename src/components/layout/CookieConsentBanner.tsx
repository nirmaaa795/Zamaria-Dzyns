"use client";

import React from "react";
import Link from "next/link";
import { useConsent } from "../../context/ConsentContext";

export function CookieConsentBanner() {
  const {
    isBannerVisible,
    acceptAllOptional,
    rejectAllOptional,
    openPreferences,
  } = useConsent();

  if (!isBannerVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 inset-x-4 sm:inset-x-6 lg:inset-x-8 z-40 max-w-5xl mx-auto bg-zd-ivory text-zd-black border border-zd-gold/70 shadow-2xl rounded-xs p-5 sm:p-6 transition-all duration-300 motion-reduce:transition-none"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-serif text-xl sm:text-2xl text-zd-black leading-tight">
            Choose your cookies
          </h2>
          <p className="text-xs sm:text-sm text-zd-charcoal leading-relaxed">
            We use essential cookies to keep our store secure, remember your cart
            and complete checkout. With your permission, we also use optional
            cookies for the purposes you choose. Read our{" "}
            <Link
              href="/policies/privacy"
              className="text-zd-black underline decoration-zd-gold underline-offset-2 hover:text-zd-goldDark transition-colors font-medium"
            >
              Privacy Policy
            </Link>{" "}
            for details.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={acceptAllOptional}
            className="px-5 py-2.5 bg-zd-black text-zd-ivory border border-zd-black text-xs uppercase tracking-[0.15em] font-semibold hover:bg-zd-gold hover:text-zd-black hover:border-zd-gold transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold"
          >
            Accept Optional Cookies
          </button>

          <button
            type="button"
            onClick={rejectAllOptional}
            className="px-5 py-2.5 bg-zd-black text-zd-ivory border border-zd-black text-xs uppercase tracking-[0.15em] font-semibold hover:bg-zd-gold hover:text-zd-black hover:border-zd-gold transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold"
          >
            Reject Optional Cookies
          </button>

          <button
            type="button"
            onClick={(e) => openPreferences(e.currentTarget)}
            className="px-4 py-2.5 bg-transparent text-zd-black border border-zd-gold text-xs uppercase tracking-[0.15em] font-medium hover:bg-zd-cream transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold"
          >
            Manage Preferences
          </button>
        </div>
      </div>
    </aside>
  );
}
