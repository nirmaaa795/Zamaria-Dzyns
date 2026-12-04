"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "../../lib/commerce/types";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { HeartIcon, BagIcon, CheckIcon } from "../icons";
import { PlaceholderImage } from "../ui/PlaceholderImage";
import { formatPrice, calculateDiscount } from "../../lib/utils/format";

interface ProductCardProps {
  product: Product;
  aspectRatio?: "3/4" | "4/5" | "1/1";
  className?: string;
  priority?: boolean;
}

export function ProductCard({ product, aspectRatio = "3/4", className = "", priority }: ProductCardProps) {
  const { addItem, isLoading } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedVariantId, setSelectedVariantId] = useState<string>(product.variants[0]?.id || "");
  const [justAdded, setJustAdded] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const minPrice = product.priceRange.minVariantPrice.amount;
  const comparePrice = product.compareAtPriceRange?.minVariantPrice.amount;
  const discountPercent = calculateDiscount(minPrice, comparePrice);

  const isBestseller = product.tags.includes("bestseller");

  const handleQuickAdd = async (e: React.MouseEvent, variantId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedVariantId(variantId);
    await addItem(variantId, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div className={`group relative flex flex-col bg-zd-white border border-zd-border/70 rounded-xs overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-zd-gold/60 ${className}`}>
      {/* Neutral Editorial Placeholder */}
      <div className="relative w-full overflow-hidden bg-zd-cream/50">
        <Link href={`/products/${product.handle}`} className="block w-full">
          <PlaceholderImage
            aspectRatio={aspectRatio}
            category={product.productType}
            label={product.title}
            sizeHint="Editorial Canvas"
            border={false}
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 pointer-events-none">
          {isBestseller && (
            <span className="bg-zd-black text-zd-gold text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-xs shadow-xs border border-zd-gold/40">
              Most Loved
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-zd-gold text-zd-black text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-xs shadow-xs">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-xs transition-all duration-200 z-10 ${
            isFavorited
              ? "bg-zd-white text-zd-gold shadow-md"
              : "bg-zd-white/90 text-zd-charcoal hover:bg-zd-white hover:text-zd-gold shadow-xs"
          }`}
        >
          <HeartIcon filled={isFavorited} className="w-4 h-4" />
        </button>

        {/* Quick Add Overlay on Hover */}
        <div className="absolute bottom-0 inset-x-0 bg-zd-white/95 backdrop-blur-xs p-3 transition-all duration-300 z-10 border-t border-zd-border translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
          {justAdded ? (
            <div className="py-1 text-center text-xs font-semibold text-emerald-800 flex items-center justify-center gap-1.5">
              <CheckIcon className="w-4 h-4 text-emerald-700" />
              <span>Added to Bag</span>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-zd-muted font-medium">
                <span>Select Option:</span>
                <span className="text-zd-gold">{product.options[0]?.name || "Standard"}</span>
              </div>
              <div className="flex flex-wrap gap-1 justify-center">
                {product.variants.map((v) => {
                  const optLabel = v.selectedOptions[0]?.value || v.title;
                  return (
                    <button
                      key={v.id}
                      disabled={!v.availableForSale || isLoading}
                      onClick={(e) => handleQuickAdd(e, v.id)}
                      className={`text-[10px] font-medium px-2 py-1 rounded-xs border transition-colors ${
                        !v.availableForSale
                          ? "border-zd-border text-zd-muted line-through opacity-40 cursor-not-allowed bg-zd-cream/20"
                          : selectedVariantId === v.id
                          ? "border-zd-gold bg-zd-gold text-zd-black font-semibold"
                          : "border-zd-border bg-zd-white text-zd-charcoal hover:border-zd-gold hover:text-zd-gold"
                      }`}
                    >
                      {optLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-zd-white border-t border-zd-border/40">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-zd-gold font-medium block mb-1">
            {product.productType}
          </span>
          <Link href={`/products/${product.handle}`} className="block group/title">
            <h3 className="font-serif text-base text-zd-black line-clamp-1 group-hover/title:text-zd-gold transition-colors">
              {product.title}
            </h3>
          </Link>
        </div>

        <div className="mt-3 pt-2 border-t border-zd-border/40 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-zd-black font-sans">
              {formatPrice(minPrice)}
            </span>
            {comparePrice && (
              <span className="text-xs text-zd-muted line-through font-sans">
                {formatPrice(comparePrice)}
              </span>
            )}
          </div>

          <Link
            href={`/products/${product.handle}`}
            className="text-[11px] text-zd-muted group-hover:text-zd-gold transition-colors uppercase tracking-widest font-medium"
          >
            Inspect →
          </Link>
        </div>
      </div>
    </div>
  );
}
