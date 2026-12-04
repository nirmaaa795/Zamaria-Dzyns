"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import { ProductCard } from "../../components/products/ProductCard";
import { HeartIcon } from "../../components/icons";

export default function WishlistPage() {
  const { items, clearWishlist, totalCount } = useWishlist();

  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zd-border pb-6 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold block mb-1">
              Your Saved Curations
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-zd-black">
              Wishlist ({totalCount})
            </h1>
          </div>

          {totalCount > 0 && (
            <button
              onClick={clearWishlist}
              className="text-xs uppercase tracking-wider text-zd-muted hover:text-red-700 transition-colors font-medium"
            >
              Clear All Saved Pieces
            </button>
          )}
        </div>

        {totalCount === 0 ? (
          <div className="bg-zd-white max-w-lg mx-auto p-12 text-center rounded-xs border border-zd-border shadow-xs space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-zd-cream flex items-center justify-center text-zd-gold">
              <HeartIcon className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-2xl text-zd-black">Your wishlist is empty</h2>
            <p className="text-xs text-zd-muted">
              Tap the heart icon on any gown, fine jewellery piece, or coordinate to save it here for later.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-2 px-8 py-3.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors rounded-xs shadow-sm"
            >
              Explore Boutique Pieces
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
