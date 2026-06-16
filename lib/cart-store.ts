"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { syncCartToDb } from "@/app/actions/sync-cart";

export type CartBook = {
    id: string;
    title: string;
    author: string;
    price: number;
};

type CartItem = CartBook & { quantity: number };

type CartStore = {
    cartId: string;
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
    addToCart: (book: CartBook) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
};

let syncTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleSync(cartId: string, items: CartItem[]) {
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
        syncCartToDb(
            cartId,
            items.map((i) => ({ bookId: i.id, quantity: i.quantity }))
        );
    }, 300);
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            cartId:
                typeof crypto !== "undefined"
                    ? crypto.randomUUID()
                    : Math.random().toString(36).slice(2),
            items: [],
            totalItems: 0,
            totalPrice: 0,

            addToCart(book) {
                const existing = get().items.find((i) => i.id === book.id);
                const items = existing
                    ? get().items.map((i) =>
                          i.id === book.id ? { ...i, quantity: i.quantity + 1 } : i
                      )
                    : [...get().items, { ...book, quantity: 1 }];
                const totalItems = items.reduce((s, i) => s + i.quantity, 0);
                const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);
                set({ items, totalItems, totalPrice });
                scheduleSync(get().cartId, items);
            },

            removeFromCart(id) {
                const items = get().items.filter((i) => i.id !== id);
                const totalItems = items.reduce((s, i) => s + i.quantity, 0);
                const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);
                set({ items, totalItems, totalPrice });
                scheduleSync(get().cartId, items);
            },

            clearCart() {
                set({ items: [], totalItems: 0, totalPrice: 0 });
                scheduleSync(get().cartId, []);
            },
        }),
        {
            name: "cart",
            // don't re-derive totals from storage — recompute on hydration
            onRehydrateStorage: () => (state) => {
                if (!state) return;
                state.totalItems = state.items.reduce((s, i) => s + i.quantity, 0);
                state.totalPrice = state.items.reduce((s, i) => s + i.price * i.quantity, 0);
            },
        }
    )
);
