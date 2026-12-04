"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product, ProductVariant } from "../../lib/commerce/types";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { PlaceholderImage } from "../ui/PlaceholderImage";
import { SizeGuideModal } from "./SizeGuideModal";
import { ProductCard } from "./ProductCard";
import {
  StarIcon,
  HeartIcon,
  BagIcon,
  TruckIcon,
  ReturnIcon,
  ShieldCheckIcon,
  PlusIcon,
  MinusIcon,
} from "../icons";
import { formatPrice, calculateDiscount } from "../../lib/utils/format";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const { addItem, isLoading: isCartLoading } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0] || {});
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"details" | "shipping" | "care">("details");
  const [addedNotice, setAddedNotice] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const currentPrice = selectedVariant.price?.amount || product.priceRange.minVariantPrice.amount;
  const currentCompareAt = selectedVariant.compareAtPrice?.amount || product.compareAtPriceRange?.minVariantPrice.amount;
  const discount = calculateDiscount(currentPrice, currentCompareAt);

  const handleAddToCart = async () => {
    if (!selectedVariant.id) return;
    await addItem(selectedVariant.id, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  const isSaree = product.productType.toLowerCase() === "sarees";
  const isJewellery = product.productType.toLowerCase() === "jewellery";

  return (
    <div className="bg-zd-ivory min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="border-b border-zd-border bg-zd-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav className="flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-zd-muted font-sans">
            <Link href="/" className="hover:text-zd-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href={isSaree ? "/collections/sarees" : isJewellery ? "/collections/jewellery" : "/collections/dresses"}
              className="hover:text-zd-gold transition-colors capitalize"
            >
              {product.productType}
            </Link>
            <span>/</span>
            <span className="text-zd-black font-medium truncate max-w-xs">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* Left Column: Responsive Gallery with Neutral Placeholders */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar shrink-0 max-h-[600px]">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 sm:w-20 aspect-[3/4] shrink-0 rounded-xs border-2 transition-all p-1 bg-zd-white ${
                    activeImageIndex === idx ? "border-zd-gold shadow-xs" : "border-zd-border hover:border-zd-gold/60"
                  }`}
                  aria-label={`View placeholder ${idx + 1}`}
                >
                  <PlaceholderImage
                    aspectRatio="3/4"
                    category={idx === 0 ? "Front" : idx === 1 ? "Detail" : "Weave"}
                    border={false}
                  />
                </button>
              ))}
            </div>

            {/* Active Placeholder View */}
            <div className="relative aspect-[3/4] flex-1 rounded-xs overflow-hidden bg-zd-white border border-zd-border shadow-sm p-4">
              <PlaceholderImage
                aspectRatio="3/4"
                category={product.productType}
                label={product.title}
                sizeHint="High-Resolution Gallery Canvas"
                border={false}
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-zd-gold text-zd-black text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-xs shadow-md">
                  Save {discount}%
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Title, Price, Options, Purchase Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-zd-gold font-semibold">
                {product.vendor} • {product.productType}
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl text-zd-black leading-tight">
                {product.title}
              </h1>

              {/* Price & Rating */}
              <div className="flex items-center justify-between pb-4 border-b border-zd-border">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-zd-black">
                    {formatPrice(currentPrice)}
                  </span>
                  {currentCompareAt && (
                    <span className="text-sm text-zd-muted line-through font-sans">
                      {formatPrice(currentCompareAt)}
                    </span>
                  )}
                </div>

                {product.rating && (
                  <div className="flex items-center gap-1.5 text-xs text-zd-charcoal font-medium font-sans">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          filled={i < Math.floor(product.rating?.value || 5)}
                          className="w-3.5 h-3.5"
                        />
                      ))}
                    </div>
                    <span>{product.rating.value}</span>
                    <span className="text-zd-muted">({product.rating.count})</span>
                  </div>
                )}
              </div>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-zd-charcoal leading-relaxed font-sans">
                {product.description}
              </p>

              {/* Variant Selectors */}
              {product.options.map((option) => (
                <div key={option.name} className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zd-black">
                      {option.name}:{" "}
                      <span className="text-zd-gold font-normal">
                        {selectedVariant.selectedOptions.find((o) => o.name === option.name)?.value || option.values[0]}
                      </span>
                    </span>
                    {option.name.toLowerCase() === "size" && !isJewellery && !isSaree && (
                      <button
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="text-xs text-zd-gold hover:underline font-medium"
                      >
                        Size Guide →
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {option.values.map((val) => {
                      const matchingVariant = product.variants.find((v) =>
                        v.selectedOptions.some((o) => o.name === option.name && o.value === val)
                      );
                      const isSelected = selectedVariant.selectedOptions.some(
                        (o) => o.name === option.name && o.value === val
                      );
                      const isAvailable = matchingVariant ? matchingVariant.availableForSale : true;

                      return (
                        <button
                          key={val}
                          disabled={!isAvailable}
                          onClick={() => {
                            if (matchingVariant) setSelectedVariant(matchingVariant);
                          }}
                          className={`text-xs px-4 py-2 rounded-xs border transition-all ${
                            !isAvailable
                              ? "border-zd-border text-zd-muted line-through opacity-40 cursor-not-allowed bg-zd-cream/20"
                              : isSelected
                              ? "border-zd-black bg-zd-black text-zd-ivory font-semibold shadow-xs"
                              : "border-zd-border bg-zd-white text-zd-charcoal hover:border-zd-gold hover:text-zd-gold"
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Quantity Stepper */}
              <div className="pt-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zd-black block mb-2">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-zd-border bg-zd-white rounded-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 text-zd-charcoal hover:text-zd-gold transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <MinusIcon className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-semibold text-zd-black font-sans">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 text-zd-charcoal hover:text-zd-gold transition-colors"
                    aria-label="Increase quantity"
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-4">
                <button
                  disabled={!selectedVariant.availableForSale || isCartLoading}
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-zd-black text-zd-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-zd-gold hover:text-zd-black transition-all duration-300 shadow-md flex items-center justify-center gap-2 rounded-xs"
                >
                  <BagIcon className="w-4 h-4" />
                  <span>
                    {addedNotice
                      ? "Added to Bag!"
                      : !selectedVariant.availableForSale
                      ? "Currently Out of Stock"
                      : "Add to Bag"}
                  </span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="w-full py-3 bg-zd-white border border-zd-border text-zd-charcoal text-xs uppercase tracking-[0.2em] font-semibold hover:border-zd-gold hover:text-zd-gold transition-colors flex items-center justify-center gap-2 rounded-xs"
                >
                  <HeartIcon filled={isFavorited} className={`w-4 h-4 ${isFavorited ? "text-zd-gold" : ""}`} />
                  <span>{isFavorited ? "In Wishlist" : "Save to Wishlist"}</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 pt-6 border-t border-zd-border text-center">
                <div className="p-2.5 bg-zd-white rounded-xs border border-zd-border/60">
                  <TruckIcon className="w-5 h-5 text-zd-gold mx-auto mb-1" />
                  <p className="text-[11px] font-semibold text-zd-black">Tracked Delivery</p>
                  <p className="text-[10px] text-zd-muted">Insured US shipping</p>
                </div>
                <div className="p-2.5 bg-zd-white rounded-xs border border-zd-border/60">
                  <ReturnIcon className="w-5 h-5 text-zd-gold mx-auto mb-1" />
                  <p className="text-[11px] font-semibold text-zd-black">30-Day Returns</p>
                  <p className="text-[10px] text-zd-muted">Easy return policy</p>
                </div>
                <div className="p-2.5 bg-zd-white rounded-xs border border-zd-border/60">
                  <ShieldCheckIcon className="w-5 h-5 text-zd-gold mx-auto mb-1" />
                  <p className="text-[11px] font-semibold text-zd-black">Secure Payment</p>
                  <p className="text-[10px] text-zd-muted">Shopify Level 1 PCI</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Product Details */}
        <div className="mt-16 bg-zd-white rounded-xs border border-zd-border p-6 md:p-8">
          <div className="flex border-b border-zd-border gap-8">
            <button
              onClick={() => setActiveTab("details")}
              className={`pb-3 text-xs uppercase tracking-[0.2em] font-semibold border-b-2 transition-colors ${
                activeTab === "details" ? "border-zd-gold text-zd-black" : "border-transparent text-zd-muted"
              }`}
            >
              Craft & Specifications
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-3 text-xs uppercase tracking-[0.2em] font-semibold border-b-2 transition-colors ${
                activeTab === "shipping" ? "border-zd-gold text-zd-black" : "border-transparent text-zd-muted"
              }`}
            >
              Shipping & Delivery
            </button>
            <button
              onClick={() => setActiveTab("care")}
              className={`pb-3 text-xs uppercase tracking-[0.2em] font-semibold border-b-2 transition-colors ${
                activeTab === "care" ? "border-zd-gold text-zd-black" : "border-transparent text-zd-muted"
              }`}
            >
              Artisanal Care
            </button>
          </div>

          <div className="pt-6 text-xs text-zd-charcoal leading-relaxed space-y-3 font-sans">
            {activeTab === "details" && (
              <ul className="space-y-2 list-disc list-inside">
                {(product.details || [
                  "Authentic handloom weaving and embroidery",
                  "Ethically produced in small artisan batches",
                  "Includes signature gift packaging",
                ]).map((det, i) => (
                  <li key={i}>{det}</li>
                ))}
              </ul>
            )}

            {activeTab === "shipping" && (
              <p>
                Standard US shipping rates are calculated at checkout. Orders are dispatched with insured tracking within 1–2 business days.
              </p>
            )}

            {activeTab === "care" && (
              <p>
                Professional dry clean recommended for all silk and embroidered drapes. Store jewellery in the provided anti-tarnish velvet pouch away from moisture.
              </p>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-zd-border">
            <div className="text-center mb-10 space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-zd-gold font-sans font-semibold">
                Curated Additions
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-zd-black">
                You May Also Admire
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
}
