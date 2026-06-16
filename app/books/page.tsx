import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import BookList from "./components/BookList";

function BooksSkeleton() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-72 w-full rounded-xl" />
            ))}
        </div>
    );
}

export default function BooksPage() {
    return (
        <main className="max-w-5xl mx-auto px-6 py-12">
            <h1 className="text-2xl font-bold mb-8 text-zinc-900 dark:text-zinc-50">Ebooks</h1>
            <Suspense fallback={<BooksSkeleton />}>
                <BookList />
            </Suspense>
        </main>
    );
}
