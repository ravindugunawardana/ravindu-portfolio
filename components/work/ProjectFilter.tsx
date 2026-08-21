"use client";

import { motion } from "framer-motion";

export type FilterValue =
  | "All"
  | "Enterprise"
  | "Freelance"
  | "Research"
  | "Open Source";

type Props = {
  active: FilterValue;
  onChange: (value: FilterValue) => void;
};

const filters: FilterValue[] = [
  "All",
  "Enterprise",
  "Freelance",
  "Research",
  "Open Source",
];

export default function ProjectFilter({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = active === filter;

        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            className="relative rounded-full px-4 py-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            {isActive && (
              <motion.span
                layoutId="active-project-filter"
                className="absolute inset-0 -z-10 rounded-full bg-zinc-800"
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              />
            )}

            {filter}
          </button>
        );
      })}
    </div>
  );
}