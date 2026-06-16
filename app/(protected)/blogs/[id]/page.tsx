import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '../../../../lib/prisma'
import { verifySession } from '@/lib/auth'
import { DeleteCommentButton } from '@/components/DeleteCommentButton'

type PostPageProps = {
    params: Promise<{ id: string }>
}

export default async function BlogPage({ params }: PostPageProps) {
    const { userId } = await verifySession()

    const { id } = await params

    const post = await prisma.post.findUnique({
        where: { id },
        include: { author: true, comments: true },
    })

    if (!post) notFound()

    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <Link
                href="/products"
                className="inline-flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors mb-8"
            >
                ← Back to posts
            </Link>
            <article>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                    {post.title}
                </h1>
                <div className="mt-2 flex gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{post.author.first_name} {post.author.last_name}</span>
                    <span>·</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="mt-6 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {post.content}
                </p>
            </article>

            <section className="mt-10">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                    Comments ({post.comments.length})
                </h2>
                {post.comments.length === 0 ? (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">No comments yet.</p>
                ) : (
                    <ul className="space-y-3">
                        {post.comments.map((comment) => (
                            <li
                                key={comment.id}
                                className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                            >
                                <p className="text-sm text-zinc-700 dark:text-zinc-300">{comment.content}</p>
                                <div className="mt-1 flex items-center justify-between">
                                    <span className="text-xs text-zinc-400 dark:text-zinc-500">
                                        {new Date(comment.createdAt).toLocaleDateString()}
                                    </span>
                                    {userId === post.authorId && (
                                        <DeleteCommentButton commentId={comment.id} />
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}
