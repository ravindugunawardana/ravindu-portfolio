import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import JourneyTimeline from "@/components/journey/JourneyTimeline";

export default function JourneyPage() {
  return (
    <>
      <Navbar />

      <main>
        <Section className="pb-20">
          <Container>
            <div className="max-w-4xl">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-blue-500">
                The Journey
              </p>

              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
                From learning
                <br />
                to building.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                My path has moved between software engineering,
                enterprise systems, research, freelance work and
                entrepreneurship. Each stage has changed the way I
                approach the next one.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="pt-8">
          <Container>
            <JourneyTimeline />
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}