// import Navbar from "@/components/navigation/Navbar";
// import Footer from "@/components/navigation/Footer";

// import Hero from "@/sections/hero/Hero";
// import Companies from "@/sections/companies/Companies";

// export default function Home() {

// return(

// <>

// <Navbar/>

// <Hero/>

// <Companies/>

// <Footer/>

// </>

// )

// }


import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

import {
  stats,
  engineeringAreas,
  recommendations,
} from "@/data/home";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}

        <Section className="min-h-[calc(100vh-80px)] flex items-center">
          <Container>
            <div className="max-w-6xl">
              <p className="mb-6 text-sm uppercase tracking-[0.3em] text-blue-500">
                Software Engineer · Builder · Entrepreneur
              </p>

              <h1 className="max-w-6xl text-5xl font-bold leading-[0.95] tracking-[-0.04em] md:text-8xl lg:text-9xl">
                I build software
                <br />
                and figure out
                <br />
                <span className="text-zinc-600">
                  what is worth building.
                </span>
              </h1>

              <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <p className="max-w-xl text-lg leading-8 text-zinc-400">
                  Software engineer with experience across backend
                  development, healthcare software, automation,
                  freelance products and small business ventures.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
                  >
                    View my work
                    <ArrowUpRight size={16} />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-zinc-600"
                  >
                    Let's talk
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* SCROLL INDICATOR */}

        <div className="border-y border-zinc-900">
          <Container>
            <div className="flex items-center justify-between py-5 text-xs uppercase tracking-[0.2em] text-zinc-700">
              <span>Selected experience</span>

              <ArrowDownRight size={16} />
            </div>
          </Container>
        </div>

        {/* QUICK PROOF */}

        <Section>
          <Container>
            <div className="grid border-y border-zinc-800 md:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="border-b border-zinc-800 p-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
                >
                  <p className="text-2xl font-semibold">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-sm text-zinc-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* SELECTED WORK */}

        <Section>
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                  Selected Work
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  Things I've built.
                </h2>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
              >
                See all work
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-16 grid gap-5 md:grid-cols-2">
              <Link
                href="/case-studies/commercial-cleaning-platform"
                className="group min-h-[420px] rounded-3xl border border-zinc-800 bg-zinc-950 p-8 transition-colors hover:border-zinc-600 md:p-10"
              >
                <p className="text-sm text-blue-500">
                  Freelance · Australia
                </p>

                <h3 className="mt-5 text-3xl font-semibold tracking-tight">
                  Commercial Cleaning Platform
                </h3>

                <p className="mt-5 max-w-lg leading-7 text-zinc-500">
                  Website customization, instant quotation workflow,
                  SEO pages, analytics, deployment and technical
                  support for a commercial cleaning business.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "SEO",
                    "Vercel",
                    "GitHub",
                    "Analytics",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-500"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-12 flex items-center gap-2 text-sm text-white">
                  Read case study
                  <ArrowUpRight size={16} />
                </div>
              </Link>

              <Link
                href="/case-studies/sparkler-cleaning"
                className="group min-h-[420px] rounded-3xl border border-zinc-800 bg-zinc-950 p-8 transition-colors hover:border-zinc-600 md:p-10"
              >
                <p className="text-sm text-blue-500">
                  Freelance · Australia
                </p>

                <h3 className="mt-5 text-3xl font-semibold tracking-tight">
                  Sparkler Cleaning Services
                </h3>

                <p className="mt-5 max-w-lg leading-7 text-zinc-500">
                  A responsive commercial website focused on clear
                  messaging, professional presentation and a simple
                  customer enquiry experience.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "Responsive UI",
                    "Forms",
                    "SEO",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-500"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-12 flex items-center gap-2 text-sm text-white">
                  Read case study
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            </div>
          </Container>
        </Section>

        {/* ENGINEERING PROFILE */}

        <Section className="border-y border-zinc-900">
          <Container>
            <div className="grid gap-16 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                  Engineering
                </p>

                <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
                  Comfortable close to the problem.
                </h2>
              </div>

              <div className="space-y-10">
                {engineeringAreas.map((area, index) => (
                  <div
                    key={area.title}
                    className="border-t border-zinc-800 pt-8"
                  >
                    <div className="flex gap-5">
                      <span className="text-sm text-zinc-700">
                        0{index + 1}
                      </span>

                      <div>
                        <h3 className="text-2xl font-semibold">
                          {area.title}
                        </h3>

                        <p className="mt-4 max-w-2xl leading-8 text-zinc-500">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  See the journey
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </Container>
        </Section>

        {/* BEYOND CODE */}

        <Section>
          <Container>
            <div className="rounded-3xl border border-zinc-800 p-8 md:p-14">
              <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-end">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                    Beyond Code
                  </p>

                  <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
                    I've tried building businesses too.
                  </h2>
                </div>

                <div>
                  <p className="leading-8 text-zinc-500">
                    From running a small gaming business to building
                    an online store and delivering projects directly
                    to international clients, I've learned to think
                    about software from the other side of the screen
                    too.
                  </p>

                  <Link
                    href="/beyond-code"
                    className="mt-8 inline-flex items-center gap-2 text-sm text-white"
                  >
                    Why that matters
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* RECOMMENDATIONS */}

        <Section>
          <Container>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                People I've worked with
              </p>

              <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
                What others say.
              </h2>
            </div>

            <div className="mt-16 grid gap-5 md:grid-cols-2">
              {recommendations.map((recommendation) => (
                <figure
                  key={recommendation.name}
                  className="rounded-3xl border border-zinc-800 p-8 md:p-10"
                >
                  <blockquote className="text-lg leading-8 text-zinc-300">
                    “{recommendation.quote}”
                  </blockquote>

                  <figcaption className="mt-8 border-t border-zinc-800 pt-6">
                    <p className="font-medium">
                      {recommendation.name}
                    </p>

                    <p className="mt-1 text-sm text-zinc-600">
                      {recommendation.role} ·{" "}
                      {recommendation.company}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </Section>

        {/* FINAL CTA */}

        <Section>
          <Container>
            <div className="border-t border-zinc-800 pt-16 md:pt-24">
              <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                Have something in mind?
              </p>

              <h2 className="mt-5 max-w-5xl text-5xl font-semibold tracking-tight md:text-8xl">
                Let's build something useful.
              </h2>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
                >
                  Get in touch
                  <ArrowUpRight size={16} />
                </Link>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-6 py-3 text-sm text-white"
                >
                  Explore the work
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}