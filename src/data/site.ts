export type LocaleCode = "zh-cn" | "en";

export type QuickLink = {
  key: "home" | "about" | "daily" | "projects" | "blog" | "explore" | "now" | "uses";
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
    serviceStatus: string;
    serviceStatusAria: string;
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
    emptyText: string;
  };
  daily: {
    title: string;
    lead: string;
    emptyText: string;
  };
  skills: string[];
  focusAreas: FocusArea[];
  projects: Project[];
};

export const defaultLocale: LocaleCode = "zh-cn";
export const locales: LocaleCode[] = ["zh-cn", "en"];

const copy: Record<LocaleCode, SiteCopy> = {
  "zh-cn": {
    site: {
      name: "Biss",
      title: "AI 使用者与构建者",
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
      { key: "blog", label: "博客" },
      { key: "explore", label: "探索" },
      { key: "now", label: "现在" },
      { key: "uses", label: "工具" }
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
      serviceStatus: "服务状态",
      serviceStatusAria: "在新标签页查看服务状态",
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
      lead: "记录技术、产品和日常思考。",
      emptyText: "博客内容暂时无法加载，请稍后再试或直接访问 blog.biss.click。"
    },
    daily: {
      title: "日常动态",
      lead: "一些更轻量、更即时的记录。",
      emptyText: "日常动态暂时无法加载，请稍后再试。"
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
        highlights: ["双语结构和统一内容数据层", "博客 RSS 与日常动态实时聚合", "基于 Vercel ISR 保持内容新鲜度"],
        outcome: "把个人展示、内容分发和后续扩展的基础设施放在同一个项目里。"
      },
      {
        title: "OpenCV学习记录",
        description: "记录我学习OpenCV的过程和心得。",
        href: "https://git.biss.click/biss/opencv-learning",
        source: "Gitea",
        sourceLabel: "自建实例",
        kind: "学习记录 / 计算机视觉",
        stack: ["OpenCV", "Python", "计算机视觉"],
        highlights: ["记录 OpenCV 实践练习", "将实验代码与学习笔记放在一起"],
        outcome: "沉淀计算机视觉学习过程，方便以后检索与复用。"
      }
    ],
  },
  en: {
    site: {
      name: "Biss",
      title: "AI User & Builder",
      description:
        "I explore AI, build useful products, and turn what I learn into durable notes and writing.",
      location: "Shanxi / Remote",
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
      intro: "I am currently learning new skills and building things with AI.",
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
      { key: "blog", label: "Blog" },
      { key: "explore", label: "Explore" },
      { key: "now", label: "Now" },
      { key: "uses", label: "Uses" }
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
      serviceStatus: "Service status",
      serviceStatusAria: "View service status in a new tab",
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
      dailyNote: "Small thoughts, fragments, and notes from everyday life.",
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
      lead: "Notes on engineering, product work, and day-to-day thinking.",
      emptyText: "The blog feed is temporarily unavailable. Please try again later or visit blog.biss.click."
    },
    daily: {
      title: "Daily notes",
      lead: "Lighter, more immediate updates.",
      emptyText: "Daily notes are temporarily unavailable. Please try again later."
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
        title: "This Website",
        description:
          "A personal homepage and publishing basecamp that connects profile, projects, writing, and lighter daily updates through one coherent front door.",
        href: "https://github.com/bishshi/www",
        source: "GitHub",
        sourceLabel: "Public repo",
        kind: "Personal site / content system",
        stack: ["Astro", "TypeScript", "CSS"],
        highlights: [
          "Shared content model across bilingual pages",
          "Live aggregation of blog RSS and daily notes",
          "Fresh content delivery through Vercel ISR"
        ],
        outcome: "Brings personal presentation, content distribution, and future expansion into one maintainable project."
      },
      {
        title: "OpenCV Learning Notes",
        description:
          "Notes, examples, and experiments from my ongoing OpenCV learning journey.",
        href: "https://git.biss.click/biss/opencv-learning",
        source: "Gitea",
        sourceLabel: "Self-hosted",
        kind: "Learning notes / Computer vision",
        stack: ["OpenCV", "Python", "Computer Vision"],
        highlights: [
          "Documents practical OpenCV exercises",
          "Keeps experiments and learning notes together"
        ],
        outcome: "Builds a reusable record of progress while learning computer vision."
      }
    ],
  }
};

export function getSiteCopy(locale: LocaleCode): SiteCopy {
  return copy[locale];
}
