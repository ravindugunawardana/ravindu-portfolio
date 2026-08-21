import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import WritingCard from "@/components/writing/WritingCard";
import { writing } from "@/data/writing";

export default function WritingPage() {
  const published = writing.filter(
    (item) => item.status === "Published"
  );

  const drafts = writing.filter(
    (item) => item.status === "Draft"
  );

  return (
    <>
      <Navbar />

      <main>
        <Section className="pb-16">
          <Container>
            <div className="max-w-4xl">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-blue-500">
                Writing
              </p>

              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
                Notes from
                <br />
                the work.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                Short notes about engineering, product development,
                freelancing and the lessons that come from actually
                building things.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="pt-8">
          <Container>
            {published.length > 0 && (
              <>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
                    Published
                  </p>

                  <div className="mt-8">
                    {published.map((item) => (
                      <WritingCard
                        key={item.slug}
                        item={item}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {drafts.length > 0 && (
              <div className={published.length > 0 ? "mt-24" : ""}>
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
                      In the notebook
                    </p>

                    <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                      Ideas I want to write about.
                    </h2>
                  </div>
                </div>

                <div className="mt-8">
                  {drafts.map((item) => (
                    <WritingCard
                      key={item.slug}
                      item={item}
                    />
                  ))}
                </div>
              </div>
            )}
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}