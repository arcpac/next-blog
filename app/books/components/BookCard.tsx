import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Book } from "@/app/generated/prisma/client";
import BookCover from "./BookCover";
import AddToCartButton from "./AddToCartButton";

export default function BookCard({ book }: { book: Book }) {
    return (
        <Card className="w-full hover:shadow-md transition-all duration-200">
            <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
                <div>
                    <p className="text-sm font-semibold leading-tight line-clamp-2">{book.title}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{book.author}</p>
                </div>
                <AddToCartButton book={{
                    id: book.id,
                    title: book.title,
                    author: book.author,
                    price: book.price
                }} />
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-3 py-4">
                <BookCover title={book.title} author={book.author} />
                <p className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                    ${book.price.toFixed(2)}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center line-clamp-3">
                    {book.description}
                </p>
            </CardContent>
        </Card>
    );
}
