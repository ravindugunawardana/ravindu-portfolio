import Container from "@/components/layout/Container";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export default function CaseStudyHeader({ project }: Props) {
  return (
    <section className="border-b border-zinc-800">
      <Container className="py-24 md:py-32">
        <div className="max-w-5xl">
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500">
            <span>{project.category}</span>

            <span className="text-zinc-700">/</span>

            <span>{project.type}</span>

            {project.location && (
              <>
                <span className="text-zinc-700">/</span>
                <span>{project.location}</span>
              </>
            )}

            <span className="text-zinc-700">/</span>

            <span>{project.year}</span>
          </div>

          <h1 className="mt-8 text-5xl font-bold tracking-tight md:text-7xl">
            {project.title}
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-zinc-400">
            {project.description}
          </p>

          <div className="mt-12 flex flex-wrap gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-400"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}