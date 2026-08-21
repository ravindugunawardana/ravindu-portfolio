import Link from "next/link";

import {
  ArrowUpRight,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

const opportunities = [
  {
    title: "For employers",
    description:
      "I'm interested in Junior, Associate and Software Engineer opportunities where I can contribute to backend, full-stack or product engineering teams.",
    action: "View my work",
    href: "/work",
  },
  {
    title: "For clients",
    description:
      "Need a website, business workflow, technical improvement or deployment help? I work with clients to turn requirements into practical solutions.",
    action: "Start a conversation",
    href: "mailto:YOUR_EMAIL@example.com",
  },
];

const contactLinks = [
  {
    label: "Email",
    value: "ravindugunawardana7@gmail.com",
    href: "mailto:ravindugunawardana7@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ravindu-gunawardana-4614311b8",
    href: "https://www.linkedin.com/in/ravindu-gunawardana-4614311b8/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "github.com/ravindugunawardana",
    href: "https://github.com/ravindugunawardana",
    icon: FaGithub,
  },
  {
    label: "Upwork",
    value: "upwork.com/freelancers/~0159443735b508ebd7",
    href: "https://www.upwork.com/freelancers/~0159443735b508ebd7",
    icon: BriefcaseBusiness,
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        <Section className="pb-16">
          <Container>
            <div className="max-w-5xl">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-blue-500">
                Contact
              </p>

              <h1 className="text-5xl font-bold tracking-tight md:text-8xl">
                Let's build
                <br />
                something useful.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                Whether you're looking for an engineer to join your
                team or someone to help turn a project into working
                software, I'd be happy to hear what you're working on.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="pt-8">
          <Container>
            <div className="grid gap-6 md:grid-cols-2">
              {opportunities.map((opportunity) => {
                const isExternal =
                  opportunity.href.startsWith("mailto:");

                return (
                  <div
                    key={opportunity.title}
                    className="group rounded-3xl border border-zinc-800 p-8 transition-colors hover:border-zinc-700 md:p-10"
                  >
                    <p className="text-sm uppercase tracking-[0.2em] text-blue-500">
                      {opportunity.title}
                    </p>

                    <p className="mt-6 text-lg leading-8 text-zinc-400">
                      {opportunity.description}
                    </p>

                    {isExternal ? (
                      <a
                        href={opportunity.href}
                        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white"
                      >
                        {opportunity.action}
                        <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <Link
                        href={opportunity.href}
                        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white"
                      >
                        {opportunity.action}
                        <ArrowUpRight size={16} />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="grid gap-12 md:grid-cols-[1fr_1.5fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-zinc-600">
                  Find me
                </p>

                <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                  Around the web.
                </h2>

                <p className="mt-5 leading-7 text-zinc-500">
                  The best way to understand my work is to look at
                  the things I've actually built.
                </p>
              </div>

              <div className="divide-y divide-zinc-800 border-y border-zinc-800">
                {contactLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("mailto:")
                          ? undefined
                          : "_blank"
                      }
                      rel={
                        item.href.startsWith("mailto:")
                          ? undefined
                          : "noreferrer"
                      }
                      className="group flex items-center justify-between gap-6 py-6"
                    >
                      <div className="flex items-center gap-4">
                        <Icon
                          size={18}
                          className="text-zinc-600 transition-colors group-hover:text-blue-500"
                        />

                        <div>
                          <p className="text-sm font-medium">
                            {item.label}
                          </p>

                          <p className="mt-1 text-sm text-zinc-600">
                            {item.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="text-zinc-700 transition-colors group-hover:text-white"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 md:p-14">
              <div className="max-w-3xl">
                <p className="text-sm uppercase tracking-[0.25em] text-blue-500">
                  Open to opportunities
                </p>

                <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
                  Looking for the right team, product or problem.
                </h2>

                <p className="mt-6 leading-8 text-zinc-500">
                  My focus is software engineering, particularly
                  backend and full-stack work involving Java, Spring
                  Boot, APIs, databases, automation and modern web
                  technologies.
                </p>

                <a
                  href="mailto:YOUR_EMAIL@example.com"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
                >
                  Get in touch
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}