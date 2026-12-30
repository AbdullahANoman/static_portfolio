/**
 * All site content lives here. Edit this file and redeploy to update the site;
 * there is no backend or database.
 *
 * Images: put files in /public and reference them by path (e.g. "/images/x.png"),
 * or use a full https:// URL.
 */
import type { Education, Experience, Highlight, Process, Profile, Project, Skill } from "@/lib/types";

export const profile: Profile = {
  id: 1,
  name: "Abdullah Al Noman",
  roleText: "FULL STACK DEVELOPER",
  tagline: "Software Engineer",
  punchline: "I don't just ship features. I keep them running.",
  bio: [
    "Over two years building full-stack products, most recently B2B and B2C travel platforms at an online travel agency. I take features from database and API to deployed UI with Next.js, NestJS and PostgreSQL, ship them with Docker on AWS, and keep them running in production.",
  ],
  resumeUrl: "https://drive.google.com/file/d/1xgw1fXrR0epG5nQhWfhLLqqNxEYbfbPJ/view?usp=sharing",
  avatarUrl: "/images/avatar.png",
  location: "Dhaka, Bangladesh (UTC+6)",
  stackShort: [
    "Full-Stack · PERN · MERN · Next.js · TypeScript · REST API · RBAC · PostgreSQL · MongoDB · Docker",
  ],
  email: "abdullahnoman4537@gmail.com",
  phone: "+8801884444559",
  linkedinUrl: "https://www.linkedin.com/in/abdullah-anoman/",
  githubUrl: "https://github.com/AbdullahANoman",
  xUrl: "",
  mediumUrl: "https://medium.com/@abdullahnoman4537",
  facebookUrl: "",
  instagramUrl: "",
  company: "Ejazah",
  careerGoal: "full-stack and DevOps roles",
  availability: "Open to remote and hybrid roles.",
  /** Section ids to hide (see lib/sections.ts). */
  hiddenSections: [],
  /** Shown as "Last updated …" in the footer. */
  updatedAt: "2026-12-15T00:00:00.000Z",
};

/** Achievement cards under the intro. Empty = the row is hidden. */
export const highlights: Highlight[] = [
  {
    id: 1,
    title: "Built B2B agent, admin, and B2C travel portals",
    detail: "Flight search, booking, refunds, and reissues on real-time APIs",
    order: 1,
  },
  {
    id: 2,
    title: "Own features end to end, from schema to production",
    detail: "NestJS and PostgreSQL APIs, Next.js UI, Docker on AWS",
    order: 2,
  },
  {
    id: 3,
    title: "Shipped on both monolith and microservice architectures",
    detail: "Across two product teams, with code reviews and documentation",
    order: 3,
  },
];

export const skills: Skill[] = [
  { id: 3, name: "Tailwind CSS", icon: "tailwindcss", category: "", order: 3 },
  { id: 4, name: "Bootstrap", icon: "bootstrap", category: "", order: 4 },
  { id: 17, name: "Go", icon: "go", category: "Languages", order: 5 },
  { id: 18, name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", category: "Languages", order: 6 },
  { id: 6, name: "TypeScript", icon: "typescript", category: "", order: 6 },
  { id: 7, name: "React", icon: "react", category: "", order: 7 },
  { id: 8, name: "Next.js", icon: "nextdotjs", category: "", order: 8 },
  { id: 9, name: "Redux", icon: "redux", category: "", order: 9 },
  { id: 10, name: "Node.js", icon: "nodedotjs", category: "", order: 10 },
  { id: 11, name: "NestJS", icon: "nestjs", category: "", order: 11 },
  { id: 12, name: "PostgreSQL", icon: "postgresql", category: "", order: 12 },
  { id: 13, name: "Prisma", icon: "prisma", category: "", order: 13 },
  { id: 14, name: "Git", icon: "git", category: "", order: 14 },
  { id: 15, name: "Figma", icon: "figma", category: "", order: 15 },
  { id: 16, name: "Postman", icon: "postman", category: "", order: 16 },
  { id: 19, name: "Shadcn UI", icon: "shadcnui", category: "Frontend", order: 17 },
  { id: 20, name: "TanStack Query", icon: "reactquery", category: "Frontend", order: 18 },
  { id: 21, name: "React Hook Form", icon: "reacthookform", category: "Frontend", order: 19 },
  { id: 22, name: "Vite", icon: "vite", category: "Frontend", order: 20 },
  { id: 23, name: "Express", icon: "express", category: "Backend", order: 21 },
  { id: 24, name: "REST APIs", icon: "swagger", category: "Backend", order: 22 },
  { id: 25, name: "JWT & RBAC", icon: "jsonwebtokens", category: "Backend", order: 23 },
  { id: 26, name: "MongoDB", icon: "mongodb", category: "Database", order: 24 },
  { id: 27, name: "Mongoose", icon: "mongoose", category: "Database", order: 25 },
  { id: 28, name: "Redis", icon: "redis", category: "Database", order: 26 },
  { id: 29, name: "Docker", icon: "docker", category: "Tools & DevOps", order: 27 },
  { id: 30, name: "AWS", icon: "https://img.icons8.com/color/48/amazon-web-services.png", category: "Tools & DevOps", order: 28 },
  { id: 31, name: "Kubernetes", icon: "kubernetes", category: "Tools & DevOps", order: 29 },
  { id: 32, name: "Linux", icon: "linux", category: "Tools & DevOps", order: 30 },
  { id: 33, name: "GitHub Actions", icon: "githubactions", category: "Tools & DevOps", order: 31 },
  { id: 34, name: "Nginx", icon: "nginx", category: "Tools & DevOps", order: 32 },
  { id: 35, name: "GitHub", icon: "github", category: "Tools & DevOps", order: 33 },
  { id: 36, name: "Vercel", icon: "vercel", category: "Tools & DevOps", order: 34 },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Ejazah B2B Agent Portal",
    summary:
      "A business travel portal where agents search and book flights, hotels, visas, eSIMs, and travel insurance for their customers.",
    thumbnailUrl: "/images/projects/ejazah-b2b-agent-portal.png",
    images: ["/images/projects/ejazah-b2b-agent-gallery.png"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    details: [
      "Built responsive agent workflows for travel search, booking, account management, and post-booking support.",
      "The portal brings agent balances, booking records, traveler details, and downloadable travel documents into one workspace.",
    ],
    keyFeatures: [
      "Search and book flights, hotels, visas, eSIMs, and travel insurance.",
      "Manage deposits, account ledger, and booking history.",
      "Manage travelers and sub-agents.",
      "Access support and download booking documents.",
    ],
    liveUrl: "https://b2b.ejazah.com",
    clientRepoUrl: null,
    serverRepoUrl: null,
    order: 1,
    featured: true,
    category: "B2B",
    year: "2026",
    badge: "",
    createdAt: "2026-08-25T19:05:46.809Z",
  },
  {
    id: 2,
    title: "Ejazah B2B Admin Portal",
    summary:
      "An internal operations dashboard for the Ejazah travel platform, with role-specific workspaces for administrators, ticketing agents, accountants, and executives.",
    thumbnailUrl: "/images/projects/ejazah-b2b-admin-portal.png",
    images: ["/images/projects/ejazah-b2b-admin-gallery.png"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    details: [
      "Centralizes travel operations and finance workflows for the teams supporting the B2B platform.",
      "Role-based access separates responsibilities while keeping booking, agent, and sales information in one system.",
    ],
    keyFeatures: [
      "Manage agents, sub-agents, deposits, credit, and ledgers.",
      "Review booking, refund, void, and reissue requests.",
      "Configure markup and commission rules.",
      "Manage visa and eSIM orders, roles, and sales reports.",
    ],
    liveUrl: null,
    clientRepoUrl: null,
    serverRepoUrl: null,
    order: 2,
    featured: false,
    category: "B2B",
    year: "2026",
    badge: "",
    createdAt: "2026-08-25T19:05:46.810Z",
  },
  {
    id: 3,
    title: "Ejazah B2C Travel Platform",
    summary:
      "A customer-facing travel site for searching and booking flights, hotels, visas, and eSIMs, with account tools for managing travelers and booking requests.",
    thumbnailUrl: "/images/projects/ejazah-b2c.png",
    images: ["/images/projects/ejazah-b2c-gallery.png"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    details: [
      "Built the customer booking experience from travel search through checkout, with account features for follow-up and booking management.",
      "The platform also includes offers, editorial content, and administrative workflows for bookings, payments, suppliers, and promotions.",
    ],
    keyFeatures: [
      "Search one-way, round-trip, and multi-city flights.",
      "Book flights, hotels, visas, and eSIMs.",
      "Complete checkout and payment workflows.",
      "Save traveler details and manage booking requests.",
      "Browse offers and travel articles.",
    ],
    liveUrl: "https://ejazah.com",
    clientRepoUrl: null,
    serverRepoUrl: null,
    order: 3,
    featured: false,
    category: "B2C",
    year: "2026",
    badge: "",
    createdAt: "2026-08-25T19:05:46.811Z",
  },
  {
    id: 4,
    title: "Katsana Vehicle Tracking System",
    summary:
      "A fleet-tracking platform that combines live GPS monitoring with vehicle analytics, subscription management, and tools for operating a vehicle tracking service.",
    thumbnailUrl: "/images/projects/katsana-vehicle-tracking.png",
    images: [
      "/images/projects/katsana-vehicle-gallery.png",
      "/images/projects/katsana-mobile-app.png",
      "/images/projects/katsana-home-banner.png",
      "/images/projects/katsana-live-car-map.webp",
    ],
    technologies: ["React", "TypeScript", "Vite", "Next.js", "Node.js", "Express.js"],
    details: [
      "The wider vehicle tracking ecosystem connects live fleet monitoring with reporting, customer and partner operations, and subscription billing.",
      "Its interface supports day-to-day fleet visibility and vehicle service management.",
    ],
    keyFeatures: [
      "Monitor vehicles and fleets on a live map.",
      "Set geofences and review route history.",
      "View fuel and engine reports.",
      "Manage subscriptions, billing, and payments.",
      "Support partner and dealer workflows.",
    ],
    liveUrl: "https://katsana.com.bd/",
    clientRepoUrl: null,
    serverRepoUrl: null,
    order: 4,
    featured: false,
    category: "Vehicle tracking",
    year: "2025-2026",
    badge: "",
    createdAt: "2026-08-25T19:05:46.812Z",
  },
  {
    id: 5,
    title: "University Management System",
    summary:
      "A university management system that centralizes student, teacher, course, attendance, result, payment, and academic management, helping automate day-to-day university operations through a structured and user-friendly platform.",
    thumbnailUrl: "/images/projects/university-management.jpg",
    images: [],
    technologies: ["React", "Redux", "Tailwind CSS", "Node.js", "PostgreSQL"],
    details: [],
    keyFeatures: [],
    liveUrl: "https://universitymanagemnet.vercel.app/admin/dashboard",
    clientRepoUrl: "https://github.com/AbdullahANoman/client_versity_management",
    serverRepoUrl: "https://github.com/AbdullahANoman/server_versity_management",
    order: 5,
    featured: false,
    category: "",
    year: "",
    badge: "",
    createdAt: "2026-08-25T19:05:46.884Z",
  },
  {
    id: 6,
    title: "Linkora LinkedIn Growth Generator",
    summary:
      "An AI-powered web app that helps professionals draft LinkedIn posts and comments that get responses, with a post generator and a comment generator built around a LinkedIn post URL.",
    thumbnailUrl: "/images/projects/linkora-landing.png",
    images: [
      "/images/projects/linkora-dashboard.png",
      "/images/projects/linkora-sign-in.png",
      "/images/projects/linkora-comment-generator.png",
      "/images/projects/linkora-generated-comment.png",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Clerk"],
    details: [
      "Built the product end to end: a marketing landing page, authenticated dashboard, post generator, and comment generator.",
      "Sign-in is handled by Clerk with Google and email options, and the interface supports light and dark themes.",
    ],
    keyFeatures: [
      "Generate LinkedIn posts from a topic or a picked idea, with a target length and optional closing CTA.",
      "Paste a LinkedIn post URL and generate a comment, with a preview of the original post.",
      "Control comment tone, word count, hashtags, and author mentions.",
      "Secure sign-in with Google or email.",
    ],
    liveUrl: "https://my-linkora.vercel.app",
    clientRepoUrl: null,
    serverRepoUrl: null,
    order: 6,
    featured: false,
    category: "AI tool",
    year: "2026",
    badge: "",
    createdAt: "2026-12-22T00:00:00.000Z",
  },
];

export const experience: Experience[] = [
  {
    id: 2,
    role: "Software Engineer L-1",
    org: "Ejazah Ltd",
    place: "Uttara, Dhaka",
    period: "Feb 2025 - Present",
    focus: "Full-stack engineer on B2B and B2C products, across the full development lifecycle.",
    logoUrl: "images/logos/ejazah.png",
    website: "https://ejazah.com",
    companyNote: "",
    current: true,
    highlights: [
      "Build scalable, user-friendly frontend features with Next.js, Redux, Shadcn UI and TypeScript.",
      "Build and maintain backend services and RESTful APIs with NestJS, TypeScript and PostgreSQL.",
      "Deploy, monitor and maintain applications on AWS with Docker.",
      "Review code and improve performance, security and long-term maintainability, following clean architecture principles.",
    ],
    technologies: [],
    links: [],
    order: 1,
  },
  {
    id: 1,
    role: "Software Engineer",
    org: "ByteSpate",
    place: "Dhaka",
    period: "May 2024 - Jan 2025",
    focus: "Full-stack development in a fast-paced product team.",
    logoUrl: "images/logos/bytespate.png",
    website: "https://bytespate.com",
    companyNote: "",
    current: false,
    highlights: [
      "Built features across the stack with React, Next.js, Node.js and TypeScript.",
      "Designed and integrated RESTful APIs across monolithic and microservice architectures.",
      "Contributed to GPS vehicle tracking features and device-based vehicle monitoring workflows.",
      "Built scalable backend logic with PostgreSQL, MongoDB and Prisma.",
      "Collaborated cross-functionally, took part in code reviews and maintained internal documentation.",
    ],
    technologies: [],
    links: [],
    order: 2,
  },
];

/** Set to an object to show the Education section, e.g.
 *  { id: 1, school: "…", degree: "…", period: "2018 – 2022", place: "Dhaka" } */
export const education: Education | null = null;

/** "The obvious question" section. Set to null to hide it. Tool logos come from
 *  Simple Icons, matched by name. */
export const process: Process | null = {
  id: 1,
  badge: "Full Stack Software Engineer | DevOps",
  title: "The obvious question",
  question:
    "Have I owned the software development lifecycle, from building applications to deploying and maintaining them in production?",
  answer: "Yes.",
  intro:
    "I have over two years of experience in software engineering, working across backend development, frontend development, third-party API integrations, and production applications. My expertise includes NestJS, Node.js, Next.js, React, TypeScript, PostgreSQL, and DevOps practices like Docker, CI/CD, and Linux. I'm passionate about building scalable systems and ensuring they run reliably.",
  stepsTitle: "How I'd approach building and delivering a production-ready system",
  steps: [
    {
      icon: "search",
      title: "Analyze & Plan",
      description:
        "Understand requirements, review existing codebase, and design the right solution with a scalable architecture.",
    },
    {
      icon: "code",
      title: "Develop & Integrate",
      description:
        "Build features using NestJS, Next.js, and integrate third-party services with clean and maintainable code.",
    },
    {
      icon: "check",
      title: "Test & Optimize",
      description: "Ensure code quality with testing, fix bugs, improve performance, and optimize the system.",
    },
    {
      icon: "rocket",
      title: "Deploy & Monitor",
      description: "Release the application using CI/CD, monitor performance, and handle production issues.",
    },
    {
      icon: "chart",
      title: "Improve & Scale",
      description: "Analyze metrics, enhance performance, and plan for future improvements.",
    },
  ],
  measureTitle: "What I'd measure:",
  measureText:
    "Feature delivery speed, application performance, deployment success rate, system uptime, bug resolution time, and overall business impact.",
  tools: ["NestJS", "Next.js", "Docker", "Kubernetes", "PostgreSQL"],
  updatedAt: "2026-12-15T00:00:00.000Z",
};
