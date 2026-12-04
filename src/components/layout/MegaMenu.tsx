"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: string | null;
}

export function MegaMenu({ isOpen, onClose, activeCategory }: MegaMenuProps) {
  if (!isOpen || !activeCategory) return null;

  const contentMap: Record<
    string,
    {
      groups: { title: string; links: { name: string; href: string }[] }[];
      spotlight: { title: string; subtitle: string; image: string; href: string };
    }
  > = {
    dresses: {
      groups: [
        {
          title: "Silhouettes",
          links: [
            { name: "All Dresses & Gowns", href: "/collections/dresses" },
            { name: "Midnight Gowns", href: "/products/midnight-elegance-gown" },
            { name: "Embroidered Occasionwear", href: "/collections/dresses" },
            { name: "Satin Slip Maxis", href: "/products/satin-slip-evening-maxi" },
            { name: "Organza & Chiffon", href: "/collections/dresses" },
          ],
        },
        {
          title: "By Occasion",
          links: [
            { name: "Bridal Receptions", href: "/collections/bridal-ensemble" },
            { name: "Evening Gala & Black Tie", href: "/collections/dresses" },
            { name: "Cocktail Soirée", href: "/collections/dresses" },
            { name: "Festive Celebrations", href: "/collections/dresses" },
          ],
        },
      ],
      spotlight: {
        title: "The Midnight Elegance",
        subtitle: "Artisanal gold zardozi on noir canvas",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
        href: "/products/midnight-elegance-gown",
      },
    },
    jewellery: {
      groups: [
        {
          title: "Fine Categories",
          links: [
            { name: "All Jewellery", href: "/collections/jewellery" },
            { name: "Polki & Choker Sets", href: "/products/24k-uncut-polki-choker" },
            { name: "Temple Kadas & Bangles", href: "/products/temple-gold-kada-pair" },
            { name: "Teardrop & Jhumka Earrings", href: "/products/kundan-teardrop-earrings" },
            { name: "Royal Statement Necklaces", href: "/products/heritage-navratan-necklace" },
          ],
        },
        {
          title: "Artisanal Finishes",
          links: [
            { name: "24k Antique Gold Dip", href: "/collections/jewellery" },
            { name: "Kundan & Uncut Polki", href: "/collections/jewellery" },
            { name: "Meenakari Reverse Enamel", href: "/collections/jewellery" },
            { name: "Natural Seed Pearls", href: "/collections/jewellery" },
          ],
        },
      ],
      spotlight: {
        title: "24k Uncut Polki Choker",
        subtitle: "Handcrafted Mughal heritage",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
        href: "/products/24k-uncut-polki-choker",
      },
    },
    clothing: {
      groups: [
        {
          title: "Ready to Wear",
          links: [
            { name: "All Clothing", href: "/collections/clothing" },
            { name: "Tailored Vests & Trousers", href: "/products/classic-vest-trousers" },
            { name: "Silk Blouses & Shirts", href: "/collections/clothing" },
            { name: "Wide-Leg Coordinate Sets", href: "/collections/clothing" },
          ],
        },
        {
          title: "Capsule Edits",
          links: [
            { name: "The Modern Bestsellers", href: "/collections/clothing" },
            { name: "Sand & Cream Neutrals", href: "/collections/clothing" },
            { name: "Noir Monochromes", href: "/collections/clothing" },
          ],
        },
      ],
      spotlight: {
        title: "Vest & Trouser Set",
        subtitle: "As seen in Featured Collection",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
        href: "/products/classic-vest-trousers",
      },
    },
    collections: {
      groups: [
        {
          title: "Featured Ensembles",
          links: [
            { name: "All Collections", href: "/shop" },
            { name: "The Empress Bridal Lookbook", href: "/#interactive-lookbook" },
            { name: "Modern Occasionwear", href: "/collections/dresses" },
            { name: "Heritage Jewels", href: "/collections/jewellery" },
          ],
        },
        {
          title: "Seasonal",
          links: [
            { name: "New Arrivals 2026", href: "/collections/new-arrivals" },
            { name: "Limited  Releases", href: "/collections/bridal-ensemble" },
            { name: "Archive & Sale", href: "/collections/sale" },
          ],
        },
      ],
      spotlight: {
        title: "Interactive Lookbook",
        subtitle: "Shop the full Noorjehan ensemble",
        image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
        href: "/#interactive-lookbook",
      },
    },
  };

  const data = contentMap[activeCategory.toLowerCase()];
  if (!data) return null;

  return (
    <div
      onMouseLeave={onClose}
      className="absolute top-full left-0 w-full bg-zd-white/95 backdrop-blur-md border-b border-zd-border shadow-xl z-40 transition-all duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-12 gap-8">
        <div className="col-span-8 grid grid-cols-2 gap-8">
          {data.groups.map((group, idx) => (
            <div key={idx} className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zd-black border-b border-zd-border pb-2">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="text-sm text-zd-charcoal hover:text-zd-gold transition-colors block py-0.5"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Featured Spotlight Card */}
        <div className="col-span-4 border-l border-zd-border pl-8">
          <Link
            href={data.spotlight.href}
            onClick={onClose}
            className="group block overflow-hidden bg-zd-cream rounded-sm"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={data.spotlight.image}
                alt={data.spotlight.title}
                fill
                sizes="(max-width: 1024px) 100vw, 350px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zd-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-zd-white">
                <span className="text-[10px] tracking-widest uppercase text-zd-gold block font-medium">
                  Spotlight
                </span>
                <p className="font-serif text-lg leading-snug">{data.spotlight.title}</p>
                <p className="text-xs text-zd-ivory/80">{data.spotlight.subtitle}</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
