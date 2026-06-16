'use server'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { protectedAction } from '@/lib/safe-action'
import { DeleteCommentSchema } from '@/lib/schemas/delete-comment'

export const deleteComment = protectedAction
  .schema(DeleteCommentSchema)
  .action(async ({ parsedInput: { commentId }, ctx: { userId } }) => {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      include: { post: { select: { authorId: true } } },
    })

    if (!comment) return { failure: 'Comment not found.' }
    if (comment.post.authorId !== userId) return { failure: 'Not authorized.' }

    await prisma.comment.delete({ where: { id: commentId } })
    revalidatePath(`/blogs/${comment.postId}`)
  })
