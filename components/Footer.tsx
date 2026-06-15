export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-500">
        <span>© {new Date().getFullYear()} Next.js Blog</span>
        <span>Built with Next.js &amp; Tailwind CSS</span>
      </div>
    </footer>
  );
}
