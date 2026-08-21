export type LabItem = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  href?: string;
};

export const labItems: LabItem[] = [
  {
    number: "01",
    title: "Ocellus",
    category: "AI / Computer Vision",
    description:
      "Explored computer vision and mobile development through a navigation and object-detection application designed for visually impaired users.",
    technologies: [
      "YOLOv5",
      "Python",
      "Flutter",
      "Node.js",
      "AWS",
    ],
    href: "https://github.com/ravindugunawardana/ocr_image_to_text_app",
  },

  {
    number: "02",
    title: "OCR Image to Text",
    category: "Computer Vision",
    description:
      "An experiment around extracting and processing text from image input.",
    technologies: [
      "Python",
      "OCR",
      "Image Processing",
    ],
    href: "https://github.com/ravindugunawardana/ocr_image_to_text_app",
  },

  {
    number: "03",
    title: "Lester",
    category: "Algorithms / Simulation",
    description:
      "Explored dynamic traffic-light control using real-time traffic information and traffic simulation.",
    technologies: [
      "Python",
      "React",
      "JavaScript",
      "SUMO",
      "Google Maps",
      "Arduino",
    ],
  },

  {
    number: "04",
    title: "Lost & Found System",
    category: "Full-Stack",
    description:
      "A practical full-stack application exploring application workflows, data management and frontend/backend integration.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "SQL",
    ],
    href: "https://github.com/ravindugunawardana/lost-and-found-system",
  },

  {
    number: "05",
    title: "Course Registration System",
    category: "Application Development",
    description:
      "A university project exploring structured application development and database-backed workflows.",
    technologies: [
      "Java",
      "SQL",
      "Web Development",
    ],
    href: "https://github.com/ravindugunawardana/course-registration-system-crs",
  },
];