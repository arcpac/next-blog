import { Skeleton } from "@/components/ui/skeleton"

export default function BlogSkeleton() {
    return (
        <li>
            <div
                className="block p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 "
            >
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-8 w-full" />
                </div>
            </div>
        </li>
    )
}