"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-32 md:py-40">
      <Container>
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* LEFT */}

          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 text-sm uppercase tracking-[0.35em] text-blue-500"
            >
              Available for Opportunities
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-bold leading-tight md:text-7xl"
            >
              Building software
              <br />
              that businesses
              <br />
              actually use.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-8 max-w-xl text-lg leading-8 text-zinc-400"
            >
              I build reliable software from backend systems to production
              deployment. My experience spans enterprise healthcare, automation,
              startups and client projects across Sweden, Australia and Sri
              Lanka.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="/work"
                className="rounded-full bg-white px-8 py-4 font-medium text-black transition hover:scale-[1.03]"
              >
                View My Work
              </Link>

              <Link
                href="/Ravindu_Gunawardana_CV.pdf"
                className="rounded-full border border-zinc-700 px-8 py-4 font-medium transition hover:border-white"
              >
                Download CV
              </Link>
            </motion.div>
          </div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-3xl border border-zinc-800 bg-zinc-950 p-10"
          >
            <p className="mb-8 text-sm uppercase tracking-widest text-zinc-500">
              Engineering Stack
            </p>

            <div className="space-y-6">
              <StackItem text="Java" />

              <StackItem text="Spring Boot" />

              <StackItem text="REST APIs" />

              <StackItem text="PowerShell Automation" />

              <StackItem text="CI/CD" />

              <StackItem text="Cloud Deployment" />

              <StackItem text="Production Systems" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function StackItem({ text }: { text: string }) {
  return (
    <motion.div
      whileHover={{ x: 8 }}
      className="flex items-center justify-between border-b border-zinc-800 pb-5"
    >
      <span className="text-lg">{text}</span>

      <span className="text-zinc-600">→</span>
    </motion.div>
  );
}
