import { ArrowUpRight } from "lucide-react";
import type { Venture } from "@/data/ventures";

type Props = {
  venture: Venture;
};

export default function VentureCard({ venture }: Props) {
  return (
    <article className="group border-t border-zinc-800 py-12">
      <div className="grid gap-8 md:grid-cols-[100px_1fr]">
        <span className="text-sm text-zinc-600">
          {venture.number}
        </span>

        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row">
            <div>
              <p className="text-sm text-blue-500">
                {venture.type}
              </p>

              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                {venture.title}
              </h2>
            </div>

            <span className="text-sm text-zinc-600">
              {venture.period}
            </span>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            {venture.description}
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {venture.lessons.map((lesson) => (
              <div
                key={lesson}
                className="rounded-2xl border border-zinc-800 p-5 text-sm leading-7 text-zinc-500"
              >
                {lesson}
              </div>
            ))}
          </div>

          {venture.link && (
            <a
              href={venture.link}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              Explore
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}