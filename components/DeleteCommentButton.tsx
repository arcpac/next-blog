'use client'
import { useAction } from 'next-safe-action/hooks'
import { deleteComment } from '@/app/actions/delete-comment'

export function DeleteCommentButton({ commentId }: { commentId: string }) {
  const { execute, isPending } = useAction(deleteComment)
  return (
    <button
      onClick={() => execute({ commentId })}
      disabled={isPending}
      className="text-xs text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
    >
      {isPending ? 'Deleting…' : 'Delete'}
    </button>
  )
}
