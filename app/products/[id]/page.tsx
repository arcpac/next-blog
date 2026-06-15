import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '../../../lib/prisma'

type PostPageProps = {
    params: Promise<{ id: string }>
}

export default async function ProductsPage({ params }: PostPageProps) {
    const { id } = await params

    const product = await prisma.products.findUnique({ where: { id } })

    if (!product) notFound()

    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <Link
                href="/posts"
                className="inline-flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors mb-8"
            >
                ← Back to products
            </Link>
            <article>
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">{product.sku}</span>
                <h1 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                    {product.title}
                </h1>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                        <dt className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Brand</dt>
                        <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">{product.brand}</dd>
                    </div>
                    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                        <dt className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Base Price</dt>
                        <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">${Number(product.basePrice).toFixed(2)}</dd>
                    </div>
                    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                        <dt className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Category</dt>
                        <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">{product.subCategory}</dd>
                    </div>
                    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                        <dt className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Segment</dt>
                        <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">{product.segment}</dd>
                    </div>
                </dl>
            </article>
        </div>
    )
}
