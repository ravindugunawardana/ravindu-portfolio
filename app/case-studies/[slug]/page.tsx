import { notFound } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import CaseStudyHeader from "@/components/case-studies/CaseStudyHeader";
import CaseStudyContent from "@/components/case-studies/CaseStudyContent";
import { projects } from "@/data/projects";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects
    .filter((project) => project.caseStudy)
    .map((project) => ({
      slug: project.slug,
    }));
}

export default async function CaseStudyPage({
  params,
}: Props) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project?.caseStudy) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <CaseStudyHeader project={project} />

        <CaseStudyContent project={project} />
      </main>

      <Footer />
    </>
  );
}