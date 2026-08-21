import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import Heading from "@/components/layout/Heading";

import CompanyCard from "@/components/cards/CompanyCard";

import { companies } from "@/data/companies";

export default function Companies() {
  return (
    <Section>
      <Container>
        <Heading
          eyebrow="Experience"
          title="Trusted Across Products & Industries"
          description="From enterprise healthcare software in Sweden to commercial platforms in Australia and AI research projects, I've had the opportunity to solve problems across different industries."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard key={company.title} {...company} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
