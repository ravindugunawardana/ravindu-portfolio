import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WritingItem } from "@/data/writing";

type Props = {
  item: WritingItem;
};

export default function WritingCard({ item }: Props) {
  const isPublished = item.status === "Published";

  return (
    <article className="group border-t border-zinc-800 py-10">
      <div className="grid gap-6 md:grid-cols-[160px_1fr_auto] md:items-start">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-600">
            {item.category}
          </span>

          <p className="mt-3 text-sm text-zinc-600">
            {item.date ?? item.status}
          </p>
        </div>

        <div>
          {isPublished ? (
            <Link href={`/writing/${item.slug}`}>
              <h2 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-blue-400">
                {item.title}
              </h2>
            </Link>
          ) : (
            <h2 className="text-2xl font-semibold tracking-tight">
              {item.title}
            </h2>
          )}

          <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
            {item.excerpt}
          </p>

          {item.readTime && (
            <p className="mt-5 text-sm text-zinc-600">
              {item.readTime} read
            </p>
          )}
        </div>

        {isPublished && (
          <Link
            href={`/writing/${item.slug}`}
            aria-label={`Read ${item.title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 text-zinc-500 transition group-hover:border-zinc-600 group-hover:text-white"
          >
            <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
    </article>
  );
}