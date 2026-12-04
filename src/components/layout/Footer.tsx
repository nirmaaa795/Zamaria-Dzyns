"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ZamariaPattern } from "../icons/ZamariaPattern";
import { InstagramIcon, PinterestIcon, WhatsAppIcon, ShieldCheckIcon } from "../icons";

export function Footer() {
  const [openCollection, setOpenCollection] = useState<string | null>(null);

  return (
    <footer className="bg-zd-black text-zd-ivory border-t border-zd-charcoal relative overflow-hidden">
      {/* Official ZD Brand Pattern Band across top */}
      <ZamariaPattern height={36} variant="gold" opacity={0.7} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zd-borderDark">
          {/* Column 1 & 2: Official Branding & Identity */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block" aria-label="Zamaria Dzyns Home">
              <Image
                src="/logo/logo-gold.png"
                alt="Zamaria Dzyns"
                width={200}
                height={85}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-zd-muted leading-relaxed max-w-sm font-sans">
              A celebration of timeless women&apos;s fashion, heritage sarees, and fine handcrafted jewellery designed for modern life and memorable occasions.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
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

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zd-gold border-b border-zd-borderDark/60 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-zd-muted">
              <li>
                <Link href="/" className="hover:text-zd-ivory transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-zd-ivory transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-zd-ivory transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-zd-ivory transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Collections */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zd-gold border-b border-zd-borderDark/60 pb-2">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-zd-muted">
              <li>
                <div className="flex items-center justify-between">
                  <Link href="/collections/ethnic-wear" className="hover:text-zd-ivory transition-colors">
                    Ethnic Wear
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpenCollection(openCollection === "ethnic-wear" ? null : "ethnic-wear")}
                    className="text-zd-gold hover:text-zd-ivory px-1 transition-colors"
                    aria-label="Toggle Ethnic Wear sub-sections"
                  >
                    {openCollection === "ethnic-wear" ? "−" : "+"}
                  </button>
                </div>
                {openCollection === "ethnic-wear" && (
                  <ul className="mt-2 pl-3 space-y-1.5 border-l border-zd-borderDark">
                    <li>
                      <Link href="/collections/ethnic-wear?sub=blouses" className="hover:text-zd-ivory transition-colors">
                        Blouses
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/ethnic-wear?sub=sharara" className="hover:text-zd-ivory transition-colors">
                        Sharara
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/ethnic-wear?sub=garara" className="hover:text-zd-ivory transition-colors">
                        Garara
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/ethnic-wear?sub=lehenga" className="hover:text-zd-ivory transition-colors">
                        Lehenga
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/ethnic-wear?sub=kurta" className="hover:text-zd-ivory transition-colors">
                        Kurta
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/ethnic-wear?sub=cord-set" className="hover:text-zd-ivory transition-colors">
                        Cord Set
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/ethnic-wear?sub=salwar" className="hover:text-zd-ivory transition-colors">
                        Salwar
                      </Link>
                    </li>
                  </ul>
                )}
              </li>

              <li>
                <Link href="/collections/gowns" className="hover:text-zd-ivory transition-colors">
                  Gown
                </Link>
              </li>

              <li>
                <div className="flex items-center justify-between">
                  <Link href="/collections/sarees" className="hover:text-zd-ivory transition-colors">
                    Sarees
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpenCollection(openCollection === "sarees" ? null : "sarees")}
                    className="text-zd-gold hover:text-zd-ivory px-1 transition-colors"
                    aria-label="Toggle Sarees sub-sections"
                  >
                    {openCollection === "sarees" ? "−" : "+"}
                  </button>
                </div>
                {openCollection === "sarees" && (
                  <ul className="mt-2 pl-3 space-y-1.5 border-l border-zd-borderDark">
                    <li>
                      <Link href="/collections/sarees?sub=kanchipuram" className="hover:text-zd-ivory transition-colors">
                        Kanchipuram
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/sarees?sub=semi-kanchipuram" className="hover:text-zd-ivory transition-colors">
                        Semi Kanchipuram
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/sarees?sub=party-wear" className="hover:text-zd-ivory transition-colors">
                        Party
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/sarees?sub=semi-party-wear" className="hover:text-zd-ivory transition-colors">
                        Semi-Party
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/sarees?sub=kerala-saree" className="hover:text-zd-ivory transition-colors">
                        Kerala Saree
                      </Link>
                    </li>
                  </ul>
                )}
              </li>

              <li>
                <div className="flex items-center justify-between">
                  <Link href="/collections/jewellery" className="hover:text-zd-ivory transition-colors">
                    Jewellery
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpenCollection(openCollection === "jewellery" ? null : "jewellery")}
                    className="text-zd-gold hover:text-zd-ivory px-1 transition-colors"
                    aria-label="Toggle Jewellery sub-sections"
                  >
                    {openCollection === "jewellery" ? "−" : "+"}
                  </button>
                </div>
                {openCollection === "jewellery" && (
                  <ul className="mt-2 pl-3 space-y-1.5 border-l border-zd-borderDark">
                    <li>
                      <Link href="/collections/jewellery?sub=imitation-jewellery" className="hover:text-zd-ivory transition-colors">
                        Imitation Jewellery
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections/jewellery?sub=anti-tarnished-jewellery" className="hover:text-zd-ivory transition-colors">
                        Anti-Tarnished Jewellery
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </div>

          {/* Column 5: Policies */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-zd-gold border-b border-zd-borderDark/60 pb-2">
              Policies
            </h4>
            <ul className="space-y-2.5 text-xs text-zd-muted">
              <li>
                <Link href="/policies/shipping" className="hover:text-zd-ivory transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-zd-ivory transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-zd-ivory transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-zd-ivory transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zd-muted">
          <p>© {new Date().getFullYear()} Zamaria Dzyns. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
