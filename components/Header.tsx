import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 hover:opacity-75 transition-opacity">
          Next.js Blog
        </Link>
        <nav className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Home
          </Link>
          <Link href="/products" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Products
          </Link>
          <Link href="/register" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
