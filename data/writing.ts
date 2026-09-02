export type WritingItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  status: "Draft" | "Published";
  date?: string;
  readTime?: string;
};

export const writing: WritingItem[] = [
  {
    slug: "build-portfolio-easily",
    title: "How to build a portfolio website easily",
    excerpt:
      "A beginner-friendly guide to organizing your career details, choosing a build approach, and deploying a Next.js portfolio for free on Vercel.",
    category: "Engineering",
    status: "Published",
    date: "Sep 3, 2026",
    readTime: "7 min",
  },

  {
    slug: "deployment-is-part-of-engineering",
    title: "Why I stopped treating deployment as the final step",
    excerpt:
      "Working on client projects changed the way I think about deployment. A feature isn't really finished when it works locally.",
    category: "Engineering",
    status: "Draft",
    readTime: "5 min",
  },

  {
    slug: "what-healthcare-software-taught-me",
    title: "What healthcare software taught me about testing",
    excerpt:
      "Working around healthcare software made me appreciate why careful testing, configuration and attention to detail matter in production systems.",
    category: "Engineering",
    status: "Draft",
    readTime: "6 min",
  },

  {
    slug: "from-website-to-business-workflow",
    title: "When a website becomes a business workflow",
    excerpt:
      "A commercial website can be much more than pages and forms. One freelance project changed how I think about software and customer journeys.",
    category: "Product",
    status: "Draft",
    readTime: "5 min",
  },

  {
    slug: "lessons-from-first-freelance-client",
    title: "What my first freelance client taught me",
    excerpt:
      "The technical work was only part of the project. Requirements, communication, trust and delivery mattered just as much.",
    category: "Freelancing",
    status: "Draft",
    readTime: "4 min",
  },

  {
    slug: "building-software-and-running-business",
    title: "How running small businesses changed how I think about software",
    excerpt:
      "Building software is different when you've also had to think about customers, costs, operations and whether something actually makes money.",
    category: "Beyond Code",
    status: "Draft",
    readTime: "6 min",
  },
];
