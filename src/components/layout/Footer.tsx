"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ZamariaPattern } from "../icons/ZamariaPattern";
import { InstagramIcon, WhatsAppIcon } from "../icons";
import { footerCollections, footerColumns } from "../../config/footer";
import { useConsent } from "../../context/ConsentContext";

export function Footer() {
  const [openCollection, setOpenCollection] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const { openPreferences } = useConsent();

  const toggleMobileGroup = (groupId: string) => {
    setOpenMobileGroup((prev) => (prev === groupId ? null : groupId));
  };

  return (
    <>
      <footer className="bg-zd-black text-zd-ivory border-t border-zd-charcoal relative overflow-hidden">
        {/* Official ZD Brand Pattern Band across top */}
        <ZamariaPattern height={36} variant="gold" opacity={0.7} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-zd-borderDark">
            {/* Official Branding & Identity */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-block" aria-label="Zamaria Dzyns Home">
                <Image
                  src="/logo/logo.png"
                  alt="Zamaria Dzyns"
                  width={200}
                  height={85}
                  className="h-12 w-auto object-contain"
                />
              </Link>

              <p className="text-xs text-zd-muted leading-relaxed max-w-sm font-sans">
                A celebration of timeless women&apos;s fashion, heritage sarees, and fine handcrafted jewelry designed for modern life and memorable occasions.
              </p>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/zamariadzyns?utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-zd-charcoal flex items-center justify-center text-zd-ivory hover:text-zd-gold hover:bg-zd-borderDark transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-zd-charcoal flex items-center justify-center text-zd-ivory hover:text-zd-gold hover:bg-zd-borderDark transition-colors"
                  aria-label="WhatsApp Concierge"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* 4 Navigation Columns: Collections, Customer Care, Policies & Legal, About Zamaria */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
              {/* COLUMN 1 — COLLECTIONS */}
              <div className="space-y-3 md:space-y-4">
                <button
                  type="button"
                  onClick={() => toggleMobileGroup("collections")}
                  aria-expanded={openMobileGroup === "collections"}
                  aria-controls="footer-panel-collections"
                  className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-zd-gold border-b border-zd-borderDark/60 pb-2 md:hidden"
                >
                  <span>Collections</span>
                  <span aria-hidden="true">{openMobileGroup === "collections" ? "−" : "+"}</span>
                </button>
                <h4 className="hidden md:block text-xs font-semibold uppercase tracking-[0.2em] text-zd-gold border-b border-zd-borderDark/60 pb-2">
                  Collections
                </h4>

                <ul
                  id="footer-panel-collections"
                  className={`${
                    openMobileGroup === "collections" ? "block" : "hidden"
                  } md:block space-y-2.5 text-xs text-zd-ivory/80`}
                >
                  {footerCollections.map((item) => (
                    <li key={item.id}>
                      {item.subItems ? (
                        <>
                          <div className="flex items-center justify-between">
                            <Link
                              href={item.href}
                              className="hover:text-zd-gold transition-colors"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenCollection(openCollection === item.id ? null : item.id)
                              }
                              aria-expanded={openCollection === item.id}
                              aria-label={`Toggle ${item.name} subcategories`}
                              className="text-zd-gold hover:text-zd-ivory px-1.5 py-0.5 transition-colors"
                            >
                              {openCollection === item.id ? "−" : "+"}
                            </button>
                          </div>
                          {openCollection === item.id && (
                            <ul className="mt-2 pl-3 space-y-1.5 border-l border-zd-borderDark text-zd-muted">
                              {item.subItems.map((sub) => (
                                <li key={sub.name}>
                                  <Link
                                    href={sub.href}
                                    className="hover:text-zd-ivory transition-colors"
                                  >
                                    {sub.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className="hover:text-zd-gold transition-colors"
                        >
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* COLUMNS 2, 3, 4 — CUSTOMER CARE, POLICIES & LEGAL, ABOUT ZAMARIA */}
              {footerColumns.map((col) => {
                const isExpanded = openMobileGroup === col.id;
                return (
                  <div key={col.id} className="space-y-3 md:space-y-4">
                    <button
                      type="button"
                      onClick={() => toggleMobileGroup(col.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`footer-panel-${col.id}`}
                      className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-zd-gold border-b border-zd-borderDark/60 pb-2 md:hidden"
                    >
                      <span>{col.heading}</span>
                      <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                    </button>
                    <h4 className="hidden md:block text-xs font-semibold uppercase tracking-[0.2em] text-zd-gold border-b border-zd-borderDark/60 pb-2">
                      {col.heading}
                    </h4>

                    <ul
                      id={`footer-panel-${col.id}`}
                      className={`${
                        isExpanded ? "block" : "hidden"
                      } md:block space-y-2.5 text-xs text-zd-ivory/80`}
                    >
                      {col.links.map((link) => (
                        <li key={link.name}>
                          {link.action === "cookie-preferences" ? (
                            <button
                              type="button"
                              onClick={(e) => openPreferences(e.currentTarget)}
                              className="text-left hover:text-zd-gold transition-colors"
                            >
                              {link.name}
                            </button>
                          ) : (
                            <Link
                              href={link.href || "/"}
                              className="hover:text-zd-gold transition-colors"
                            >
                              {link.name}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zd-muted">
            <p>© {new Date().getFullYear()} Zamaria Dzyns LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
