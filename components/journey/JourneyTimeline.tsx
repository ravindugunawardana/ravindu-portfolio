"use client";

import { motion } from "framer-motion";
import { journey } from "@/data/journey";

export default function JourneyTimeline() {
  return (
    <div className="relative">
      {/* Timeline line */}

      <div className="absolute left-[7px] top-0 h-full w-px bg-zinc-800 md:left-1/2" />

      <div className="space-y-20">
        {journey.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <motion.article
              key={`${item.title}-${item.period}`}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
              }}
              className="relative md:grid md:grid-cols-2 md:gap-16"
            >
              {/* Timeline dot */}

              <div
                className="
                  absolute
                  left-0
                  top-1
                  z-10
                  h-[15px]
                  w-[15px]
                  rounded-full
                  border-4
                  border-black
                  bg-blue-500
                  md:left-1/2
                  md:-translate-x-1/2
                "
              />

              {/* Content */}

              <div
                className={`
                  pl-10
                  md:pl-0
                  ${
                    isEven
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }
                `}
              >
                <p className="text-sm font-medium text-blue-500">
                  {item.period}
                </p>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h2>

                <p className="mt-2 text-sm text-zinc-500">
                  {item.organisation}
                </p>

                <span className="mt-5 inline-block rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-500">
                  {item.category}
                </span>

                <p className="mt-6 leading-8 text-zinc-400">
                  {item.description}
                </p>

                <div
                  className={`
                    mt-6 flex flex-wrap gap-2
                    ${isEven ? "md:justify-end" : ""}
                  `}
                >
                  {item.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-500"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}