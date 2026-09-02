import { notFound } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import CaseStudyHeader from "@/components/case-studies/CaseStudyHeader";
import CaseStudyContent from "@/components/case-studies/CaseStudyContent";

import { caseStudies } from "@/data/case-studies";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({
    slug: caseStudy.slug,
  }));
}

export default async function CaseStudyPage({
  params,
}: Props) {
  const { slug } = await params;

  const caseStudy = caseStudies.find(
    (item) => item.slug === slug
  );

  if (!caseStudy) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <CaseStudyHeader caseStudy={caseStudy} />

        <CaseStudyContent caseStudy={caseStudy} />
      </main>

      <Footer />
    </>
  );
}