import Link from 'next/link'
import { prisma } from '../../lib/prisma'

export default async function BlogsPage() {
    const posts = await prisma.post.findMany({
        include: { author: true, comments: true },
        orderBy: { createdAt: 'desc' },
    })

    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">Blog Posts</h1>
            <ul className="space-y-4">
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link
                            href={`/products/${post.id}`}
                            className="block p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors group"
                        >
                            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                                {post.title}
                            </h2>
                            <div className="mt-1 flex gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                                <span>{post.author.first_name} {post.author.last_name}</span>
                                <span>·</span>
                                <span>{post.comments.length} comment{post.comments.length !== 1 ? 's' : ''}</span>
                                <span>·</span>
                                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
