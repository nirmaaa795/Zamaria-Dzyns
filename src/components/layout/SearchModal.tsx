"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { SearchIcon, CloseIcon } from "../icons";
import { Product } from "../../lib/commerce/types";
import { commerce } from "../../lib/commerce";
import { formatPrice } from "../../lib/utils/format";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const trendingSearches = [
  "Midnight Elegance",
  "Polki Choker",
  "Tailored Vest",
  "Bridal Lehenga",
  "Satin Slip",
  "Kundan Earrings",
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
      setResults([]);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const found = await commerce.searchProducts(query, 6);
        setResults(found);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-zd-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative min-h-screen px-4 flex items-start justify-center pt-16 md:pt-24 pointer-events-none">
        <div className="w-full max-w-3xl bg-zd-white shadow-2xl rounded-sm border border-zd-border pointer-events-auto overflow-hidden">
          {/* Search Header */}
          <div className="p-4 md:p-6 border-b border-zd-border flex items-center gap-3">
            <SearchIcon className="w-5 h-5 text-zd-gold shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              className="w-full bg-transparent text-base md:text-lg text-zd-black placeholder-zd-muted focus:outline-none font-sans"
              onKeyDown={(e) => {
                if (e.key === "Escape") onClose();
              }}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-xs text-zd-muted hover:text-zd-black uppercase px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-zd-charcoal hover:text-zd-gold transition-colors"
              aria-label="Close search"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div >
            {/* Results Grid */}
            {query && (
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-zd-border">
                  <span className="text-xs uppercase tracking-wider text-zd-muted">
                    {isSearching ? "Searching..." : `${results.length} Results for "${query}"`}
                  </span>
                  {results.length > 0 && (
                    <Link
                      href={`/search?q=${encodeURIComponent(query)}`}
                      onClick={onClose}
                      className="text-xs font-medium text-zd-gold hover:underline"
                    >
                      View all in catalogue →
                    </Link>
                  )}
                </div>

                {results.length === 0 && !isSearching && (
                  <div className="py-12 text-center text-zd-muted space-y-2">
                    <p className="font-serif text-lg text-zd-charcoal">No matching pieces found</p>
                    <p className="text-xs">Try searching for &quot;Gown&quot;, &quot;Polki&quot;, &quot;Vest&quot;, or &quot;Saree&quot;</p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.handle}`}
                      onClick={onClose}
                      className="group flex items-center gap-3 p-2 rounded-xs hover:bg-zd-ivory transition-colors border border-transparent hover:border-zd-border"
                    >
                      <div className="relative w-16 h-20 shrink-0 overflow-hidden bg-zd-cream rounded-xs">
                        <Image
                          src={product.featuredImage.url}
                          alt={product.title}
                          fill
                          sizes="64px"
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase text-zd-gold font-medium block truncate">
                          {product.productType}
                        </span>
                        <h4 className="text-xs font-medium text-zd-black truncate group-hover:text-zd-gold transition-colors">
                          {product.title}
                        </h4>
                        <p className="text-xs font-semibold text-zd-charcoal mt-1">
                          {formatPrice(product.priceRange.minVariantPrice.amount)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
