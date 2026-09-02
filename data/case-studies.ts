export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  year: string;
  role: string;
  duration: string;
  client: string;
  featured?: boolean;

  tags: string[];

  overview: string;

  challenge: string[];
  approach: string[];
  solution: string[];

  outcome: string[];

  technologies: string[];

  sections: {
    title: string;
    content: string[];
  }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "lost-and-found-platform",
    title: "Lost & Found Platform",
    subtitle: "A modern platform for reporting and recovering lost items.",
    description:
      "A full-stack Lost & Found application designed to make reporting, discovering, and managing lost items easier through a structured digital platform.",
    category: "Full-Stack Development",
    year: "2026",
    role: "Full-Stack Developer",
    duration: "Academic / Personal Project",
    client: "Personal Project",
    featured: true,

    tags: ["Java", "Spring Boot", "React", "TypeScript", "MySQL", "JWT"],

    overview:
      "The Lost & Found Platform was built as a full-stack application that allows users to report lost and found items, browse listings, and manage their submissions through a secure web interface.",

    challenge: [
      "People often rely on informal communication channels when trying to recover lost belongings.",
      "Lost and found information can become difficult to organize when it is spread across messages, social media posts, and physical notices.",
      "The application needed a clear way to manage users, listings, authentication, and item information.",
    ],

    approach: [
      "Designed the application as a separate frontend and backend architecture.",
      "Created a REST API using Spring Boot and Spring Data JPA.",
      "Built the frontend using React and TypeScript with Vite.",
      "Implemented authentication and authorization using Spring Security and JWT.",
      "Used MySQL for persistent application data.",
    ],

    solution: [
      "Developed a structured platform for creating and browsing lost and found reports.",
      "Implemented user authentication with JWT-based security.",
      "Created REST APIs for application data and user operations.",
      "Built reusable React components for the frontend.",
      "Connected the React frontend with the Spring Boot backend through REST APIs.",
    ],

    outcome: [
      "Created a complete full-stack web application.",
      "Improved the organization of lost and found information.",
      "Established a reusable architecture that can be extended with additional features.",
      "Gained practical experience working across frontend, backend, database, and authentication layers.",
    ],

    technologies: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Spring Security",
      "MySQL",
      "React",
      "TypeScript",
      "Vite",
      "JWT",
    ],

    sections: [
      {
        title: "Architecture",
        content: [
          "The application follows a frontend/backend architecture.",
          "The React and TypeScript frontend communicates with the Spring Boot backend through REST APIs.",
          "Spring Data JPA handles persistence while MySQL is used as the relational database.",
        ],
      },
      {
        title: "Authentication",
        content: [
          "Authentication is implemented using Spring Security and JSON Web Tokens.",
          "The authentication layer provides a foundation for protecting application resources and controlling access to authenticated functionality.",
        ],
      },
      {
        title: "Frontend",
        content: [
          "The frontend was developed using React and TypeScript.",
          "Vite was used as the development and build tool.",
          "The interface was structured around reusable components rather than individual page-specific implementations.",
        ],
      },
      {
        title: "Backend",
        content: [
          "The backend was developed with Spring Boot.",
          "Spring Data JPA was used for database interaction and entity management.",
          "REST endpoints provide communication between the frontend and backend.",
        ],
      },
    ],
  },

  {
    slug: "commercial-cleaning-platform",
    title: "Commercial Cleaning Platform",
    subtitle:
      "A conversion-focused website for a commercial cleaning business.",
    description:
      "A modern commercial cleaning website focused on clear service presentation, lead generation, SEO, and instant quotation functionality.",
    category: "Web Development",
    year: "2026",
    role: "Freelance Developer",
    duration: "Freelance Project",
    client: "Commercial Cleaning Business",
    featured: true,

    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel", "SEO"],

    overview:
      "A commercial cleaning website designed to present services clearly while making it easier for potential customers to request pricing and get in contact.",

    challenge: [
      "The existing website needed to communicate a stronger commercial cleaning focus.",
      "Service information needed to be easier for potential customers to understand.",
      "The website needed a more effective quotation and lead-generation experience.",
      "The new site also needed a stronger foundation for search-engine visibility.",
    ],

    approach: [
      "Reworked the website around commercial cleaning services.",
      "Removed residential-focused content where it did not match the business direction.",
      "Introduced an instant quotation experience.",
      "Created SEO-focused service pages.",
      "Modernized the frontend and prepared the project for production deployment.",
    ],

    solution: [
      "Built a modern responsive website.",
      "Implemented an instant quotation feature.",
      "Created dedicated service and SEO pages.",
      "Structured the website around commercial customers and their needs.",
      "Deployed the final application using Vercel.",
    ],

    outcome: [
      "Delivered a clearer commercial-focused online presence.",
      "Added an instant quotation experience for potential customers.",
      "Improved the site's structure for SEO.",
      "Created a scalable frontend that can be extended with additional services and content.",
    ],

    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Vercel",
      "SEO",
    ],

    sections: [
      {
        title: "Discovery",
        content: [
          "The project started by reviewing the existing website and identifying the main business direction.",
          "The focus was shifted toward commercial cleaning customers and clearer service communication.",
        ],
      },
      {
        title: "Design & Development",
        content: [
          "The frontend was redesigned around a modern, responsive layout.",
          "Reusable components were used to keep the implementation maintainable.",
          "The service structure was designed to make important information accessible with fewer steps.",
        ],
      },
      {
        title: "Quotation Experience",
        content: [
          "An instant quotation experience was introduced to reduce friction for potential customers.",
          "The quotation flow was designed to help users provide the information needed to estimate their requirements.",
        ],
      },
      {
        title: "Deployment",
        content: [
          "The completed website was prepared for production deployment.",
          "The application was deployed through Vercel.",
        ],
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
