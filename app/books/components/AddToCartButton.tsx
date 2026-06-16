"use client";

import { useCartStore, type CartBook } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check } from "lucide-react";

export default function AddToCartButton({ book }: { book: CartBook }) {
    const { items, addToCart } = useCartStore();
    const inCart = items.some((i) => i.id === book.id);

    return (
        <Button
            size="sm"
            variant={inCart ? "secondary" : "default"}
            onClick={() => {
                addToCart(book)
            }}
            disabled={inCart}
            className="shrink-0"
        >
            {inCart ? (
                <>
                    <Check size={14} className="mr-1" />
                    In Cart
                </>
            ) : (
                <>
                    <ShoppingCart size={14} className="mr-1" />
                    Add
                </>
            )}
        </Button>
    );
}
