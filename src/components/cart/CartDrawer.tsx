"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "../../context/CartContext";
import { CloseIcon, PlusIcon, MinusIcon, BagIcon, CheckIcon, ShieldCheckIcon } from "../icons";
import { formatPrice } from "../../lib/utils/format";

export function CartDrawer() {
  const {
    cart,
    isOpen,
    closeCart,
    updateItem,
    removeItem,
    checkout,
    totalQuantity,
    subtotal,
    freeShippingThreshold,
    freeShippingProgress,
    isMockCheckoutModalOpen,
    closeMockCheckoutModal,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  if (!isOpen && !isMockCheckoutModalOpen) return null;

  const subtotalNumber = parseFloat(subtotal || "0");
  const amountRemaining = Math.max(0, freeShippingThreshold - subtotalNumber);

  return (
    <>
      {/* Slide-out Cart Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-zd-black/60 backdrop-blur-xs transition-opacity"
            onClick={closeCart}
            aria-hidden="true"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-zd-white shadow-2xl flex flex-col z-50">
              {/* Header */}
              <div className="p-4 md:p-5 border-b border-zd-border flex items-center justify-between bg-zd-ivory">
                <div className="flex items-center gap-2">
                  <BagIcon className="w-5 h-5 text-zd-gold" />
                  <h3 className="font-serif text-lg text-zd-black tracking-wide">
                    Shopping Bag ({totalQuantity})
                  </h3>
                </div>
                <button
                  onClick={closeCart}
                  aria-label="Close bag"
                  className="p-1.5 text-zd-charcoal hover:text-zd-gold transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Meter */}
              <div className="p-3.5 bg-zd-cream/40 border-b border-zd-border text-xs">
                {amountRemaining > 0 ? (
                  <p className="text-zd-charcoal font-medium text-center">
                    Add <span className="text-zd-gold font-bold">{formatPrice(amountRemaining)}</span> more to unlock <span className="underline">Free US Shipping</span>
                  </p>
                ) : (
                  <p className="text-emerald-800 font-semibold text-center flex items-center justify-center gap-1.5">
                    <CheckIcon className="w-4 h-4 text-emerald-700" />
                    Congratulations! You&apos;ve unlocked Free US Shipping
                  </p>
                )}
                <div className="w-full bg-zd-border h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-zd-gold h-full transition-all duration-500 rounded-full"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Line Items */}
              <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-4">
                {!cart || cart.lines.length === 0 ? (
                  <div className="py-20 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-zd-cream flex items-center justify-center text-zd-gold">
                      <BagIcon className="w-8 h-8" />
                    </div>
                    <p className="font-serif text-xl text-zd-black">Your bag is empty</p>
                    <p className="text-xs text-zd-muted max-w-xs mx-auto">
                      Discover our handcrafted embroidered gowns, timeless jewellery, and tailored essentials.
                    </p>
                    <Link
                      href="/shop"
                      onClick={closeCart}
                      className="inline-block mt-2 px-6 py-2.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-medium hover:bg-zd-gold hover:text-zd-black transition-colors"
                    >
                      Explore Catalogue
                    </Link>
                  </div>
                ) : (
                  cart.lines.map((line) => (
                    <div
                      key={line.id}
                      className="flex gap-4 pb-4 border-b border-zd-border/70 last:border-0"
                    >
                      {/* Product Thumbnail */}
                      <div className="relative w-20 h-24 shrink-0 bg-zd-cream rounded-xs overflow-hidden">
                        <Image
                          src={line.merchandise.product.featuredImage.url}
                          alt={line.merchandise.product.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      {/* Info & Controls */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${line.merchandise.product.handle}`}
                              onClick={closeCart}
                              className="text-xs font-semibold text-zd-black hover:text-zd-gold transition-colors line-clamp-1"
                            >
                              {line.merchandise.product.title}
                            </Link>
                            <button
                              onClick={() => removeItem(line.id)}
                              className="text-zd-muted hover:text-red-700 transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <CloseIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Selected variant details */}
                          <p className="text-[11px] text-zd-muted mt-0.5">
                            {line.merchandise.selectedOptions.map((o) => `${o.name}: ${o.value}`).join(" | ")}
                          </p>

                          <p className="text-xs font-medium text-zd-charcoal mt-1">
                            {formatPrice(line.merchandise.price.amount)}
                          </p>
                        </div>

                        {/* Quantity Stepper & Line Total */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-zd-border rounded-xs bg-zd-ivory">
                            <button
                              onClick={() => updateItem(line.id, line.quantity - 1)}
                              className="p-1.5 text-zd-charcoal hover:text-zd-gold transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <MinusIcon className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-medium text-zd-black">
                              {line.quantity}
                            </span>
                            <button
                              onClick={() => updateItem(line.id, line.quantity + 1)}
                              className="p-1.5 text-zd-charcoal hover:text-zd-gold transition-colors"
                              aria-label="Increase quantity"
                            >
                              <PlusIcon className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-xs font-semibold text-zd-black">
                            {formatPrice(line.cost.totalAmount.amount)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer / Subtotal & Checkout */}
              {cart && cart.lines.length > 0 && (
                <div className="p-4 md:p-5 border-t border-zd-border bg-zd-ivory space-y-3">
                  {/* Promo Code Accordion */}
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Gift card or promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 bg-zd-white border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold uppercase tracking-wider"
                    />
                    <button
                      onClick={() => {
                        if (promoCode.trim()) setPromoApplied(true);
                      }}
                      className="px-3 py-2 bg-zd-charcoal text-zd-ivory text-xs uppercase tracking-wider font-medium hover:bg-zd-black transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-[11px] text-emerald-800 flex items-center gap-1">
                      <CheckIcon className="w-3 h-3" /> Promo code will be applied at Shopify checkout
                    </p>
                  )}

                  {/* Subtotal */}
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-zd-border/60">
                    <span className="text-zd-charcoal font-medium">Estimated Subtotal</span>
                    <span className="text-base font-serif font-bold text-zd-black">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <p className="text-[11px] text-zd-muted">
                    Taxes, shipping, and promotional discounts calculated at secure checkout.
                  </p>

                  {/* Checkout CTA */}
                  <button
                    onClick={checkout}
                    className="w-full py-3.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Proceed to Checkout</span>
                    <span className="text-zd-gold">→</span>
                  </button>

                  <div className="flex items-center justify-center gap-4 text-[11px] text-zd-muted pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheckIcon className="w-3.5 h-3.5 text-zd-gold" /> Secure Checkout
                    </span>
                    <span>•</span>
                    <span>Shopify Hosted</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mock Provider Checkout Modal */}
      {isMockCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-zd-black/70 backdrop-blur-xs"
            onClick={closeMockCheckoutModal}
          />
          <div className="relative bg-zd-white max-w-md w-full p-6 md:p-8 rounded-sm shadow-2xl border border-zd-border z-10 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-zd-cream flex items-center justify-center text-zd-gold">
              <ShieldCheckIcon className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-zd-black">
              Shopify Checkout Ready
            </h3>
            <p className="text-xs text-zd-charcoal leading-relaxed">
              You are currently running in <strong>Mock Commerce Provider</strong> mode. The application has simulated complete cart creation, line additions, and subtotal calculations.
            </p>
            <div className="p-3 bg-zd-ivory border border-zd-border rounded-xs text-left text-xs space-y-1 text-zd-charcoal">
              <p><strong>Configured Mode:</strong> COMMERCE_PROVIDER=mock</p>
              <p><strong>Cart Items:</strong> {totalQuantity} items</p>
              <p><strong>Cart Subtotal:</strong> {formatPrice(subtotal)}</p>
              <p className="text-[11px] text-zd-muted pt-1">
                To connect to your live store, set <code>COMMERCE_PROVIDER=shopify</code> and provide your <code>SHOPIFY_STORE_DOMAIN</code> and <code>SHOPIFY_STOREFRONT_ACCESS_TOKEN</code> in <code>.env.local</code>.
              </p>
            </div>
            <button
              onClick={closeMockCheckoutModal}
              className="w-full py-2.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-medium hover:bg-zd-gold hover:text-zd-black transition-colors"
            >
              Continue Exploring Boutique
            </button>
          </div>
        </div>
      )}
    </>
  );
}
