"use client";

import React, { createContext, useContext, useEffect, useReducer, useState } from "react";
import { Cart, CartLineInput, CartLineUpdateInput } from "../lib/commerce/types";

async function cartApi(payload: {
  action: "create" | "add" | "update" | "remove";
  cartId?: string;
  lines?: CartLineInput[] | CartLineUpdateInput[];
  lineIds?: string[];
}): Promise<Cart> {
  const res = await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Cart operation failed");
  return data.cart;
}

async function fetchCartApi(cartId: string): Promise<Cart | null> {
  const res = await fetch(`/api/cart?cartId=${encodeURIComponent(cartId)}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data.cart || null;
}

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  isOpen: boolean;
  error: string | null;
}

type CartAction =
  | { type: "SET_CART"; payload: Cart }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_OPEN"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "SET_CART":
      return { ...state, cart: action.payload, isLoading: false, error: null };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_OPEN":
      return { ...state, isOpen: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, isLoading: false };
    default:
      return state;
  }
}

interface CartContextValue {
  cart: Cart | null;
  isLoading: boolean;
  isOpen: boolean;
  totalQuantity: number;
  subtotal: string;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (merchandiseId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  checkout: () => void;
  isMockCheckoutModalOpen: boolean;
  closeMockCheckoutModal: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "zamaria_cart_id";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    cart: null,
    isLoading: false,
    isOpen: false,
    error: null,
  });

  const [isMockModalOpen, setIsMockModalOpen] = useState(false);

  // Initialize or fetch existing cart from storage
  useEffect(() => {
    async function initCart() {
      try {
        const storedCartId = typeof window !== "undefined" ? localStorage.getItem(CART_STORAGE_KEY) : null;
        if (storedCartId) {
          const existingCart = await fetchCartApi(storedCartId);
          if (existingCart) {
            dispatch({ type: "SET_CART", payload: existingCart });
            return;
          }
        }
        // If no existing cart found, create a new empty one
        const newCart = await cartApi({ action: "create" });
        if (typeof window !== "undefined") {
          localStorage.setItem(CART_STORAGE_KEY, newCart.id);
        }
        dispatch({ type: "SET_CART", payload: newCart });
      } catch (err) {
        // Fallback: create cart
        try {
          const fallbackCart = await cartApi({ action: "create" });
          dispatch({ type: "SET_CART", payload: fallbackCart });
        } catch (innerErr) {
          console.error("Cart init error:", innerErr);
        }
      }
    }
    initCart();
  }, []);

  const openCart = () => dispatch({ type: "SET_OPEN", payload: true });
  const closeCart = () => dispatch({ type: "SET_OPEN", payload: false });
  const toggleCart = () => dispatch({ type: "SET_OPEN", payload: !state.isOpen });

  const addItem = async (merchandiseId: string, quantity: number = 1) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      let cartId = state.cart?.id;
      if (!cartId) {
        const newCart = await cartApi({ action: "create", lines: [{ merchandiseId, quantity }] });
        if (typeof window !== "undefined") {
          localStorage.setItem(CART_STORAGE_KEY, newCart.id);
        }
        dispatch({ type: "SET_CART", payload: newCart });
        dispatch({ type: "SET_OPEN", payload: true });
        return;
      }

      const updated = await cartApi({ action: "add", cartId, lines: [{ merchandiseId, quantity }] });
      dispatch({ type: "SET_CART", payload: updated });
      dispatch({ type: "SET_OPEN", payload: true });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err instanceof Error ? err.message : "Error adding to bag" });
    }
  };

  const updateItem = async (lineId: string, quantity: number) => {
    if (!state.cart?.id) return;
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const updated = await cartApi({ action: "update", cartId: state.cart.id, lines: [{ id: lineId, quantity }] });
      dispatch({ type: "SET_CART", payload: updated });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err instanceof Error ? err.message : "Error updating quantity" });
    }
  };

  const removeItem = async (lineId: string) => {
    if (!state.cart?.id) return;
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const updated = await cartApi({ action: "remove", cartId: state.cart.id, lineIds: [lineId] });
      dispatch({ type: "SET_CART", payload: updated });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err instanceof Error ? err.message : "Error removing item" });
    }
  };

  const checkout = () => {
    if (!state.cart) return;

    const isMock = !state.cart.checkoutUrl || state.cart.checkoutUrl.includes("preview_notice=mock_provider");

    if (isMock) {
      setIsMockModalOpen(true);
    } else {
      window.location.href = state.cart.checkoutUrl;
    }
  };

  const closeMockCheckoutModal = () => setIsMockModalOpen(false);

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        isLoading: state.isLoading,
        isOpen: state.isOpen,
        totalQuantity: state.cart?.totalQuantity || 0,
        subtotal: state.cart?.cost?.subtotalAmount?.amount || "0.00",
        openCart,
        closeCart,
        toggleCart,
        addItem,
        updateItem,
        removeItem,
        checkout,
        isMockCheckoutModalOpen: isMockModalOpen,
        closeMockCheckoutModal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
