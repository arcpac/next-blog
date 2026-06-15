import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decrypt } from '@/lib/session'

const protectedRoutes = ['/blogs/new', '/posts/new', '/dashboard']
const authRoutes = ['/login', '/register']

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname
  const token = req.cookies.get('session')?.value
  const session = token ? await decrypt(token) : null

  if (protectedRoutes.some(r => path.startsWith(r)) && !session?.userId) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  if (authRoutes.includes(path) && session?.userId) {
    return NextResponse.redirect(new URL('/blogs', req.nextUrl))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
