import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import LabCard from "@/components/lab/LabCard";
import { labItems } from "@/data/lab";

const areas = [
  {
    title: "Backend Engineering",
    description:
      "Java, Spring Boot, REST APIs, databases and production-oriented application development.",
  },
  {
    title: "AI & Computer Vision",
    description:
      "Exploring computer vision, OCR and practical AI applications.",
  },
  {
    title: "Automation",
    description:
      "Using scripting, CI/CD and tooling to remove repetitive engineering work.",
  },
  {
    title: "Cloud & Deployment",
    description:
      "Working with AWS, GitHub and modern deployment platforms such as Vercel.",
  },
];

export default function LabPage() {
  return (
    <>
      <Navbar />

      <main>
        <Section className="pb-16">
          <Container>
            <div className="max-w-4xl">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-blue-500">
                The Lab
              </p>

              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
                Things I'm
                <br />
                still figuring out.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                Not everything I build starts with a client or a
                production requirement. The lab is where I experiment,
                explore technologies and turn ideas into working
                software.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="pt-8">
          <Container>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-800 md:grid-cols-2">
              {areas.map((area) => (
                <div
                  key={area.title}
                  className="bg-black p-8 md:p-10"
                >
                  <h2 className="text-xl font-semibold">
                    {area.title}
                  </h2>

                  <p className="mt-4 leading-7 text-zinc-500">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
                Selected Experiments
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Building is how I learn.
              </h2>
            </div>

            <div className="mt-16">
              {labItems.map((item) => (
                <LabCard
                  key={item.number}
                  item={item}
                />
              ))}
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="rounded-3xl border border-zinc-800 p-8 md:p-12">
              <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                Currently Exploring
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Java",
                  "Spring Boot",
                  "System Design",
                  "Cloud",
                  "DevOps",
                  "Automation",
                  "AI",
                  "Next.js",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}