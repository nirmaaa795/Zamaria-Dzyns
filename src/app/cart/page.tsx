"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "../../context/CartContext";
import {
  BagIcon,
  CloseIcon,
  PlusIcon,
  MinusIcon,
  CheckIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "../../components/icons";
import { formatPrice } from "../../lib/utils/format";

export default function CartPage() {
  const {
    cart,
    updateItem,
    removeItem,
    checkout,
    totalQuantity,
    subtotal,
    freeShippingThreshold,
    freeShippingProgress,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotalNumber = parseFloat(subtotal || "0");
  const amountRemaining = Math.max(0, freeShippingThreshold - subtotalNumber);

  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold">
            Review Your Order
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black">
            Shopping Bag ({totalQuantity})
          </h1>
        </div>

        {/* Free Shipping Notification */}
        <div className="max-w-2xl mx-auto p-4 bg-zd-white border border-zd-border rounded-xs shadow-xs text-xs space-y-2">
          <div className="flex items-center justify-between font-medium">
            <span className="flex items-center gap-1.5 text-zd-black">
              <TruckIcon className="w-4 h-4 text-zd-gold" />
              {amountRemaining > 0 ? (
                <span>
                  Add <strong className="text-zd-gold">{formatPrice(amountRemaining)}</strong> more for Free US Shipping
                </span>
              ) : (
                <span className="text-emerald-800 font-semibold">
                  You have unlocked Complimentary US Shipping!
                </span>
              )}
            </span>
            <span className="text-zd-muted">{freeShippingProgress}%</span>
          </div>
          <div className="w-full bg-zd-border h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-zd-gold h-full transition-all duration-500 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {!cart || cart.lines.length === 0 ? (
          <div className="bg-zd-white max-w-xl mx-auto p-12 text-center rounded-xs border border-zd-border shadow-xs space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-zd-cream flex items-center justify-center text-zd-gold">
              <BagIcon className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-2xl text-zd-black">Your bag is currently empty</h2>
            <p className="text-xs text-zd-muted max-w-sm mx-auto">
              Explore our embroidered occasionwear, heritage polki chokers, and modern tailored separates.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-2 px-8 py-3.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors rounded-xs shadow-sm"
            >
              Start Exploring Boutique
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Line Items List */}
            <div className="lg:col-span-8 bg-zd-white p-6 md:p-8 rounded-xs border border-zd-border shadow-xs space-y-6">
              <div className="divide-y divide-zd-border">
                {cart.lines.map((line) => (
                  <div key={line.id} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-5">
                    {/* Thumbnail */}
                    <div className="relative w-24 h-32 shrink-0 bg-zd-cream rounded-xs overflow-hidden border border-zd-border">
                      <Image
                        src={line.merchandise.product.featuredImage.url}
                        alt={line.merchandise.product.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-4">
                          <Link
                            href={`/products/${line.merchandise.product.handle}`}
                            className="font-serif text-lg text-zd-black hover:text-zd-gold transition-colors"
                          >
                            {line.merchandise.product.title}
                          </Link>
                          <button
                            onClick={() => removeItem(line.id)}
                            className="text-xs text-zd-muted hover:text-red-700 transition-colors p-1"
                            aria-label="Remove piece"
                          >
                            <CloseIcon className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-zd-muted">
                          {line.merchandise.selectedOptions.map((o) => `${o.name}: ${o.value}`).join(" • ")}
                        </p>

                        <p className="text-xs font-semibold text-zd-charcoal pt-1">
                          {formatPrice(line.merchandise.price.amount)} each
                        </p>
                      </div>

                      {/* Stepper & Line Total */}
                      <div className="flex items-center justify-between pt-4">
                        <div className="flex items-center border border-zd-border rounded-xs bg-zd-ivory">
                          <button
                            onClick={() => updateItem(line.id, line.quantity - 1)}
                            className="p-2 text-zd-charcoal hover:text-zd-gold transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <MinusIcon className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-zd-black">
                            {line.quantity}
                          </span>
                          <button
                            onClick={() => updateItem(line.id, line.quantity + 1)}
                            className="p-2 text-zd-charcoal hover:text-zd-gold transition-colors"
                            aria-label="Increase quantity"
                          >
                            <PlusIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-serif text-lg font-bold text-zd-black">
                          {formatPrice(line.cost.totalAmount.amount)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-4 bg-zd-white p-6 md:p-8 rounded-xs border border-zd-border shadow-xs space-y-6">
              <h2 className="font-serif text-xl text-zd-black border-b border-zd-border pb-3">
                Order Summary
              </h2>

              <div className="space-y-3 text-xs text-zd-charcoal">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated US Shipping</span>
                  <span className="text-emerald-800 font-medium">
                    {subtotalNumber >= freeShippingThreshold ? "FREE" : "$15.00"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="text-zd-muted">Calculated at checkout</span>
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="pt-2 border-t border-zd-border space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo or Gift Code"
                    className="flex-1 text-xs px-3 py-2 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold uppercase tracking-wider"
                  />
                  <button
                    onClick={() => {
                      if (promoCode.trim()) setPromoApplied(true);
                    }}
                    className="px-4 py-2 bg-zd-charcoal text-zd-ivory text-xs uppercase tracking-wider font-medium hover:bg-zd-black transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-[11px] text-emerald-800 flex items-center gap-1">
                    <CheckIcon className="w-3 h-3" /> Promotion code registered
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="pt-4 border-t border-zd-border flex items-baseline justify-between">
                <span className="font-serif text-lg text-zd-black font-semibold">Estimated Total</span>
                <span className="font-serif text-2xl font-bold text-zd-black">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={checkout}
                className="w-full py-4 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-all duration-300 shadow-md flex items-center justify-center gap-2 rounded-xs"
              >
                <span>Proceed to Shopify Checkout</span>
                <span className="text-zd-gold">→</span>
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-zd-muted pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheckIcon className="w-3.5 h-3.5 text-zd-gold" /> Encrypted Checkout
                </span>
                <span>•</span>
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
