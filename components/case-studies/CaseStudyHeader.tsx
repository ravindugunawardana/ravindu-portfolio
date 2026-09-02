import Container from "@/components/layout/Container";
import type { CaseStudy } from "@/data/case-studies";

type Props = {
  caseStudy: CaseStudy;
};

export default function CaseStudyHeader({
  caseStudy,
}: Props) {
  return (
    <section className="border-b border-zinc-900">
      <Container className="py-24 md:py-32">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm uppercase tracking-[0.25em] text-blue-500">
            {caseStudy.category}
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {caseStudy.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
            {caseStudy.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-zinc-500">
            <div>
              <span className="text-zinc-700">Role</span>{" "}
              {caseStudy.role}
            </div>

            <div>
              <span className="text-zinc-700">Year</span>{" "}
              {caseStudy.year}
            </div>

            <div>
              <span className="text-zinc-700">Client</span>{" "}
              {caseStudy.client}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {caseStudy.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-500"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}