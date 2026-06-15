import Link from 'next/link'
import { prisma } from '../../lib/prisma'

export default async function ProductsPage() {
    const products = await prisma.products.findMany({
        orderBy: { title: 'asc' },
    })

    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">Products</h1>
            <ul className="space-y-4">
                {products.map((product) => (
                    <li key={product.id}>
                        <Link
                            href={`/posts/${product.id}`}
                            className="block p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors group"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">{product.sku}</span>
                                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                                    ${Number(product.basePrice).toFixed(2)}
                                </span>
                            </div>
                            <h2 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                                {product.title}
                            </h2>
                            <div className="mt-1 flex gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                                <span>{product.brand}</span>
                                <span>·</span>
                                <span>{product.subCategory}</span>
                                <span>·</span>
                                <span>{product.segment}</span>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
