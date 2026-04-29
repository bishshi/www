export type QuickLink = {
  label: string;
  href: string;
};

export type FocusArea = {
  title: string;
  description: string;
  bullets: string[];
};

export type Project = {
  title: string;
  description: string;
  href: string;
  stack: string[];
  outcome: string;
};

export type PostCard = {
  title: string;
  summary: string;
  href: string;
  publishedAt: string;
  tag: string;
};

export const navigation: QuickLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Focus", href: "/focus" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" }
];

export const site = {
  name: "Your Name",
  title: "Builder, developer, and writer",
  description:
    "I build thoughtful web products, write about what I learn, and turn ideas into reliable systems.",
  location: "Shanghai / Remote",
  email: "hello@example.com",
  intro:
    "This homepage is a personal basecamp: a quick way to understand what I make, what I care about, and what I have been writing lately.",
  longBio:
    "I care about the part where strategy meets execution. That usually means shaping clear product direction, building resilient frontend systems, and writing enough along the way that the work stays understandable for the next version of me and for the team around me.",
  principles: [
    "Use structure to make complex things feel calm.",
    "Treat performance as part of the experience, not an afterthought.",
    "Write and document as a way to scale judgment."
  ]
};

export const skills = [
  "Frontend Engineering",
  "TypeScript",
  "Astro",
  "System Design",
  "DX and Tooling",
  "Technical Writing"
];

export const focusAreas: FocusArea[] = [
  {
    title: "Product-minded frontend",
    description:
      "I like interfaces that explain themselves quickly and still hold up under real product complexity.",
    bullets: [
      "Information hierarchy that guides attention",
      "Responsive layouts that keep their personality",
      "Interaction decisions grounded in user outcomes"
    ]
  },
  {
    title: "Performance and maintainability",
    description:
      "Fast pages are useful, but maintainable systems are what keep a product healthy after launch.",
    bullets: [
      "Lean rendering and sensible data flow",
      "Clear component boundaries and reusable patterns",
      "Small abstractions instead of framework theater"
    ]
  },
  {
    title: "Writing as product leverage",
    description:
      "I use writing to align teams, preserve reasoning, and turn implementation details into durable knowledge.",
    bullets: [
      "Architecture notes and implementation rationale",
      "Public technical essays and internal docs",
      "Editorial systems for keeping content alive"
    ]
  }
];

export const projects: Project[] = [
  {
    title: "Project Atlas",
    description:
      "A content-driven platform focused on fast page loads, resilient architecture, and calm editorial workflows.",
    href: "#",
    stack: ["Astro", "TypeScript", "Tailwind"],
    outcome: "Improved publishing velocity with a cleaner authoring path and stronger performance baseline."
  },
  {
    title: "Signal Board",
    description:
      "An internal dashboard that translates noisy data into clear decisions through a strong information hierarchy.",
    href: "#",
    stack: ["React", "Node.js", "Charts"],
    outcome: "Reduced time-to-insight by simplifying how teams interpret operational metrics."
  },
  {
    title: "Studio Notes",
    description:
      "A writing and research space for product thinking, engineering notes, and experiments in digital publishing.",
    href: "#",
    stack: ["Markdown", "RSS", "SEO"],
    outcome: "Created a lightweight workflow for turning active work into durable writing."
  },
  {
    title: "Northwind Console",
    description:
      "A structured admin experience for reviewing content quality, workflow states, and release readiness.",
    href: "#",
    stack: ["Next.js", "Design Systems", "APIs"],
    outcome: "Gave operators a clearer review path and fewer handoff mistakes during launches."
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
  },
  {
    title: "How I choose what belongs on a homepage",
    summary:
      "A framework for deciding what should be immediate, what should be linked away, and what should stay out entirely.",
    href: "#",
    publishedAt: "2026-02-19",
    tag: "Personal Site"
  },
  {
    title: "The quiet value of predictable UI systems",
    summary:
      "Why consistency is not about making everything look the same, but helping people trust what comes next.",
    href: "#",
    publishedAt: "2026-01-29",
    tag: "Design Systems"
  }
];
