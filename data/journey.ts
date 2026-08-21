export type JourneyItem = {
  period: string;
  title: string;
  organisation: string;
  category: string;
  description: string;
  highlights: string[];
};

export const journey: JourneyItem[] = [
  {
    period: "2019–2023",
    title: "Software Engineering Education",
    organisation: "Informatics Institute of Technology",
    category: "Foundation",
    description:
      "Completed a BEng Honours in Software Engineering, Upper Second Class Honours, affiliated with the University of Westminster, London.",
    highlights: [
      "Software engineering fundamentals",
      "Backend and web development",
      "Database systems",
      "Software projects and research",
      "Final-year engineering project",
    ],
  },

  {
    period: "University",
    title: "Ocellus",
    organisation: "AI & Computer Vision Project",
    category: "Research",
    description:
      "Worked on a navigation and object-detection application designed to assist visually impaired users.",
    highlights: [
      "YOLOv5",
      "Python",
      "Flutter",
      "Node.js",
      "AWS",
      "Backend development",
    ],
  },

  {
    period: "University",
    title: "Lester",
    organisation: "Dynamic Traffic Light Control",
    category: "Research",
    description:
      "Developed a traffic optimisation system using real-time Google Maps traffic data and traffic simulation.",
    highlights: [
      "Python",
      "Google Maps data",
      "SUMO",
      "React",
      "JavaScript",
      "Arduino",
      "AWS",
    ],
  },

  {
    period: "Professional",
    title: "Cambio Software Engineering",
    organisation: "Software Engineering",
    category: "Enterprise",
    description:
      "Worked within an enterprise healthcare software environment, contributing to application configuration, installer testing, automation, troubleshooting and engineering workflows.",
    highlights: [
      "Java",
      "PHP",
      "SQL",
      "PowerShell",
      "Jenkins",
      "CI/CD",
      "Test automation",
      "Healthcare software",
    ],
  },

  {
    period: "Professional",
    title: "Spherehead Technologies",
    organisation: "Software Project",
    category: "Startup",
    description:
      "Worked with Spherehead Technologies during a short probation period, contributing to the development of the company's official website and taking a leadership role in the project.",
    highlights: [
      "Project ownership",
      "Web development",
      "Client/company requirements",
      "Delivery",
    ],
  },

  {
    period: "2026",
    title: "Freelance Engineering",
    organisation: "Upwork",
    category: "Independent",
    description:
      "Started delivering software and digital projects for international clients, including Australian businesses.",
    highlights: [
      "Next.js",
      "React",
      "TypeScript",
      "Shopify",
      "SEO",
      "Vercel",
      "Website development",
      "Technical support",
    ],
  },

  {
    period: "2026",
    title: "Building Products for Clients",
    organisation: "Australia",
    category: "Freelance",
    description:
      "Delivered commercial websites, quotation workflows, SEO implementations, deployment and technical support for Australian clients.",
    highlights: [
      "Commercial cleaning platform",
      "Sparkler Cleaning Services",
      "Customer quotation workflow",
      "GitHub",
      "Vercel deployment",
      "Google Analytics",
      "Google Tag Manager",
    ],
  },

  {
    period: "2026",
    title: "Entrepreneurship",
    organisation: "Independent Ventures",
    category: "Beyond Code",
    description:
      "Alongside engineering, explored and operated small businesses and online ventures, developing practical experience in customers, operations, marketing and commercial decision-making.",
    highlights: [
      "Goods Online Store",
      "Nuke Town Game Zone",
      "Small-business operations",
      "Customer experience",
      "Online commerce",
    ],
  },
];