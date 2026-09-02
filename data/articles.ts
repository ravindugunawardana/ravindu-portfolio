export type ArticleBlock =
  | {
      type: "paragraph";
      content: string;
    }
  | {
      type: "heading";
      content: string;
    }
  | {
      type: "subheading";
      content: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "ordered-list";
      items: string[];
    }
  | {
      type: "code";
      language: string;
      content: string;
    };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  blocks: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "build-portfolio-easily",
    title: "How to build a portfolio website easily",
    excerpt:
      "A beginner-friendly guide to organizing your career details, choosing a build approach, and deploying a Next.js portfolio for free on Vercel.",
    category: "Engineering",
    date: "Sep 3, 2026",
    readTime: "7 min",
    blocks: [
      {
        type: "heading",
        content: "Step 1: Gather and organize your career details",
      },
      {
        type: "paragraph",
        content:
          "Before writing code, aggregate your career materials such as CVs, project notes, and work history. Then organize your details into distinct website sections.",
      },
      {
        type: "list",
        items: [
          "Identity and headline: Your preferred professional title, such as Full-Stack Developer, Software Engineer, or Frontend Specialist, with a concise 1-2 sentence pitch explaining what you build and the value you bring.",
          "Work experience: Past roles in chronological order, including key responsibilities and achievements such as performance improvements or features delivered.",
          "Featured projects: Highlights of 3-5 core projects with the problem solved, tech stack used, live demo link, and GitHub repository.",
          "Technical skills: Grouped categories such as Languages: TypeScript and JavaScript; Frameworks: Next.js and React; Styling: Tailwind CSS and Framer Motion.",
          "About and contact: A brief background on your passion for building software, along with social links such as GitHub, LinkedIn, and email.",
        ],
      },
      {
        type: "heading",
        content: "Step 2: Choose your building approach",
      },
      {
        type: "subheading",
        content: "Path A: Code manually",
      },
      {
        type: "list",
        items: [
          "Why: This deepens your understanding of the Next.js App Router, React state, TypeScript types, and Tailwind utility classes.",
          "Best for: Learning fundamental web engineering principles and preparing for interviews.",
        ],
      },
      {
        type: "subheading",
        content: "Path B: Leverage AI tools",
      },
      {
        type: "list",
        items: [
          "Why: AI tools can generate layouts and boilerplate components, such as Framer Motion cards or Tailwind grids, quickly using tools like v0.dev, Claude, or ChatGPT.",
          "Best for: Speeding up layout development so you can focus on refining content, styling, and logic.",
        ],
      },
      {
        type: "heading",
        content: "Step 3: Deploy free to Vercel",
      },
      {
        type: "paragraph",
        content:
          "Vercel provides free, high-performance hosting optimized specifically for Next.js applications. You can deploy using either the graphical interface or the command line.",
      },
      {
        type: "subheading",
        content: "Option 1: Deploy via GUI with GitHub integration",
      },
      {
        type: "ordered-list",
        items: [
          "Push your code to GitHub.",
          "Log into Vercel at vercel.com and sign in using your GitHub account.",
          "Click Add New > Project on your dashboard.",
          "Find your portfolio repository from the list and click Import.",
          "Keep the default Next.js build settings and click Deploy.",
          "After that, every future git push origin main automatically triggers a live re-deployment.",
        ],
      },
      {
        type: "code",
        language: "bash",
        content:
          'git add .\ngit commit -m "Build portfolio layout"\ngit branch -M main\ngit remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git\ngit push -u origin main',
      },
      {
        type: "subheading",
        content: "Option 2: Deploy via terminal with Vercel CLI",
      },
      {
        type: "ordered-list",
        items: [
          "Install the Vercel CLI globally.",
          "Log in to your Vercel account.",
          "Run the preview deployment command from your project root directory and follow the terminal prompts.",
          "Deploy directly to production when you are ready.",
        ],
      },
      {
        type: "code",
        language: "bash",
        content: "npm install -g vercel\nvercel login\nvercel\nvercel --prod",
      },
      {
        type: "paragraph",
        content:
          "The best path depends on your goal. If you want to learn deeply, build the components manually. If you want to move faster, start with AI-generated layouts and spend your time improving the content, styling, and user experience.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
