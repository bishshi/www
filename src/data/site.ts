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
  source: string;
  sourceLabel: string;
  kind: string;
  stack: string[];
  highlights: string[];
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

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: string;
};

export type SiteCopy = {
  site: {
    name: string;
    title: string;
    description: string;
    location: string;
    email: string;
    contacts: ContactLink[];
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
    openDailyPage: string;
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
    projectsNote: string;
    dailyEyebrow: string;
    dailyTitle: string;
    dailyNote: string;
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
    note: string;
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
      name: "Biss",
      title: "AI使用者",
      description: "随心所欲地构建产品，同时把工作转化成有价值的长期内容。",
      location: "山西 / Remote",
      email: "bishsh2006@outlook.com",
      contacts: [
        {
          label: "邮箱",
          value: "bishsh2006@outlook.com",
          href: "mailto:bishsh2006@outlook.com",
          icon: "fa-solid fa-envelope"
        },
        {
          label: "GitHub",
          value: "@bishshi",
          href: "https://github.com/bishshi",
          icon: "fa-brands fa-github"
        },
        {
          label: "Gitea",
          value: "git.biss.click/biss",
          href: "https://git.biss.click/biss",
          icon: "fa-brands fa-git-alt"
        }
      ],
      intro: "最近在学习新技能",
      longBio:
        "我比较在意策略和执行真正接上的那一段。通常这意味着把产品方向讲清楚，把前端系统搭稳，也把过程中的判断和经验写下来，让团队和未来的自己都更容易接手。",
      principles: [
          "化繁为简，让复杂的工作更容易理解。",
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
      openDailyPage: "查看全部日常",
      exploreProfile: "进入个人主页",
      readRecentPosts: "查看最近文章",
      viewProject: "查看",
      stayConnected: "保持联系",
      pages: "页面",
      contact: "联系方式",
      recentWritingNote: ""
    },
    home: {
      eyebrow: "个人主页",
      aboutEyebrow: "关于我",
      aboutTitle: "关于我",
      focusEyebrow: "重点方向",
      focusTitle: "我现在最持续投入的几类事情",
      projectsEyebrow: "精选项目",
      projectsTitle: "GitHub 和自建 Gitea 上的一些项目",
      projectsNote: "",
      dailyEyebrow: "日常动态",
      dailyTitle: "最近的一些即时记录",
      dailyNote: "",
      blogEyebrow: "博客文章",
      blogTitle: "最近更新"
    },
    about: {
      title: "个人主页",
      lead: "我关注产品、前端系统、性能和长期写作。",
      focusEyebrow: "重点方向",
      focusTitle: "我长期会持续打磨和投入的领域",
      overviewEyebrow: "概览",
      overviewTitle: "重视表达，也重视系统落地",
      principlesEyebrow: "原则",
      principlesTitle: "我会尽量长期保持一致的几件事",
      principlesBody: "我希望用清楚的表达和稳定的系统把事情做好。",
      capabilitiesEyebrow: "能力与工具",
      capabilitiesTitle: "我常用的能力、方法和技术栈",
      snapshotLabel: "快速信息",
      roleLabel: "角色",
      basedInLabel: "所在",
      contactLabel: "联系"
    },
    projectsPage: {
      title: "精选项目",
      lead: "项目主要托管在 GitHub 和自建 Gitea。",
      note: ""
    },
    blog: {
      title: "博客与随笔",
      lead: "记录技术、产品和日常思考。"
    },
    daily: {
      title: "日常动态",
      lead: "一些更轻量、更即时的记录。"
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
        title: "本网站",
        description: "个人主页与内容基站，既承接公开展示，也作为博客、项目和日常记录之间的统一入口。",
        href: "https://github.com/bishshi/www",
        source: "GitHub",
        sourceLabel: "公开仓库",
        kind: "个人站点 / 内容系统",
        stack: ["Astro", "TypeScript", "CSS"],
        highlights: ["双语结构和统一内容数据层", "移动端导航与项目区块可持续扩展", "适合继续接入 RSS、案例页和部署流水线"],
        outcome: "把个人展示、内容分发和后续扩展的基础设施放在同一个项目里。"
      },
      {
        title: "OpenCV学习记录",
        description: "记录我学习OpenCV的过程和心得。",
        href: "https://git.biss.click/biss/opencv-learning",
        source: "Gitea",
        sourceLabel: "自建实例",
        kind: "代码托管 / 基础设施",
        stack: ["Gitea", "Git", "CI/CD"],
        highlights: ["没有什么特色，只是记录学习罢了"],
        outcome: "让项目托管不只依赖单一平台，同时也保留更灵活的自主管理能力。"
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
      email: "bishsh2006@outlook.com",
      contacts: [
        {
          label: "Email",
          value: "bishsh2006@outlook.com",
          href: "mailto:bishsh2006@outlook.com",
          icon: "fa-solid fa-envelope"
        },
        {
          label: "GitHub",
          value: "@bishshi",
          href: "https://github.com/bishshi",
          icon: "fa-brands fa-github"
        },
        {
          label: "Gitea",
          value: "git.biss.click/biss",
          href: "https://git.biss.click/biss",
          icon: "fa-brands fa-git-alt"
        }
      ],
      intro: "I build products, write code, and keep notes along the way.",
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
      openDailyPage: "View all daily notes",
      exploreProfile: "Explore profile",
      readRecentPosts: "Read recent posts",
      viewProject: "View",
      stayConnected: "Stay connected",
      pages: "Pages",
      contact: "Contact",
      recentWritingNote: ""
    },
    home: {
      eyebrow: "Personal homepage",
      aboutEyebrow: "About",
      aboutTitle: "About me",
      focusEyebrow: "Focus",
      focusTitle: "The areas I keep investing in most consistently",
      projectsEyebrow: "Selected projects",
      projectsTitle: "Projects on GitHub and self-hosted Gitea",
      projectsNote: "",
      dailyEyebrow: "Daily notes",
      dailyTitle: "Recent lighter updates",
      dailyNote: "Small thoughts, fragments, and field notes, refreshed through ISR.",
      blogEyebrow: "From the blog",
      blogTitle: "Recent writing"
    },
    about: {
      title: "About",
      lead: "I care about product thinking, frontend systems, performance, and writing.",
      focusEyebrow: "Focus",
      focusTitle: "The areas I keep sharpening and investing in over time",
      overviewEyebrow: "Overview",
      overviewTitle: "Thoughtful communication backed by solid systems",
      principlesEyebrow: "Principles",
      principlesTitle: "A few things I try to stay consistent about",
      principlesBody: "I try to pair clear communication with reliable systems.",
      capabilitiesEyebrow: "Capabilities",
      capabilitiesTitle: "Skills, methods, and tools I keep close",
      snapshotLabel: "Snapshot",
      roleLabel: "Role",
      basedInLabel: "Based in",
      contactLabel: "Contact"
    },
    projectsPage: {
      title: "Projects",
      lead: "Most projects live on GitHub or a self-hosted Gitea instance.",
      note: ""
    },
    blog: {
      title: "Writing and notes",
      lead: "Notes on engineering, product work, and day-to-day thinking."
    },
    daily: {
      title: "Daily notes",
      lead: "Lighter, more immediate updates."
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
        title: "Personal Basecamp",
        description:
          "A personal homepage and publishing basecamp that connects profile, projects, writing, and lighter daily updates through one coherent front door.",
        href: "#",
        source: "GitHub",
        sourceLabel: "Public repo",
        kind: "Personal site / content system",
        stack: ["Astro", "TypeScript", "CSS"],
        highlights: [
          "Shared content model across bilingual pages",
          "Expandable homepage sections for projects, notes, and feeds",
          "A clean base for RSS, case studies, and deployment workflows"
        ],
        outcome: "Brings personal presentation, content distribution, and future expansion into one maintainable project."
      },
      {
        title: "Forge Mirror",
        description:
          "A code-hosting setup and workflow for keeping personal projects across GitHub and a self-hosted Gitea instance without losing control of history or deployment paths.",
        href: "#",
        source: "Gitea",
        sourceLabel: "Self-hosted",
        kind: "Code hosting / infrastructure",
        stack: ["Gitea", "Git", "CI/CD"],
        highlights: [
          "Separates public showcase repos from self-managed infrastructure",
          "Preserves full git history and mirroring flexibility",
          "Leaves room for custom automation and self-deployment"
        ],
        outcome: "Avoids depending on a single platform while keeping repository management flexible."
      },
      {
        title: "Studio Notes",
        description:
          "A Markdown-first writing space for product thinking, engineering notes, and long-term publishing experiments.",
        href: "#",
        source: "GitHub",
        sourceLabel: "Public repo",
        kind: "Writing system / knowledge base",
        stack: ["Markdown", "RSS", "SEO"],
        highlights: [
          "Unifies essays, notes, and reference material in one flow",
          "Fits naturally with feeds and personal-site distribution",
          "Optimized for retrieval and long-term maintenance"
        ],
        outcome: "Turns active work into public writing that stays searchable and useful over time."
      },
      {
        title: "Ops Console",
        description:
          "An internal-facing admin experiment for checking deployment state, content workflow, and recurring operations work.",
        href: "#",
        source: "Gitea",
        sourceLabel: "Self-hosted",
        kind: "Internal tool / workflow",
        stack: ["Next.js", "APIs", "Automation"],
        highlights: [
          "Better suited to continuous iteration on a self-hosted forge",
          "Focused on internal leverage rather than public presentation",
          "Can integrate closely with self-managed services"
        ],
        outcome: "Makes internal operations and content workflows easier to understand and reuse."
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
