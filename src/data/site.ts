export type LocaleCode = "zh-cn" | "en";

export type QuickLink = {
  key: "home" | "about" | "daily" | "projects" | "blog";
  label: string;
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
  coverImage?: string;
};

export type SiteCopy = {
  site: {
    name: string;
    title: string;
    description: string;
    location: string;
    email: string;
    intro: string;
    longBio: string;
    principles: string[];
  };
  navigation: QuickLink[];
  common: {
    homeLabel: string;
    openFullProfile: string;
    openFocusInAbout: string;
    viewAllProjects: string;
    openBlogPage: string;
    exploreProfile: string;
    readRecentPosts: string;
    viewProject: string;
    stayConnected: string;
    pages: string;
    contact: string;
    recentWritingNote: string;
  };
  home: {
    eyebrow: string;
    aboutEyebrow: string;
    aboutTitle: string;
    focusEyebrow: string;
    focusTitle: string;
    projectsEyebrow: string;
    projectsTitle: string;
    blogEyebrow: string;
    blogTitle: string;
  };
  about: {
    title: string;
    lead: string;
    focusEyebrow: string;
    focusTitle: string;
    overviewEyebrow: string;
    overviewTitle: string;
    principlesEyebrow: string;
    principlesTitle: string;
    principlesBody: string;
    capabilitiesEyebrow: string;
    capabilitiesTitle: string;
    snapshotLabel: string;
    roleLabel: string;
    basedInLabel: string;
    contactLabel: string;
  };
  projectsPage: {
    title: string;
    lead: string;
  };
  blog: {
    title: string;
    lead: string;
  };
  daily: {
    title: string;
    lead: string;
  };
  skills: string[];
  focusAreas: FocusArea[];
  projects: Project[];
  samplePosts: PostCard[];
};

export const defaultLocale: LocaleCode = "zh-cn";
export const locales: LocaleCode[] = ["zh-cn", "en"];

const copy: Record<LocaleCode, SiteCopy> = {
  "zh-cn": {
    site: {
      name: "你的名字",
      title: "开发者、构建者、写作者",
      description: "我做讲究结构、性能和表达的产品，也会把思考整理成长期有价值的文字。",
      location: "上海 / Remote",
      email: "hello@example.com",
      intro: "这里像我的个人基站。你可以快速了解我在做什么、重视什么，以及最近写了哪些内容。",
      longBio:
        "我比较在意策略和执行真正接上的那一段。通常这意味着把产品方向讲清楚，把前端系统搭稳，也把过程中的判断和经验写下来，让团队和未来的自己都更容易接手。",
      principles: [
        "用结构把复杂的问题讲清楚。",
        "把性能当作体验的一部分，而不是最后再补。",
        "把写作和文档当成放大判断力的工具。"
      ]
    },
    navigation: [
      { key: "home", label: "首页" },
      { key: "about", label: "个人主页" },
      { key: "daily", label: "日常" },
      { key: "projects", label: "精选项目" },
      { key: "blog", label: "博客" }
    ],
    common: {
      homeLabel: "个人主页",
      openFullProfile: "查看完整介绍",
      openFocusInAbout: "在个人主页中查看重点方向",
      viewAllProjects: "查看全部项目",
      openBlogPage: "打开博客页",
      exploreProfile: "进入个人主页",
      readRecentPosts: "查看最近文章",
      viewProject: "查看",
      stayConnected: "保持联系",
      pages: "页面",
      contact: "联系方式",
      recentWritingNote: "这里已经接好了数据层，后面只要补上 RSS 地址，就能直接切到真实文章。"
    },
    home: {
      eyebrow: "个人主页",
      aboutEyebrow: "关于我",
      aboutTitle: "先快速认识我，再进入更完整的个人介绍",
      focusEyebrow: "重点方向",
      focusTitle: "我现在最持续投入的几类事情",
      projectsEyebrow: "精选项目",
      projectsTitle: "先展示一部分代表性工作，后面可以继续扩展成案例",
      blogEyebrow: "博客文章",
      blogTitle: "首页展示最近内容，完整列表放到独立页面"
    },
    about: {
      title: "个人主页",
      lead: "这一页承接首页的摘要内容，适合更完整地介绍你是谁、你怎么工作、你擅长什么。",
      focusEyebrow: "重点方向",
      focusTitle: "我长期会持续打磨和投入的领域",
      overviewEyebrow: "概览",
      overviewTitle: "重视表达，也重视系统落地",
      principlesEyebrow: "原则",
      principlesTitle: "我会尽量长期保持一致的几件事",
      principlesBody: "一个好的个人站不只是堆信息，而是让别人能更快判断你适合做什么、会怎么做。",
      capabilitiesEyebrow: "能力与工具",
      capabilitiesTitle: "我常用的能力、方法和技术栈",
      snapshotLabel: "快速信息",
      roleLabel: "角色",
      basedInLabel: "所在",
      contactLabel: "联系"
    },
    projectsPage: {
      title: "精选项目",
      lead: "独立项目页能让作品更舒展。现在先用信息完整的卡片承接，之后我们可以把任意项目扩展成案例页。"
    },
    blog: {
      title: "博客与随笔",
      lead: "这里已经是适合 RSS 驱动的文章列表结构。等接上你的博客源后，它就会成为个人主页和博客网站之间的桥梁。"
    },
    daily: {
      title: "日常动态",
      lead: "这里用来放一些更轻量、更即时的记录。相比博客文章，它更像是随手记下来的片段、链接、图片和当下想法。"
    },
    skills: ["前端工程", "TypeScript", "Astro", "系统设计", "开发体验与工具链", "技术写作"],
    focusAreas: [
      {
        title: "有产品感的前端",
        description: "我喜欢那些一眼就能让人理解的界面，同时它们也能承受真实业务的复杂度。",
        bullets: ["信息层级清晰", "响应式下仍然有气质", "交互决策和结果导向一致"]
      },
      {
        title: "性能与可维护性",
        description: "页面快当然重要，但真正能让产品长期健康的是可维护的系统结构。",
        bullets: ["轻量渲染与合理数据流", "清楚的组件边界", "小而稳的抽象而不是过度设计"]
      },
      {
        title: "把写作当作产品杠杆",
        description: "我用写作来对齐团队、记录判断，并把实现细节沉淀为可复用的知识。",
        bullets: ["架构说明与实现判断", "公开技术文章与内部文档", "能持续维护的内容工作流"]
      }
    ],
    projects: [
      {
        title: "Project Atlas",
        description: "一个以内容为核心的平台，重点放在加载速度、结构稳定性和更平静的编辑工作流上。",
        href: "#",
        stack: ["Astro", "TypeScript", "Tailwind"],
        outcome: "让内容发布路径更清晰，也把整体性能基线做得更稳。"
      },
      {
        title: "Signal Board",
        description: "一个内部数据面板，用更清楚的信息层级把复杂数据转成更可判断的业务信号。",
        href: "#",
        stack: ["React", "Node.js", "Charts"],
        outcome: "减少团队理解指标的成本，让重要信息更快被看见。"
      },
      {
        title: "Studio Notes",
        description: "一个写作和研究空间，用来承接产品思考、工程笔记和数字出版实验。",
        href: "#",
        stack: ["Markdown", "RSS", "SEO"],
        outcome: "把进行中的工作逐步沉淀成长期有价值的内容。"
      },
      {
        title: "Northwind Console",
        description: "一个结构化的后台体验，用来审阅内容质量、流程状态和上线准备度。",
        href: "#",
        stack: ["Next.js", "Design Systems", "APIs"],
        outcome: "让运营和审核流程更清楚，也减少跨团队交接中的错误。"
      }
    ],
    samplePosts: [
      {
        title: "怎么让页面“感觉上”比实际更快",
        summary: "从结构、反馈和渐进呈现的角度，拆解感知性能为什么会直接影响体验。",
        href: "#",
        publishedAt: "2026-04-12",
        tag: "性能"
      },
      {
        title: "重做个人技术栈之后，我保留了什么",
        summary: "为什么我更偏向简单架构、哪些灵活性值得保留、哪些复杂度其实没必要。",
        href: "#",
        publishedAt: "2026-03-26",
        tag: "架构"
      },
      {
        title: "怎样让技术写作对未来的自己更有用",
        summary: "一个轻量的记录方式，帮助我把日常实现细节变成长期可查阅的知识。",
        href: "#",
        publishedAt: "2026-03-10",
        tag: "写作"
      },
      {
        title: "个人主页上到底该放什么",
        summary: "用一个更实用的标准去判断什么该立刻展示，什么该通过链接展开，什么应该删掉。",
        href: "#",
        publishedAt: "2026-02-19",
        tag: "个人网站"
      },
      {
        title: "可预测的界面系统为什么很有价值",
        summary: "一致性不是让所有东西都长一样，而是让人更愿意相信下一步会发生什么。",
        href: "#",
        publishedAt: "2026-01-29",
        tag: "设计系统"
      }
    ]
  },
  en: {
    site: {
      name: "Your Name",
      title: "Builder, developer, and writer",
      description:
        "I build products shaped by structure, performance, and thoughtful communication, then turn the work into durable writing.",
      location: "Shanghai / Remote",
      email: "hello@example.com",
      intro:
        "This site acts like a personal basecamp: a quick way to understand what I make, what I care about, and what I have been writing lately.",
      longBio:
        "I care most about the stretch where strategy truly meets execution. In practice that means clarifying product direction, building resilient frontend systems, and documenting the reasoning so both the team and future me can move faster with more confidence.",
      principles: [
        "Use structure to make complex work understandable.",
        "Treat performance as part of the experience, not a last-minute fix.",
        "Use writing and documentation to scale judgment."
      ]
    },
    navigation: [
      { key: "home", label: "Home" },
      { key: "about", label: "About" },
      { key: "daily", label: "Daily" },
      { key: "projects", label: "Projects" },
      { key: "blog", label: "Blog" }
    ],
    common: {
      homeLabel: "Personal homepage",
      openFullProfile: "Open full profile",
      openFocusInAbout: "See focus areas in About",
      viewAllProjects: "View all projects",
      openBlogPage: "Open blog page",
      exploreProfile: "Explore profile",
      readRecentPosts: "Read recent posts",
      viewProject: "View",
      stayConnected: "Stay connected",
      pages: "Pages",
      contact: "Contact",
      recentWritingNote:
        "This area is already wired to a data layer, so we can switch to your real RSS feed later without changing the page structure."
    },
    home: {
      eyebrow: "Personal homepage",
      aboutEyebrow: "About",
      aboutTitle: "A quick read on who I am before the full profile page",
      focusEyebrow: "Focus",
      focusTitle: "The areas I keep investing in most consistently",
      projectsEyebrow: "Selected projects",
      projectsTitle: "Featured work now, with room to expand into deeper case studies later",
      blogEyebrow: "From the blog",
      blogTitle: "Recent writing on the homepage, full archive on its own page"
    },
    about: {
      title: "About",
      lead: "This page expands the summary from the homepage and gives more room to explain who you are, how you work, and what you are good at.",
      focusEyebrow: "Focus",
      focusTitle: "The areas I keep sharpening and investing in over time",
      overviewEyebrow: "Overview",
      overviewTitle: "Thoughtful communication backed by solid systems",
      principlesEyebrow: "Principles",
      principlesTitle: "A few things I try to stay consistent about",
      principlesBody:
        "A strong personal site does more than list facts. It helps people understand what kind of work you are suited for and how you tend to approach it.",
      capabilitiesEyebrow: "Capabilities",
      capabilitiesTitle: "Skills, methods, and tools I keep close",
      snapshotLabel: "Snapshot",
      roleLabel: "Role",
      basedInLabel: "Based in",
      contactLabel: "Contact"
    },
    projectsPage: {
      title: "Projects",
      lead: "A dedicated project page gives the work room to breathe. For now it uses fuller summary cards, and later any project can grow into a case study."
    },
    blog: {
      title: "Writing and notes",
      lead: "This page is already structured for RSS-driven article cards. Once your feed is connected, it becomes the bridge between your personal homepage and your main writing site."
    },
    daily: {
      title: "Daily notes",
      lead: "This page holds lighter and more immediate updates. Compared with blog posts, it works better for quick thoughts, links, images, and small fragments from daily life."
    },
    skills: [
      "Frontend Engineering",
      "TypeScript",
      "Astro",
      "System Design",
      "Developer Experience",
      "Technical Writing"
    ],
    focusAreas: [
      {
        title: "Product-minded frontend",
        description: "I like interfaces that explain themselves quickly while still holding up under real product complexity.",
        bullets: [
          "Clear information hierarchy",
          "Responsive layouts that keep their personality",
          "Interaction decisions grounded in outcomes"
        ]
      },
      {
        title: "Performance and maintainability",
        description: "Fast pages matter, but the long-term health of a product depends on maintainable systems.",
        bullets: [
          "Lean rendering and sensible data flow",
          "Clear component boundaries",
          "Small abstractions instead of framework theater"
        ]
      },
      {
        title: "Writing as product leverage",
        description: "I use writing to align teams, preserve reasoning, and turn implementation details into reusable knowledge.",
        bullets: [
          "Architecture notes and implementation rationale",
          "Public technical essays and internal docs",
          "Editorial systems that stay maintainable"
        ]
      }
    ],
    projects: [
      {
        title: "Project Atlas",
        description:
          "A content-driven platform focused on page speed, resilient architecture, and a calmer editorial workflow.",
        href: "#",
        stack: ["Astro", "TypeScript", "Tailwind"],
        outcome: "Improved publishing flow while establishing a stronger performance baseline."
      },
      {
        title: "Signal Board",
        description:
          "An internal dashboard that turns noisy metrics into clearer business signals through stronger hierarchy.",
        href: "#",
        stack: ["React", "Node.js", "Charts"],
        outcome: "Reduced the effort needed to interpret important operational metrics."
      },
      {
        title: "Studio Notes",
        description:
          "A writing and research space for product thinking, engineering notes, and digital publishing experiments.",
        href: "#",
        stack: ["Markdown", "RSS", "SEO"],
        outcome: "Created a lightweight way to turn active work into durable public writing."
      },
      {
        title: "Northwind Console",
        description:
          "A structured admin experience for reviewing content quality, workflow status, and release readiness.",
        href: "#",
        stack: ["Next.js", "Design Systems", "APIs"],
        outcome: "Made operator workflows clearer and reduced mistakes during cross-team handoffs."
      }
    ],
    samplePosts: [
      {
        title: "Designing pages that feel faster than they are",
        summary:
          "A practical look at how structure, feedback, and progressive disclosure shape perceived performance.",
        href: "#",
        publishedAt: "2026-04-12",
        tag: "Performance"
      },
      {
        title: "What I kept after rebuilding my personal stack",
        summary:
          "Why I leaned toward a simpler architecture, what flexibility still mattered, and what complexity was not worth it.",
        href: "#",
        publishedAt: "2026-03-26",
        tag: "Architecture"
      },
      {
        title: "Making technical writing more useful for future me",
        summary:
          "A lightweight note-taking approach that turns daily implementation details into knowledge worth keeping.",
        href: "#",
        publishedAt: "2026-03-10",
        tag: "Writing"
      },
      {
        title: "What actually belongs on a personal homepage",
        summary:
          "A practical way to decide what should be immediate, what should be linked, and what should be removed entirely.",
        href: "#",
        publishedAt: "2026-02-19",
        tag: "Personal Site"
      },
      {
        title: "The quiet value of predictable interface systems",
        summary:
          "Consistency is not about uniformity. It is about helping people trust what comes next.",
        href: "#",
        publishedAt: "2026-01-29",
        tag: "Design Systems"
      }
    ]
  }
};

export function getSiteCopy(locale: LocaleCode): SiteCopy {
  return copy[locale];
}
