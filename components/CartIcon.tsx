"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";

export default function CartIcon() {
    const totalItems = useCartStore((s) => s.totalItems);

    return (
        <Link href="/cart" className="relative hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            <ShoppingCart size={18} />
            {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItems > 9 ? "9+" : totalItems}
                </span>
            )}
        </Link>
    );
}
