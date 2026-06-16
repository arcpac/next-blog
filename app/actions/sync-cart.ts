"use server";

import { prisma } from "@/lib/prisma";

export async function syncCartToDb(
    cartId: string,
    items: { bookId: string; quantity: number }[]
) {
    await prisma.cartItem.deleteMany({ where: { cartId } });
    if (items.length) {
        await prisma.cartItem.createMany({
            data: items.map((i) => ({ cartId, bookId: i.bookId, quantity: i.quantity })),
        });
    }
}
