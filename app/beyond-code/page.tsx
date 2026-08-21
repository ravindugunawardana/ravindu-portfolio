import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import VentureCard from "@/components/beyond-code/VentureCard";
import { ventures } from "@/data/ventures";

const principles = [
  {
    title: "Ownership",
    description:
      "I've learned that building something means taking responsibility for what happens after the code is written.",
  },
  {
    title: "Customers",
    description:
      "Working directly with customers changed how I think about requirements, usability and product decisions.",
  },
  {
    title: "Economics",
    description:
      "Running a small business taught me to look beyond revenue and consider costs, margins and sustainability.",
  },
  {
    title: "Iteration",
    description:
      "Not every idea works the first time. Building, measuring and adjusting is part of the process.",
  },
];

export default function BeyondCodePage() {
  return (
    <>
      <Navbar />

      <main>
        <Section className="pb-16">
          <Container>
            <div className="max-w-4xl">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-blue-500">
                Beyond Code
              </p>

              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
                Software is only
                <br />
                part of building something.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                I've experimented with businesses, products and
                freelance work alongside my engineering career.
                Those experiences changed the way I think about
                customers, ownership and what makes software useful.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="pt-8">
          <Container>
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
                Ventures
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Things I've tried to build.
              </h2>
            </div>

            <div className="mt-12">
              {ventures.map((venture) => (
                <VentureCard
                  key={venture.number}
                  venture={venture}
                />
              ))}
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-800 md:grid-cols-2">
              {principles.map((principle) => (
                <div
                  key={principle.title}
                  className="bg-black p-8 md:p-10"
                >
                  <h3 className="text-xl font-semibold">
                    {principle.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-500">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 md:p-16">
              <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                The takeaway
              </p>

              <blockquote className="mt-8 max-w-4xl text-3xl font-medium leading-tight tracking-tight md:text-5xl">
                I don't only ask
                <span className="text-zinc-600">
                  {" "}
                  "Can we build it?"
                </span>

                <br />

                I also ask
                <span className="text-blue-500">
                  {" "}
                  "Should we build it?"
                </span>
              </blockquote>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}