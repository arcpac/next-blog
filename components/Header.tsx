import Link from "next/link";
import { getSession } from "@/lib/session";
import { logoutUser } from "@/app/actions/logout";
import { getUserById } from "@/lib/user";
import CartIcon from "./CartIcon";

export default async function Header() {
  const session = await getSession();
  const user = session?.userId ? await getUserById(session.userId) : null;
  console.log('user: ', user)
  console.log('session: ', session)
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 hover:opacity-75 transition-opacity">
          Next.js Blog
        </Link>
        <nav className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400 items-center">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Home
          </Link>
          <Link href="/blogs" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Blogs
          </Link>
          <Link href="/books" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Books
          </Link>
          <CartIcon />
          {user ? (
            <>
              <span className="text-zinc-900 dark:text-zinc-50 font-medium">
                {user.username}
              </span>
              <form action={logoutUser}>
                <button type="submit" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/register" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                Register
              </Link>
              <Link href="/login" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                Login
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
