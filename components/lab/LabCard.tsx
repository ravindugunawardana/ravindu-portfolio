import { ArrowUpRight } from "lucide-react";
import type { LabItem } from "@/data/lab";

type Props = {
  item: LabItem;
};

export default function LabCard({ item }: Props) {
  return (
    <article className="group border-t border-zinc-800 py-10">
      <div className="grid gap-8 md:grid-cols-[100px_1fr_auto] md:items-start">
        <span className="text-sm text-zinc-600">
          {item.number}
        </span>

        <div>
          <p className="text-sm text-blue-500">
            {item.category}
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            {item.title}
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
            {item.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {item.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-500"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {item.href && (
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${item.title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 text-zinc-500 transition group-hover:border-zinc-600 group-hover:text-white"
          >
            <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </article>
  );
}