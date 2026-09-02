import Link from "next/link"
import Navbar from "@/components/navigation/Navbar"
import Footer from "@/components/navigation/Footer"
import { caseStudies } from "@/data/case-studies"

export default function CaseStudiesPage() {
  return (
    <>
    <Navbar />

    <main className="min-h-screen">
      <section className="mx-auto max-w-6xl px-6 py-24">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Case Studies
          </p>

          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Building things that solve real problems.
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A closer look at selected projects, the problems behind them,
            the decisions made during development, and the outcomes.
          </p>
        </div>

        {/* Case Studies */}
        <div className="grid gap-8 md:grid-cols-2">
          {caseStudies.map((caseStudy) => (
            <Link
              key={caseStudy.slug}
              href={`/case-studies/${caseStudy.slug}`}
              className="group"
            >
              <article className="h-full rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                {/* Category + Year */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">
                    {caseStudy.category}
                  </span>

                  <span className="text-sm text-muted-foreground">
                    {caseStudy.year}
                  </span>
                </div>

                {/* Title */}
                <h2 className="mt-8 text-2xl font-semibold tracking-tight transition-colors group-hover:underline">
                  {caseStudy.title}
                </h2>

                {/* Subtitle */}
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  {caseStudy.subtitle}
                </p>

                {/* Description */}
                <p className="mt-6 leading-7 text-muted-foreground">
                  {caseStudy.description}
                </p>

                {/* Tags */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {caseStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <div className="mt-8 text-sm font-medium">
                  Read case study →
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>

    <Footer />
    </>
  )
}
