import { createSafeActionClient } from 'next-safe-action'
import { verifySession } from '@/lib/auth'

export const actionClient = createSafeActionClient()

export const protectedAction = actionClient.use(async ({ next }) => {
  const session = await verifySession()
  return next({ ctx: { userId: session.userId } })
})
