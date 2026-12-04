'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface NavLink {
  label: string;
  href: string;
  mega?: boolean;
  columns?: Array<{
    heading: string;
    links: Array<{ label: string; href: string }>;
  }>;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 left-0 z-50 h-full w-80 max-w-full bg-ivory transition-transform duration-500 ease-expo-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
          <Image
            src="/logo/logo.png"
            alt="Zamaria Dzyns"
            width={130}
            height={55}
            className="h-9 w-auto object-contain"
          />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-1 text-black hover:text-gold transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="px-6 py-8" aria-label="Mobile navigation">
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                onClick={onClose}
                className="block py-3 text-sm tracking-widest uppercase font-body font-medium text-black hover:text-gold transition-colors border-b border-black/5"
              >
                Home
              </Link>
            </li>
            {links.map(link => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block py-3 text-sm tracking-widest uppercase font-body font-medium text-black hover:text-gold transition-colors border-b border-black/5"
                >
                  {link.label}
                </Link>
                {/* Sub-links */}
                {link.mega && link.columns && (
                  <ul className="pl-4 pb-2 space-y-1">
                    {link.columns.flatMap(col =>
                      col.links.map(l => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={onClose}
                            className="block py-1.5 text-xs font-body text-charcoal/70 hover:text-gold transition-colors"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))
                    )}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer links */}
        <div className="px-6 pb-8 border-t border-black/10 pt-6">
          <div className="space-y-2">
            <Link href="/wishlist" onClick={onClose} className="flex items-center gap-3 text-sm font-body text-charcoal hover:text-gold transition-colors">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 16.5S2 12 2 6.5a4 4 0 0 1 8-1 4 4 0 0 1 8 1C18 12 10 16.5 10 16.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Wishlist
            </Link>
            <Link href="/cart" onClick={onClose} className="flex items-center gap-3 text-sm font-body text-charcoal hover:text-gold transition-colors">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M6 2L3 6v12a2 2 0 002 2h10a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 6h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Cart
            </Link>
            <Link href="/search" onClick={onClose} className="flex items-center gap-3 text-sm font-body text-charcoal hover:text-gold transition-colors">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M13.5 13.5 L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Search
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
