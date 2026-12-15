import { ArrowUpRight } from "lucide-react";

import Container from "@/components/layout/Container";
import { projects } from "@/data/projects";

const selectedProjectSlugs = [
  "cambio-healthcare",
  "ocellus",
  "lester",
  "lost-and-found-system",
];

const selectedProjects = selectedProjectSlugs.map((slug) => {
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    throw new Error(`Selected project "${slug}" was not found.`);
  }

  return project;
});

const contactLinks = [
  {
    label: "Email",
    value: "ravindugunawardana7@gmail.com",
    href: "mailto:ravindugunawardana7@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ravindu-gunawardana-4614311b8",
    href: "https://www.linkedin.com/in/ravindu-gunawardana-4614311b8/",
  },
  {
    label: "GitHub",
    value: "github.com/ravindugunawardana",
    href: "https://github.com/ravindugunawardana",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-zinc-800/80">
        <Container className="flex items-center justify-between py-6">
          <p className="text-sm font-semibold tracking-[0.16em]">
            RAVINDU GUNAWARDANA
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            Software Engineer
          </p>
        </Container>
      </header>

      <section className="py-24 md:py-36">
        <Container>
          <div className="max-w-5xl">
            <p className="mb-7 text-xs uppercase tracking-[0.3em] text-blue-400">
              Selected work · 2024—2026
            </p>
            <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.05em] md:text-7xl lg:text-8xl">
              Thoughtful software,
              <br />
              built for real problems.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
              A selection of engineering work across healthcare technology,
              research and open-source software.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="selected-work" className="pb-24 md:pb-32">
        <Container>
          <div className="mb-10 flex items-end justify-between border-b border-zinc-800 pb-5">
            <h2
              id="selected-work"
              className="text-sm uppercase tracking-[0.24em] text-zinc-400"
            >
              Selected projects
            </h2>
            <span className="text-sm text-zinc-600">
              {String(selectedProjects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {selectedProjects.map((project, index) => (
              <article
                key={project.slug}
                className="flex min-h-[310px] flex-col rounded-2xl border border-zinc-800 bg-zinc-950/70 p-7 transition-colors hover:border-zinc-700 md:p-9"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-zinc-500">
                  <span>{project.type}</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <h3 className="mt-10 text-2xl font-medium tracking-tight md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-xl leading-7 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-500"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-zinc-300 transition-colors hover:text-white"
                  >
                    View on GitHub
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="contact"
        className="border-t border-zinc-800/80 py-20 md:py-24"
      >
        <Container>
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
                Contact
              </p>
              <h2
                id="contact"
                className="mt-5 text-4xl font-medium tracking-tight md:text-5xl"
              >
                Get in touch.
              </h2>
            </div>

            <div className="divide-y divide-zinc-800 border-y border-zinc-800">
              {contactLinks.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={contact.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span>
                    <span className="block text-sm text-zinc-500">
                      {contact.label}
                    </span>
                    <span className="mt-1 block text-sm text-zinc-200 transition-colors group-hover:text-white">
                      {contact.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-zinc-600 transition-colors group-hover:text-white"
                  />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
