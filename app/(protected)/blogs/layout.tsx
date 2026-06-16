

export default function BlogLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">Blog Posts</h1>
            {children}
        </div>
    );
}
