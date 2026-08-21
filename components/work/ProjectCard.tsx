import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 transition-colors hover:border-zinc-700">
      <div className="aspect-[16/9] bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8">
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="rounded-full border border-zinc-700 bg-black/30 px-3 py-1 text-xs text-zinc-400">
              {project.category}
            </span>

            <span className="text-xs text-zinc-600">
              {project.year}
            </span>
          </div>

          <div>
            <p className="mb-2 text-sm text-blue-500">
              {project.type}
            </p>

            <h3 className="text-2xl font-semibold tracking-tight">
              {project.title}
            </h3>
          </div>
        </div>
      </div>

      <div className="p-8">
        <p className="leading-7 text-zinc-400">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-500"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-5">
          <Link
            href={`/case-studies/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-blue-400"
          >
            View case study
            <ArrowUpRight size={15} />
          </Link>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-zinc-500 transition-colors hover:text-white"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}