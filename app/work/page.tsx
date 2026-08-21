"use client";

import { useMemo, useState } from "react";

import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import ProjectCard from "@/components/work/ProjectCard";
import ProjectFilter, {
  type FilterValue,
} from "@/components/work/ProjectFilter";
import { projects } from "@/data/projects";

export default function WorkPage() {
  const [filter, setFilter] = useState<FilterValue>("All");

  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === filter
    );
  }, [filter]);

  return (
    <>
      <Navbar />

      <main>
        <Section className="pb-16">
          <Container>
            <div className="max-w-4xl">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-blue-500">
                Selected Work
              </p>

              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
                Software I've built
                <br />
                across different worlds.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                From enterprise healthcare systems and automation
                to commercial websites, AI research and independent
                products, these projects represent how I've applied
                engineering to real problems.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="pt-8">
          <Container>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <p className="text-sm text-zinc-500">
                {filteredProjects.length} projects
              </p>

              <ProjectFilter
                active={filter}
                onChange={setFilter}
              />
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                />
              ))}
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}