export type ProjectCategory =
  | "Enterprise"
  | "Freelance"
  | "Research"
  | "Open Source";

export type Project = {
  slug: string;
  title: string;
  shortTitle?: string;
  category: ProjectCategory;
  type: string;
  location?: string;
  year: string;
  description: string;
  contribution: string;
  technologies: string[];
  featured?: boolean;
  github?: string;
  liveUrl?: string;
  caseStudy?: ProjectCaseStudy;
};

export const projects: Project[] = [
  {
    slug: "cambio-healthcare",
    title: "Cambio Healthcare Software",
    category: "Enterprise",
    type: "Healthcare Technology",
    location: "Sweden",
    year: "2024–2026",
    description:
      "Worked within a healthcare software environment supporting products used by healthcare providers, with responsibilities spanning application configuration, testing, automation, troubleshooting and deployment-related work.",
    contribution:
      "Contributed to application configuration, installer testing, automation and production-oriented engineering workflows while working closely with senior engineers and cross-functional teams.",
    technologies: [
      "Java",
      "Spring Boot",
      "PHP",
      "SQL",
      "PowerShell",
      "Jenkins",
      "Git",
      "CI/CD",
    ],
    featured: true,
    liveUrl: "https://www.cambio.se/",
    caseStudy: {
      overview:
        "Worked within a healthcare software engineering environment supporting products used by healthcare providers. My work included application configuration, installer testing, automation, troubleshooting and deployment-related activities.",

      role: "Software Engineer contributing to application configuration, testing, automation and engineering workflows.",

      challenge:
        "Healthcare software requires careful testing, reliable configuration and repeatable deployment processes. Small configuration or installation issues can have a significant impact on the reliability of software delivered to healthcare environments.",

      approach:
        "I worked closely with the engineering team to understand requirements, investigate issues, test application behaviour and improve repetitive technical workflows through automation.",

      sections: [
        {
          title: "Application configuration",
          content:
            "Contributed to application configuration and environment-specific setup while working with the engineering team to ensure expected application behaviour.",
        },
        {
          title: "Installer testing",
          content:
            "Performed detailed testing of application installers, identifying issues and verifying fixes before delivery.",
        },
        {
          title: "Automation",
          content:
            "Used PowerShell and CI/CD tooling to automate repetitive engineering tasks and support more consistent workflows.",
        },
        {
          title: "Quality and troubleshooting",
          content:
            "Investigated technical issues, reproduced problems and worked with senior engineers to validate solutions.",
        },
      ],

      outcome:
        "The experience gave me hands-on exposure to enterprise healthcare software, production-oriented engineering practices, automated workflows and the level of attention to detail required when software supports healthcare environments.",

      lessons: [
        "Production software requires more discipline than a university project.",
        "Testing is part of engineering, not something added at the end.",
        "Automation is valuable when it removes repetitive and error-prone work.",
        "Clear communication becomes especially important when working on complex systems.",
      ],
    },
  },

  {
    slug: "commercial-cleaning-platform",
    title: "Commercial Cleaning Platform",
    category: "Freelance",
    type: "Web Product",
    location: "Australia",
    year: "2026",
    description:
      "Extended and modernised a commercial cleaning website with an instant quotation workflow, SEO-focused service pages, analytics and production deployment.",
    contribution:
      "Implemented the quotation workflow, customer questionnaire, quote generation flow, inspection scheduling workflow, notifications, SEO pages, GitHub configuration, Vercel deployment and technical fixes.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GitHub",
      "Vercel",
      "Google Analytics",
      "Google Tag Manager",
    ],
    featured: true,
    caseStudy: {
      overview:
        "A commercial cleaning website that evolved beyond a simple marketing site into a customer quotation and enquiry platform.",

      role: "Freelance Software Engineer responsible for feature development, website customisation, deployment, SEO implementation and technical support.",

      challenge:
        "The client needed the website to communicate its commercial cleaning services while also allowing potential customers to provide information needed for quotation and inspection planning.",

      approach:
        "I worked from the existing website and requirements, redesigned relevant content and implemented the quotation workflow while also handling deployment, analytics, SEO and technical troubleshooting.",

      sections: [
        {
          title: "Quotation workflow",
          content:
            "Implemented a customer questionnaire and quotation workflow designed to collect the information required before an inspection.",
        },
        {
          title: "Customer communication",
          content:
            "Implemented notification and reminder-related functionality around the quotation and inspection workflow.",
        },
        {
          title: "SEO structure",
          content:
            "Created and optimised five dedicated service pages with an SEO-focused content structure and metadata.",
        },
        {
          title: "Deployment",
          content:
            "Configured the project with GitHub and deployed the website using Vercel.",
        },
        {
          title: "Analytics",
          content:
            "Configured Google Analytics and Google Tag Manager to support website measurement.",
        },
        {
          title: "Technical support",
          content:
            "Diagnosed and fixed form submission, email redirection and notification issues following migration and deployment.",
        },
      ],

      outcome:
        "Delivered a functioning commercial website with an integrated quotation workflow, SEO-focused service structure, analytics and production deployment.",

      lessons: [
        "A business website can become a workflow product when the underlying customer journey is designed properly.",
        "Deployment and maintenance are part of delivering a software product.",
        "Small technical issues can directly affect a customer's ability to generate business.",
      ],
    },
  },

  {
    slug: "sparkler-cleaning",
    title: "Sparkler Cleaning Services",
    category: "Freelance",
    type: "Commercial Website",
    location: "Australia",
    year: "2026",
    description:
      "Designed and developed a responsive commercial cleaning website with a premium visual identity and direct customer enquiry flow.",
    contribution:
      "Translated the client's requirements into a responsive website with focused service presentation, contact and quotation forms, mobile optimisation and production deployment.",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    featured: true,
    caseStudy: {
      overview:
        "A modern commercial cleaning website developed for an Australian client with a strong focus on clarity, responsive design and customer enquiries.",

      role: "Freelance Software Engineer responsible for website design and development.",

      challenge:
        "The client wanted a professional online presence that presented its services clearly while remaining simple and effective on both desktop and mobile devices.",

      approach:
        "I translated the client's requirements into a focused visual system with concise content, clear service sections and direct enquiry pathways.",

      sections: [
        {
          title: "Visual direction",
          content:
            "Created a premium black, yellow and white visual direction with a clean layout and strong typography.",
        },
        {
          title: "Responsive implementation",
          content:
            "Built the interface to work across desktop and mobile screen sizes.",
        },
        {
          title: "Customer enquiries",
          content:
            "Implemented contact and quotation forms designed to send customer enquiries directly to the client's email.",
        },
        {
          title: "Delivery",
          content: "Prepared the website for production use and deployment.",
        },
      ],

      outcome:
        "Delivered the client's requested commercial website and received a 5-star Upwork review. The client subsequently hired me again for another project.",

      lessons: [
        "Good freelance engineering starts with understanding the client's actual business goal.",
        "Visual simplicity can make a commercial website more effective.",
        "Repeat clients are often created through communication and reliability, not just technical ability.",
      ],
    },
  },

  {
    slug: "shopify-clothing-store",
    title: "Australian Clothing Store",
    category: "Freelance",
    type: "E-Commerce",
    location: "Australia",
    year: "2026",
    description:
      "Set up and customised a premium Shopify storefront for an Australian clothing brand.",
    contribution:
      "Handled store setup, theme customisation, homepage and product presentation, collections, navigation, policies, payments, shipping and basic SEO.",
    technologies: ["Shopify", "E-Commerce", "UX", "SEO", "Payment Integration"],
  },

  {
    slug: "ocellus",
    title: "Ocellus",
    category: "Research",
    type: "AI Navigation & Object Detection",
    year: "University",
    description:
      "A navigation and object-detection application designed to assist visually impaired users.",
    contribution:
      "Worked primarily on backend development and cloud deployment while integrating computer vision capabilities into the application.",
    technologies: ["Python", "YOLOv5", "Flutter", "Node.js", "AWS"],
    github: "https://github.com/ravindugunawardana/ocr_image_to_text_app",
  },

  {
    slug: "lester",
    title: "Lester",
    category: "Research",
    type: "Dynamic Traffic Control",
    year: "University",
    description:
      "A dynamic traffic-light control system using real-time Google Maps traffic information and simulation to improve traffic flow.",
    contribution:
      "Designed the traffic optimisation approach and implemented the system around real-time traffic data, simulation and algorithmic decision-making.",
    technologies: [
      "Python",
      "JavaScript",
      "React",
      "SUMO",
      "Google Maps API",
      "Arduino",
      "AWS",
    ],
  },

  {
    slug: "lost-and-found-system",
    title: "Lost & Found System",
    category: "Open Source",
    type: "Full-Stack Application",
    year: "GitHub",
    description:
      "A full-stack application developed to manage lost and found items.",
    contribution:
      "Built the application across frontend and backend components with a focus on practical CRUD workflows and system structure.",
    technologies: ["Java", "Spring Boot", "React", "SQL"],
    github: "https://github.com/ravindugunawardana/lost-and-found-system",
  },

  {
    slug: "ocr-image-to-text",
    title: "OCR Image to Text",
    category: "Open Source",
    type: "Computer Vision",
    year: "GitHub",
    description:
      "An application exploring optical character recognition and image-to-text processing.",
    contribution:
      "Developed an application for extracting text from image input and processing the resulting content.",
    technologies: ["Python", "OCR", "Computer Vision"],
    github: "https://github.com/ravindugunawardana/ocr_image_to_text_app",
  },

  {
    slug: "course-registration-system",
    title: "Course Registration System",
    category: "Open Source",
    type: "Web Application",
    year: "GitHub",
    description:
      "A course registration application demonstrating structured application development and database-backed workflows.",
    contribution:
      "Developed core application functionality and worked with the repository throughout the project lifecycle.",
    technologies: ["Java", "Web Development", "SQL"],
    github:
      "https://github.com/ravindugunawardana/course-registration-system-crs",
  },
];

export type CaseStudySection = {
  title: string;
  content: string;
  bullets?: string[];
};

export type ProjectCaseStudy = {
  overview: string;
  role: string;
  challenge: string;
  approach: string;
  sections: CaseStudySection[];
  outcome: string;
  lessons?: string[];
};
