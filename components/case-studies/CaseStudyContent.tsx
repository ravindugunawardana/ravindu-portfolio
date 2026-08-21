import Container from "@/components/layout/Container";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export default function CaseStudyContent({ project }: Props) {
  if (!project.caseStudy) {
    return null;
  }

  const study = project.caseStudy;

  return (
    <section>
      <Container className="py-24">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
              Case Study
            </p>

            <p className="mt-5 text-sm leading-7 text-zinc-500">
              {study.role}
            </p>
          </aside>

          <div className="max-w-3xl">
            <CaseStudyBlock
              title="Overview"
              content={study.overview}
            />

            <CaseStudyBlock
              title="The challenge"
              content={study.challenge}
            />

            <CaseStudyBlock
              title="My approach"
              content={study.approach}
            />

            <div className="mt-24 space-y-20">
              {study.sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {section.title}
                  </h2>

                  <p className="mt-5 leading-8 text-zinc-400">
                    {section.content}
                  </p>

                  {section.bullets && (
                    <ul className="mt-6 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-zinc-400"
                        >
                          <span className="text-blue-500">•</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <CaseStudyBlock
              title="Outcome"
              content={study.outcome}
            />

            {study.lessons && (
              <div className="mt-24">
                <h2 className="text-2xl font-semibold tracking-tight">
                  What I learned
                </h2>

                <ul className="mt-8 space-y-5">
                  {study.lessons.map((lesson) => (
                    <li
                      key={lesson}
                      className="border-l border-zinc-700 pl-5 leading-7 text-zinc-400"
                    >
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-24 flex flex-wrap gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
                >
                  Visit project
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-zinc-700 px-6 py-3 text-sm transition hover:border-white"
                >
                  View GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CaseStudyBlock({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <div className="mt-20 first:mt-0">
      <h2 className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>

      <p className="mt-5 text-lg leading-9 text-zinc-400">
        {content}
      </p>
    </div>
  );
}