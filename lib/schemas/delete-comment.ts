import { z } from 'zod'

export const DeleteCommentSchema = z.object({ commentId: z.string() })
