import { BookOpen } from "lucide-react";

const GRADIENTS = [
    "from-violet-500 to-purple-700",
    "from-blue-500 to-cyan-700",
    "from-emerald-500 to-teal-700",
    "from-orange-500 to-red-700",
    "from-pink-500 to-rose-700",
    "from-amber-500 to-yellow-700",
    "from-indigo-500 to-blue-700",
    "from-sky-500 to-indigo-700",
];

function hashTitle(title: string) {
    let h = 0;
    for (const c of title) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h % GRADIENTS.length;
}

export default function BookCover({ title, author }: { title: string; author: string }) {
    const gradient = GRADIENTS[hashTitle(title)];
    return (
        <div
            className={`bg-gradient-to-br ${gradient} w-32 h-44 rounded-lg flex flex-col items-center justify-center gap-2 shadow-md`}
        >
            <BookOpen className="text-white/80" size={32} />
            <div className="px-3 text-center">
                <p className="text-white text-xs font-semibold leading-tight line-clamp-2">{title}</p>
                <p className="text-white/70 text-[10px] mt-1 line-clamp-1">{author}</p>
            </div>
        </div>
    );
}
