/* ============================================================
   PORTFOLIO CONTENT — edit everything here.
   Anything still marked TODO needs your real value.
   ============================================================ */
//Author : Shyam Soniyar

export const site = {
  // TODO: your deployed domain — used by sitemap, robots and OG tags.
  url: "https://shyam-soniyar.vercel.app/",
};

export const profile = {
  name: "Shyam Soniyar",
  role: "Software Developer Engineer",
  tagline:
    "I build production web platforms end to end — React and Next.js on the front, Node and MongoDB behind them.",
  location: "Ahmedabad, India", // TODO: confirm your city
  email: "shyamsoniyar@gmail.com", // TODO: confirm the address you want public
  resumeUrl: "/resume.pdf", // TODO: replace public/resume.pdf with your real CV
  socials: [
    { label: "GitHub", url: "https://github.com/ShyamSoniyar", handle: "@shyam" }, // TODO
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shyam-soniyar-91bb54221", handle: "in/shyam" }, // TODO
  ],
  stats: [
    { value: "2025", label: "Building since" },
    { value: "6", label: "Projects shipped" },
    { value: "2", label: "Production platforms" },
  ],
};

export const about = {
  heading: "About",
  body: [
    "I'm a Software Developer Engineer at Saeculum Solutions, where I work on large multi-tenant SaaS platforms built with React, Next.js, Node.js and MongoDB.",
    "I joined as an intern in May 2025 and moved into a full-time engineering role that December. Day to day I work across the stack — building product UI against a microservice backend, wiring real-time features over sockets, and shaping shared component libraries other teams build on.",
  ],
  highlights: [
    "Multi-tenant SaaS product work",
    "Real-time features over Socket.IO",
    "Shared component libraries & design systems",
    "REST APIs with Node, Express & MongoDB",
  ],
};

export type SkillGroup = { title: string; accent: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    accent: "#f0603f",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Redux / Zustand",
    ],
  },
  {
    title: "Backend",
    accent: "#e8913f",
    items: ["Node.js", "Express.js"],
  },
  {
    title: "Data",
    accent: "#e24a67",
    items: ["MongoDB", "Oracle SQL", "IndexedDB"],
  },
  {
    title: "DevOps & Tools",
    accent: "#e0b24a",
    items: ["Git & GitHub", "Docker", "AWS"],
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: "Company project" | "Personal project";
  blurb: string;
  tags: string[];
  featured?: boolean;
  accent: string;
  cover: "messaging" | "dashboard" | "ai" | "chat" | "jobs" | "auth";
  year: string;
  role: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  overview: string;
  /** What the product does / what was built. */
  highlights: string[];
  /** Factual, counted figures about the codebase — never invented metrics. */
  scale?: { value: string; label: string }[];
  /** Shown on team products so scale figures aren't read as solo work. */
  teamNote?: string;
};

export const projects: Project[] = [
  {
    slug: "xobito",
    title: "Xobito",
    kind: "Company project",
    featured: true,
    blurb:
      "Multi-tenant WhatsApp Business messaging and CRM SaaS built on the Meta Cloud API — microservice backend, four Next.js consoles.",
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    accent: "#f0603f",
    cover: "messaging",
    year: "2025 — present",
    role: "Software Developer Engineer · Saeculum Solutions",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Zustand",
      "Node.js",
      "Express",
      "MongoDB / Mongoose",
      "Socket.IO",
      "RabbitMQ",
      "AWS S3",
      "Docker",
    ],
    overview:
      "Xobito is a multi-tenant WhatsApp Business platform built on the Meta WhatsApp Business Cloud API. Businesses connect their WhatsApp number through Meta Embedded Signup, then manage templates, contacts, broadcasts and a shared team inbox from one workspace. It's structured as a three-tier commercial hierarchy — platform admin, partner/reseller, and end organization — so partners can resell the product white-labelled.",
    highlights: [
      "WhatsApp number onboarding via Meta Embedded Signup, covering new-number, migration and coexistence flows",
      "Message template management with Meta sync, plus a shared platform template library",
      "Contact CRM with custom fields, tags, segments, pipeline stages and bulk Excel/CSV import",
      "Broadcast campaigns and a shared agent inbox backed by a dedicated Socket.IO gateway",
      "Tenant isolation per organization, with partner-scoped plans, credentials and branding",
      "Secrets held in a dedicated vault service with field-level encryption at the Mongoose layer",
    ],
    scale: [
      { value: "18", label: "Backend microservices" },
      { value: "599", label: "API endpoints" },
      { value: "148", label: "Frontend pages" },
    ],
    teamNote:
      "Built with the engineering team at Saeculum Solutions. Figures describe the platform, not individual output.",
  },
  {
    slug: "clapvo",
    title: "Clapvo",
    kind: "Company project",
    featured: true,
    blurb:
      "WhatsApp team-inbox console — live chat, broadcasts, kanban pipelines and billing in a ~150k-line React monorepo.",
    tags: ["React", "TypeScript", "Redux Toolkit", "Socket.IO"],
    accent: "#e8913f",
    cover: "dashboard",
    year: "2025 — present",
    role: "Software Developer Engineer · Saeculum Solutions",
    stack: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Ant Design v5",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Router v7",
      "Socket.IO",
      "Turborepo",
      "Docker",
    ],
    overview:
      "Clapvo is a WhatsApp customer-communication console for support and sales teams. An admin connects a WhatsApp number by QR, invites agents into departments with role-scoped permissions, and the team works inbound conversations from a shared inbox while marketers run broadcast campaigns. Organised as a pnpm + Turborepo monorepo with a wrapper-first design system.",
    highlights: [
      "Shared team inbox with virtualized chat lists to stay smooth on long conversation histories",
      "Broadcast builder with scheduling and sortable multi-message delay sequences",
      "Kanban board for tracking conversations through pipeline stages",
      "Role-based access control via permission context plus route-level guards",
      "Real-time layer spanning 11 socket events — messages, broadcast progress, QR connection state, notifications",
      "Full i18n across 5 locales with ~3,500 keys per locale, lazily fetched at runtime",
    ],
    scale: [
      { value: "~150k", label: "Lines of TS/TSX" },
      { value: "14", label: "Feature modules" },
      { value: "20", label: "API service classes" },
    ],
    teamNote:
      "Built with the engineering team at Saeculum Solutions. Figures describe the platform, not individual output.",
  },
  {
    slug: "ai-interview-agent",
    title: "AI-Powered Interview Agent",
    kind: "Personal project",
    blurb:
      "Conversational agent that runs practice interviews, follows up on answers and gives structured feedback.",
    tags: ["Next.js", "TypeScript", "LLM"],
    accent: "#e24a67",
    cover: "ai",
    year: "2026",
    role: "Solo project",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB"], // TODO: confirm
    repoUrl: "#", // TODO
    overview:
      "An AI interview agent that conducts practice interviews end to end — asking role-specific questions, reacting to the candidate's answers with follow-ups, and closing with structured feedback.", // TODO: expand with specifics
    highlights: [
      "Question flow that adapts to the candidate's previous answers",
      "Structured feedback summary at the end of a session",
      "Session history so past interviews can be reviewed",
    ], // TODO: replace with what you actually built
  },
  {
    slug: "chat-app",
    title: "Real-Time Chat App",
    kind: "Personal project",
    blurb:
      "Real-time messaging app with live delivery, typing indicators and presence over WebSockets.",
    tags: ["React", "Node.js", "Socket.IO"],
    accent: "#ef7d3f",
    cover: "chat",
    year: "2025",
    role: "Solo project",
    stack: ["React", "Node.js", "Express", "Socket.IO", "MongoDB"], // TODO: confirm
    repoUrl: "#", // TODO
    overview:
      "A real-time chat application built to work through the WebSocket layer properly — instant delivery, presence, and message persistence.", // TODO: expand
    highlights: [
      "Instant message delivery over Socket.IO",
      "Typing indicators and online presence",
      "Message history persisted in MongoDB",
    ], // TODO: replace with what you actually built
  },
  {
    slug: "job-search-app",
    title: "Job Search Application",
    kind: "Personal project",
    blurb:
      "Job board where candidates search and filter listings and track the roles they've applied to.",
    tags: ["React", "Node.js", "MongoDB"],
    accent: "#e0b24a",
    cover: "jobs",
    year: "2025",
    role: "Solo project",
    stack: ["React", "Node.js", "Express", "MongoDB"], // TODO: confirm
    repoUrl: "#", // TODO
    overview:
      "A job search platform with listing search, filtering and application tracking for candidates.", // TODO: expand
    highlights: [
      "Search and filter listings by role, location and type",
      "Application tracking per candidate",
      "Paginated listing feed",
    ], // TODO: replace with what you actually built
  },
  {
    slug: "auth-system",
    title: "End-to-End Authentication System",
    kind: "Personal project",
    blurb:
      "Complete auth service — registration, email verification, JWT access/refresh rotation and password reset.",
    tags: ["Node.js", "Express", "JWT"],
    accent: "#d1553a",
    cover: "auth",
    year: "2025",
    role: "Solo project",
    stack: ["Node.js", "Express", "MongoDB", "JWT"], // TODO: confirm
    repoUrl: "#", // TODO
    overview:
      "A full authentication system built from scratch to understand every part of the flow rather than delegating it to a provider — signup, verification, session handling and recovery.", // TODO: expand
    highlights: [
      "Registration with email verification",
      "JWT access and refresh token rotation",
      "Password reset over expiring tokens",
      "Hashed credentials and protected route middleware",
    ], // TODO: replace with what you actually built
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export type Job = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Software Developer Engineer",
    company: "Saeculum Solutions",
    period: "Dec 2025 — Present",
    points: [
      // TODO: sharpen these to the exact work you own
      "Build product features across Xobito and Clapvo — multi-tenant WhatsApp Business platforms serving business customers.",
      "Work across the stack: React and Next.js product UI against a Node.js microservice backend on MongoDB.",
      "Implement real-time features over Socket.IO — live inbox updates, broadcast progress and connection state.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Saeculum Solutions",
    period: "May 2025 — Nov 2025",
    points: [
      // TODO: sharpen these to the exact work you owned
      "Joined the product team and shipped features into the company's production React and Next.js applications.",
      "Built reusable UI components against the shared design system and internal component library.",
      "Grew into full-stack work — REST APIs with Express and data modelling in MongoDB.",
    ],
  },
];

export type Education = {
  degree: string;
  institution: string;
  period: string;
  detail?: string; // grade / field / note
};

// TODO: replace with your real education. Fill in every field below.
export const education: Education[] = [
  {
    degree: "Bachelor of Engineering — Computer Engineering", // TODO: confirm branch
    institution: "Jawaharlal Institute of Technology, Khargone",
    period: "2021 — 2025", // TODO: confirm years
    detail: "CGPA: 7.36 / 10",
  },
  {
    degree: "Higher Secondary (12th), Mathematics", // TODO
    institution: "Avisans Public School", // TODO
    period: "2019 — 2021", // TODO
    detail: "79.8%", // TODO (or delete this line)
  },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Path" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
