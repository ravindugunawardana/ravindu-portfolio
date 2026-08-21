export type Venture = {
  number: string;
  title: string;
  type: string;
  period: string;
  description: string;
  lessons: string[];
  link?: string;
};

export const ventures: Venture[] = [
  {
    number: "01",
    title: "Goods Online Store",
    type: "E-Commerce",
    period: "Independent Venture",
    description:
      "Built and operated an online retail venture, gaining practical experience beyond the technical side of building a digital presence.",
    lessons: [
      "Customer experience matters as much as the technology.",
      "A product needs a clear reason for customers to choose it.",
      "Operations continue after the website is finished.",
    ],
    link: "https://www.instagram.com/goods_sl/",
  },

  {
    number: "02",
    title: "Nuke Town Game Zone",
    type: "Physical Business",
    period: "Approximately 1 year",
    description:
      "Started and operated a small gaming business with PCs and PlayStation consoles. The venture was eventually stopped after the economics did not make sense.",
    lessons: [
      "Revenue alone does not mean a business is profitable.",
      "Fixed costs can quickly change the economics of a small operation.",
      "Knowing when to stop is also part of entrepreneurship.",
      "Real customers teach things that planning alone cannot.",
    ],
    link: "https://share.google/cxYszTzsB49zzrsCX",
  },

  {
    number: "03",
    title: "Freelance Product Work",
    type: "Software & Digital Products",
    period: "2026",
    description:
      "Started working directly with international clients through freelance projects, delivering websites, e-commerce setup, quotation workflows, SEO and deployment.",
    lessons: [
      "Requirements need to be understood before implementation.",
      "Communication is part of the deliverable.",
      "A technically good solution still needs to solve the client's business problem.",
      "Long-term trust is more valuable than completing one transaction.",
    ],
  },
];