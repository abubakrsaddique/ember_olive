"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/content/restaurant";

export type CartLine = {
  name: string;
  price: number;
  emoji: string;
  qty: number;
};

type CartState = {
  items: CartLine[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (item: MenuItem) => void;
  inc: (name: string) => void;
  dec: (name: string) => void;
  remove: (name: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      setOpen: (open) => set({ isOpen: open }),

      add: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.name === item.name);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.name === item.name ? { ...i, qty: i.qty + 1 } : i,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              { name: item.name, price: item.price, emoji: item.emoji, qty: 1 },
            ],
          };
        }),

      inc: (name) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.name === name ? { ...i, qty: Math.min(i.qty + 1, 20) } : i,
          ),
        })),

      dec: (name) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.name === name ? { ...i, qty: i.qty - 1 } : i))
            .filter((i) => i.qty > 0),
        })),

      remove: (name) =>
        set((state) => ({ items: state.items.filter((i) => i.name !== name) })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "ember-cart",
      // sirf items localStorage mein save honge, drawer ka open/close nahi
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
