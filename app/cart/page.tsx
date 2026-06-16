"use client";

import { useCartStore } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { Trash2, X } from "lucide-react";
import BookCover from "@/app/books/components/BookCover";

export default function CartPage() {
    const { items, removeFromCart, clearCart, totalPrice } = useCartStore();

    if (items.length === 0) {
        return (
            <main className="max-w-3xl mx-auto px-6 py-12 text-center">
                <h1 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">Your Cart</h1>
                <p className="text-zinc-500 dark:text-zinc-400">No items in your cart.</p>
            </main>
        );
    }

    return (
        <main className="max-w-3xl mx-auto px-6 py-12">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Your Cart</h1>
                <Button variant="ghost" size="sm" onClick={clearCart} className="text-zinc-500 hover:text-red-500">
                    <Trash2 size={14} className="mr-1" />
                    Clear all
                </Button>
            </div>

            <ul className="space-y-4">
                {items.map((item) => (
                    <li
                        key={item.id}
                        className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                    >
                        <BookCover title={item.title} author={item.author} />
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-zinc-900 dark:text-zinc-50 line-clamp-1">{item.title}</p>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.author}</p>
                            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mt-1">
                                ${item.price.toFixed(2)} × {item.quantity}
                            </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <p className="font-bold text-zinc-900 dark:text-zinc-50">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeFromCart(item.id)}
                                className="h-7 w-7 text-zinc-400 hover:text-red-500"
                            >
                                <X size={14} />
                            </Button>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="mt-8 flex justify-end border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="text-right">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Subtotal</p>
                    <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        ${totalPrice.toFixed(2)}
                    </p>
                </div>
            </div>
        </main>
    );
}
