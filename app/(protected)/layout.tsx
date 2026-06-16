import { verifySession } from '@/lib/auth'

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  await verifySession()
  return <>{children}</>
}
