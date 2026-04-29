export type Project = {
  title: string;
  description: string;
  href: string;
  stack: string[];
};

export type PostCard = {
  title: string;
  summary: string;
  href: string;
  publishedAt: string;
  tag: string;
};

export const site = {
  name: "Your Name",
  title: "Builder, developer, and writer",
  description:
    "I build thoughtful web products, write about what I learn, and turn ideas into reliable systems.",
  location: "Shanghai / Remote",
  email: "hello@example.com",
  intro:
    "This homepage is a personal basecamp: a quick way to understand what I make, what I care about, and what I have been writing lately."
};

export const skills = [
  "Frontend Engineering",
  "TypeScript",
  "Astro",
  "System Design",
  "DX and Tooling"
];

export const projects: Project[] = [
  {
    title: "Project Atlas",
    description:
      "A content-driven platform focused on fast page loads, resilient architecture, and calm editorial workflows.",
    href: "#",
    stack: ["Astro", "TypeScript", "Tailwind"]
  },
  {
    title: "Signal Board",
    description:
      "An internal dashboard that translates noisy data into clear decisions through a strong information hierarchy.",
    href: "#",
    stack: ["React", "Node.js", "Charts"]
  },
  {
    title: "Studio Notes",
    description:
      "A writing and research space for product thinking, engineering notes, and experiments in digital publishing.",
    href: "#",
    stack: ["Markdown", "RSS", "SEO"]
  }
];

export const samplePosts: PostCard[] = [
  {
    title: "Designing pages that feel faster than they are",
    summary:
      "A practical breakdown of structure, feedback, and progressive disclosure for perceived performance.",
    href: "#",
    publishedAt: "2026-04-12",
    tag: "Performance"
  },
  {
    title: "What I learned from rebuilding my personal stack",
    summary:
      "Why I moved toward a simpler architecture, where I kept flexibility, and what tradeoffs were worth it.",
    href: "#",
    publishedAt: "2026-03-26",
    tag: "Architecture"
  },
  {
    title: "Making technical writing more useful for future me",
    summary:
      "A lightweight system for turning daily implementation details into durable notes and public articles.",
    href: "#",
    publishedAt: "2026-03-10",
    tag: "Writing"
  }
];
