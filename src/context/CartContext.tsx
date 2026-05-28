"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from "react";
import type { Product } from "@/types";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

type Action =
  | { type: "LOAD";    items: CartItem[] }
  | { type: "ADD";     product: Product; size?: string; color?: string }
  | { type: "REMOVE";  id: number; size?: string }
  | { type: "SET_QTY"; id: number; size?: string; qty: number }
  | { type: "CLEAR" };

// ─── Reducer ─────────────────────────────────────────────────────────────────

function reducer(items: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "LOAD":
      return action.items;

    case "CLEAR":
      return [];

    case "ADD": {
      const idx = items.findIndex(
        i => i.product.id === action.product.id && i.selectedSize === action.size
      );
      if (idx >= 0) {
        return items.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...items,
        {
          product: action.product,
          quantity: 1,
          selectedSize: action.size,
          selectedColor: action.color,
        },
      ];
    }

    case "REMOVE":
      return items.filter(
        i => !(i.product.id === action.id && i.selectedSize === action.size)
      );

    case "SET_QTY":
      if (action.qty <= 0) {
        return items.filter(
          i => !(i.product.id === action.id && i.selectedSize === action.size)
        );
      }
      return items.map(i =>
        i.product.id === action.id && i.selectedSize === action.size
          ? { ...i, quantity: action.qty }
          : i
      );

    default:
      return items;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface CartCtx {
  items: CartItem[];
  addItem: (product: Product, size?: string, color?: string) => void;
  removeItem: (id: number, size?: string) => void;
  setQty: (id: number, size: string | undefined, qty: number) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
}

const CartContext = createContext<CartCtx | null>(null);

const STORAGE_KEY = "kalaashe-cart-v1";

// ─── Provider ─────────────────────────────────────────────────────────────────

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "LOAD", items: JSON.parse(raw) });
    } catch {
      // ignore malformed storage
    }
  }, []);

  // Persist every update
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, size?: string, color?: string) =>
    dispatch({ type: "ADD", product, size, color });

  const removeItem = (id: number, size?: string) =>
    dispatch({ type: "REMOVE", id, size });

  const setQty = (id: number, size: string | undefined, qty: number) =>
    dispatch({ type: "SET_QTY", id, size, qty });

  const clearCart = () => dispatch({ type: "CLEAR" });

  const count    = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, setQty, clearCart, count, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCart(): CartCtx {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
