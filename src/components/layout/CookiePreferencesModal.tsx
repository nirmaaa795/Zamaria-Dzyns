"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CloseIcon } from "../icons";
import { useConsent } from "../../context/ConsentContext";
import { OptionalConsentCategory } from "../../lib/privacy/types";

const OPTIONAL_CATEGORIES: Array<{
  key: OptionalConsentCategory;
  name: string;
  description: string;
}> = [
  {
    key: "preferences",
    name: "Preferences",
    description:
      "Remember optional settings such as how you like products displayed.",
  },
  {
    key: "analytics",
    name: "Analytics",
    description:
      "Help us understand which pages people visit and where they encounter problems.",
  },
  {
    key: "advertising",
    name: "Advertising",
    description:
      "Help measure campaigns and show relevant ads on other services.",
  },
];

export function CookiePreferencesModal() {
  const {
    isModalOpen,
    closePreferences,
    preferences,
    gpcActive,
    acceptAllOptional,
    rejectAllOptional,
    savePreferences,
  } = useConsent();

  const [draft, setDraft] = useState({
    preferences: false,
    analytics: false,
    advertising: false,
  });

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (isModalOpen) {
      setDraft({
        preferences: preferences.preferences,
        analytics: preferences.analytics,
        advertising: gpcActive ? false : preferences.advertising,
      });
    }
  }, [isModalOpen, preferences, gpcActive]);

  useEffect(() => {
    if (!isModalOpen) return;

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePreferences();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, closePreferences]);

  if (!isModalOpen) return null;

  const toggleCategory = (key: OptionalConsentCategory) => {
    if (key === "advertising" && gpcActive) return;
    setDraft((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zd-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
      onClick={closePreferences}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl bg-zd-ivory text-zd-charcoal border border-zd-gold/70 rounded-xs shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zd-border pb-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-zd-gold font-semibold">
              Manage Preferences
            </span>
            <h2
              id="cookie-preferences-title"
              className="font-serif text-2xl sm:text-3xl text-zd-black mt-1"
            >
              Cookie Preferences
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closePreferences}
            className="p-2 text-zd-black hover:text-zd-gold transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold"
            aria-label="Close Cookie Preferences"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-zd-charcoal leading-relaxed">
          We use essential cookies to keep our store secure, remember your cart
          and complete checkout. With your permission, we also use optional
          cookies for the purposes you choose. Read our{" "}
          <Link
            href="/policies/privacy"
            onClick={closePreferences}
            className="text-zd-black underline decoration-zd-gold underline-offset-2 hover:text-zd-goldDark font-medium"
          >
            Privacy Policy
          </Link>{" "}
          for details.
        </p>

        {gpcActive && (
          <div className="p-3 bg-zd-white border border-zd-gold/60 rounded-xs text-xs text-zd-black">
            Global Privacy Control signal detected. Sale or sharing opt-out and advertising limits remain active.
          </div>
        )}

        <div className="space-y-3">
          {/* Essential — Always Active */}
          <div className="p-4 bg-zd-white border border-zd-border rounded-xs flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zd-black">
                  Essential
                </h3>
                <span className="text-[11px] font-medium text-zd-goldDark">
                  Always active
                </span>
              </div>
              <p className="text-xs text-zd-muted leading-relaxed">
                These help the site work, protect your session and process orders.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked="true"
              aria-label="Essential cookies always active"
              disabled
              className="relative inline-flex h-6 w-11 shrink-0 cursor-not-allowed rounded-full border border-zd-gold bg-zd-black p-0.5 opacity-80"
            >
              <span className="inline-block h-5 w-5 translate-x-5 rounded-full bg-zd-gold transition-transform motion-reduce:transition-none" />
            </button>
          </div>

          {/* Optional Categories */}
          {OPTIONAL_CATEGORIES.map((cat) => {
            const lockedByGpc = cat.key === "advertising" && gpcActive;
            const enabled = lockedByGpc ? false : draft[cat.key];
            const gpcNoteId = lockedByGpc ? "cookie-gpc-advertising-note" : undefined;

            return (
              <div
                key={cat.key}
                className="p-4 bg-zd-white border border-zd-border rounded-xs flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3
                    id={`cookie-label-${cat.key}`}
                    className="text-xs font-semibold uppercase tracking-wider text-zd-black"
                  >
                    {cat.name}
                  </h3>
                  <p className="text-xs text-zd-muted leading-relaxed">
                    {cat.description}
                  </p>
                  {lockedByGpc && (
                    <p
                      id={gpcNoteId}
                      className="text-xs text-zd-goldDark font-medium pt-1 leading-relaxed"
                    >
                      Advertising cookies are disabled because your browser has Global Privacy Control (GPC) enabled.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-labelledby={`cookie-label-${cat.key}`}
                  aria-describedby={gpcNoteId}
                  disabled={lockedByGpc}
                  onClick={() => toggleCategory(cat.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border p-0.5 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold ${
                    lockedByGpc
                      ? "cursor-not-allowed border-zd-border bg-zd-cream opacity-60"
                      : enabled
                        ? "cursor-pointer border-zd-black bg-zd-black"
                        : "cursor-pointer border-zd-charcoal/40 bg-zd-cream"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full transition-transform motion-reduce:transition-none ${
                      enabled
                        ? "translate-x-5 bg-zd-gold"
                        : "translate-x-0 bg-zd-black"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-zd-muted border-t border-zd-border pt-4 leading-relaxed">
          You can return to Cookie Preferences in the footer to change your settings. If you clear browser storage or use another device, you may need to choose again. For additional controls, visit{" "}
          <Link
            href="/privacy-choices"
            onClick={closePreferences}
            className="text-zd-black underline decoration-zd-gold underline-offset-2 hover:text-zd-goldDark font-medium"
          >
            Privacy Choices
          </Link>
          .
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={rejectAllOptional}
            className="px-4 py-2.5 bg-zd-white text-zd-black border border-zd-black text-xs uppercase tracking-[0.15em] font-semibold hover:bg-zd-cream transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold"
          >
            Reject Optional Cookies
          </button>

          <button
            type="button"
            onClick={acceptAllOptional}
            className="px-4 py-2.5 bg-zd-white text-zd-black border border-zd-black text-xs uppercase tracking-[0.15em] font-semibold hover:bg-zd-cream transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold"
          >
            Accept Optional Cookies
          </button>

          <button
            type="button"
            onClick={() => savePreferences(draft)}
            className="px-5 py-2.5 bg-zd-black text-zd-ivory border border-zd-black text-xs uppercase tracking-[0.15em] font-semibold hover:bg-zd-gold hover:text-zd-black hover:border-zd-gold transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold"
          >
            Save My Choices
          </button>
        </div>
      </div>
    </div>
  );
}
