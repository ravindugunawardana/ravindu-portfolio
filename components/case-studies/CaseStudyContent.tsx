import Container from "@/components/layout/Container";
import type { CaseStudy } from "@/data/case-studies";

type Props = {
  caseStudy: CaseStudy;
};

export default function CaseStudyContent({ caseStudy }: Props) {
  return (
    <section>
      <Container className="py-24">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
              Case Study
            </p>

            <div className="mt-6 space-y-5 text-sm leading-7 text-zinc-500">
              <div>
                <p className="text-zinc-600">Role</p>
                <p className="text-zinc-400">{caseStudy.role}</p>
              </div>

              <div>
                <p className="text-zinc-600">Client</p>
                <p className="text-zinc-400">{caseStudy.client}</p>
              </div>

              <div>
                <p className="text-zinc-600">Duration</p>
                <p className="text-zinc-400">{caseStudy.duration}</p>
              </div>

              <div>
                <p className="text-zinc-600">Year</p>
                <p className="text-zinc-400">{caseStudy.year}</p>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="max-w-3xl">
            <CaseStudyBlock
              title="Overview"
              content={caseStudy.overview}
            />

            <CaseStudyListBlock
              title="The challenge"
              items={caseStudy.challenge}
            />

            <CaseStudyListBlock
              title="My approach"
              items={caseStudy.approach}
            />

            <CaseStudyListBlock
              title="The solution"
              items={caseStudy.solution}
            />

            {/* Detailed sections */}
            <div className="mt-24 space-y-20">
              {caseStudy.sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {section.title}
                  </h2>

                  <div className="mt-6 space-y-5">
                    {section.content.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="leading-8 text-zinc-400"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <CaseStudyListBlock
              title="Outcome"
              items={caseStudy.outcome}
            />

            {/* Technologies */}
            <div className="mt-24">
              <h2 className="text-2xl font-semibold tracking-tight">
                Technologies
              </h2>

              <div className="mt-8 flex flex-wrap gap-2">
                {caseStudy.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-400"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="mt-16">
              <div className="flex flex-wrap gap-2">
                {caseStudy.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-zinc-600"
                  >
                    #{tag.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                ))}
              </div>
            </div>

            {/* Back */}
            <div className="mt-24 border-t border-zinc-900 pt-8">
              <a
                href="/case-studies"
                className="text-sm text-zinc-500 transition hover:text-white"
              >
                ← Back to case studies
              </a>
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

function CaseStudyListBlock({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="mt-20">
      <h2 className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>

      <ul className="mt-7 space-y-5">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-4 leading-8 text-zinc-400"
          >
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />

            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}