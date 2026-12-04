"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnnouncementBar } from "./AnnouncementBar";
import { SearchIcon, BagIcon, UserIcon, MenuIcon, CloseIcon } from "../icons";
import { useCart } from "../../context/CartContext";
import { SearchModal } from "./SearchModal";
import { CartDrawer } from "../cart/CartDrawer";

const primaryNavLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Collections", href: "/collections" },
  { name: "Contact", href: "/contact" },
];

interface CollectionNavItem {
  name: string;
  href: string;
  subItems?: { name: string; href: string }[];
}

const collectionNavItems: CollectionNavItem[] = [
  {
    name: "Ethnic Wear",
    href: "/collections/ethnic-wear",
    subItems: [
      { name: "Blouses", href: "/collections/ethnic-wear?sub=blouses" },
      { name: "Sharara", href: "/collections/ethnic-wear?sub=sharara" },
      { name: "Garara", href: "/collections/ethnic-wear?sub=garara" },
      { name: "Lehenga", href: "/collections/ethnic-wear?sub=lehenga" },
      { name: "Kurta", href: "/collections/ethnic-wear?sub=kurta" },
      { name: "Cord Set", href: "/collections/ethnic-wear?sub=cord-set" },
      { name: "Salwar", href: "/collections/ethnic-wear?sub=salwar" },
    ],
  },
  {
    name: "Gowns",
    href: "/collections/gowns",
  },
  {
    name: "Sarees",
    href: "/collections/sarees",
    subItems: [
      { name: "Kanchipuram", href: "/collections/sarees?sub=kanchipuram" },
      { name: "Semi-Kanchipuram", href: "/collections/sarees?sub=semi-kanchipuram" },
      { name: "Party Wear", href: "/collections/sarees?sub=party-wear" },
      { name: "Semi-Party Wear", href: "/collections/sarees?sub=semi-party-wear" },
      { name: "Kerala Saree", href: "/collections/sarees?sub=kerala-saree" },
    ],
  },
  {
    name: "Jewellery",
    href: "/collections/jewellery",
    subItems: [
      { name: "Imitation Jewellery", href: "/collections/jewellery?sub=imitation-jewellery" },
      { name: "Anti-Tarnished Jewellery", href: "/collections/jewellery?sub=anti-tarnished-jewellery" },
    ],
  },
];

export function Header() {
  const { totalQuantity, openCart } = useCart();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileCollection, setOpenMobileCollection] = useState<string | null>(null);

  return (
    <>
      {/* 01 — Announcement Bar */}
      <AnnouncementBar />

      {/* 02 — Header */}
      <header className="sticky top-0 z-30 w-full bg-zd-black transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24 gap-4">
            {/* Mobile Hamburger Button */}
            <div className="flex items-center flex-1 lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 text-zd-ivory hover:text-zd-gold transition-colors"
                aria-label="Open navigation menu"
              >
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Desktop Left Nav Links */}
            <nav className="hidden lg:flex items-center space-x-7 text-[11px] uppercase tracking-[0.2em] font-sans font-medium flex-1">
              {primaryNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-zd-ivory hover:text-zd-gold transition-colors py-1"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Center Official Zamaria Dzyns Logo */}
            <div className="flex-shrink-0 text-center">
              <Link href="/" className="inline-block group focus:outline-none" aria-label="Zamaria Dzyns Home">
                <Image
                  src="/logo/logo-gold.png"
                  alt="Zamaria Dzyns"
                  width={546}
                  height={287}
                  priority
                  className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-102"
                />
              </Link>
            </div>

            {/* Desktop Right Utility Icons: Search, Cart, Customer Profile */}
            <div className="flex items-center justify-end flex-1">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-1.5 text-zd-ivory hover:text-zd-gold transition-colors"
                  aria-label="Search boutique"
                >
                  <SearchIcon className="w-5 h-5" />
                </button>

                <button
                  onClick={openCart}
                  className="relative p-1.5 text-zd-ivory hover:text-zd-gold transition-colors"
                  aria-label={`Shopping bag with ${totalQuantity} items`}
                >
                  <BagIcon className="w-5 h-5" />
                  {totalQuantity > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-zd-black text-zd-ivory text-[9px] font-bold rounded-full flex items-center justify-center border border-zd-gold">
                      {totalQuantity}
                    </span>
                  )}
                </button>

                <Link
                  href="/wishlist"
                  className="p-1.5 text-zd-ivory hover:text-zd-gold transition-colors"
                  aria-label="Customer profile"
                >
                  <UserIcon className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Thin Gold Baseline */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-zd-gold/40 to-transparent" />

        {/* Second Header: Collections & Sub-Sections */}
        <nav
          aria-label="Collections navigation"
          className="hidden lg:block bg-zd-black"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center justify-center space-x-10 h-11 text-[11px] uppercase tracking-[0.2em] font-sans font-medium">
              {collectionNavItems.map((item) => (
                <li key={item.name} className="relative group h-full flex items-center">
                  <Link
                    href={item.href}
                    className="text-zd-ivory hover:text-zd-gold transition-colors py-2 inline-flex items-center gap-1.5"
                  >
                    <span>{item.name}</span>
                    {item.subItems && (
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="opacity-60 group-hover:rotate-180 transition-transform duration-200"
                        aria-hidden="true"
                      >
                        <path d="M2.5 4.5L6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </Link>

                  {item.subItems && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-40">
                      <div className="min-w-[220px] bg-zd-ivory border border-zd-border shadow-xl py-2.5">
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className="block px-5 py-2 text-[11px] uppercase tracking-[0.16em] text-zd-charcoal hover:text-zd-gold hover:bg-zd-cream/60 transition-colors whitespace-nowrap"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            className="fixed inset-0 bg-zd-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 max-w-full flex">
            <div className="w-screen max-w-xs bg-zd-ivory p-6 flex flex-col justify-between shadow-2xl border-r border-zd-border z-50">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-zd-border pb-4">
                  <Image
                    src="/logo/logo-gold.png"
                    alt="Zamaria Dzyns"
                    width={546}
                    height={287}
                    className="h-8 w-auto object-contain"
                  />
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 text-zd-charcoal hover:text-zd-gold"
                    aria-label="Close menu"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-2 overflow-y-auto max-h-[65vh] pr-1">
                  {primaryNavLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2 text-sm uppercase tracking-[0.2em] font-medium text-zd-black hover:text-zd-gold transition-colors border-b border-zd-border/40"
                    >
                      {link.name}
                    </Link>
                  ))}

                  <div className="pt-3 pb-1 text-[10px] uppercase tracking-[0.25em] text-zd-gold font-semibold">
                    Collections
                  </div>

                  {collectionNavItems.map((item) => (
                    <div key={item.name} className="border-b border-zd-border/40 pb-1">
                      {item.subItems ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMobileCollection(
                                openMobileCollection === item.name ? null : item.name
                              )
                            }
                            className="w-full flex items-center justify-between py-2 text-sm uppercase tracking-[0.2em] font-medium text-zd-black hover:text-zd-gold transition-colors"
                          >
                            <span>{item.name}</span>
                            <span className="text-xs text-zd-gold">
                              {openMobileCollection === item.name ? "−" : "+"}
                            </span>
                          </button>
                          {openMobileCollection === item.name && (
                            <div className="pl-3 pb-2 space-y-1.5">
                              {item.subItems.map((sub) => (
                                <Link
                                  key={sub.name}
                                  href={sub.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="block py-1 text-xs uppercase tracking-[0.16em] text-zd-charcoal hover:text-zd-gold transition-colors"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-2 text-sm uppercase tracking-[0.2em] font-medium text-zd-black hover:text-zd-gold transition-colors"
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-zd-border text-xs text-zd-muted space-y-2">
                <p className="font-serif italic text-zd-charcoal text-sm">Timeless Styles. Everyday Elegance.</p>
                <p>© {new Date().getFullYear()} Zamaria Dzyns</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer />
    </>
  );
}
