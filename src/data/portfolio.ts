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
  tagline: "Full Stack Developer",
  bio: [
    "Hello! I'm Abdullah Al Noman, a full stack developer.",
    "I am dedicated to learning and mastering new technologies, and coding has become my true passion.",
    "I invest a significant amount of time staying up to date with the latest trends and honing my skills. If you have an exciting project in mind, I'm all ears!",
  ],
  resumeUrl: "https://drive.google.com/file/d/1xgw1fXrR0epG5nQhWfhLLqqNxEYbfbPJ/view?usp=sharing",
  avatarUrl: "/images/avatar.png",
  location: "Dhaka, Bangladesh",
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
  company: "",
  careerGoal: "",
  availability: "",
  /** Section ids to hide (see lib/sections.ts). */
  hiddenSections: [],
  /** Shown as "Last updated …" in the footer. */
  updatedAt: "2026-12-15T00:00:00.000Z",
};

/** Achievement cards under the intro. Empty = the row is hidden. */
export const highlights: Highlight[] = [];

export const skills: Skill[] = [
  { id: 1, name: "HTML", icon: "html5", category: "", order: 2 },
  { id: 3, name: "Tailwind CSS", icon: "tailwindcss", category: "", order: 3 },
  { id: 4, name: "Bootstrap", icon: "bootstrap", category: "", order: 4 },
  { id: 5, name: "JavaScript", icon: "javascript", category: "", order: 5 },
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
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Ejazah",
    summary:
      "Ejazah – OTA Travel Management Platform\nA modern Online Travel Agency (OTA) platform designed for managing flight search, booking, traveler information, insurance, baggage, seats, reissue, refund, and other travel services. I worked on both B2B Agent and Admin portals, developing responsive interfaces and integrating APIs for real-time flight and booking workflows.",
    thumbnailUrl: "/images/projects/ejazah.jpg",
    images: [],
    technologies: ["React", "Next.js", "Tailwind CSS", "NestJS", "PostgreSQL", "Prisma"],
    details: [],
    keyFeatures: [],
    liveUrl: "https://dev.ejazah.com/customer/search",
    clientRepoUrl: null,
    serverRepoUrl: null,
    order: 1,
    featured: true,
    category: "",
    year: "",
    badge: "",
    createdAt: "2026-08-25T19:05:46.809Z",
  },
  {
    id: 2,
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
    order: 2,
    featured: false,
    category: "",
    year: "",
    badge: "",
    createdAt: "2026-08-25T19:05:46.884Z",
  },
];

export const experience: Experience[] = [
  {
    id: 2,
    role: "Software Engineer L-1",
    org: "Ejazah Ltd",
    place: "Uttara , Dhaka",
    period: "Feb 2025 - Present",
    focus:
      "Working as a Full-Stack Software Engineer on both B2B and B2C products, contributing across the full development lifecycle. Responsible for developing scalable and user-friendly frontend features using Next.js, Redux, Shadcn UI, and TypeScript. Building and maintaining backend services and RESTful APIs with NestJS, TypeScript, and PostgreSQL. Deploying, monitoring, and maintaining applications using AWS and Docker. Actively reviewing code and improving performance, security, and long-term maintainability by following best practices and clean architecture principles.",
    logoUrl: "",
    companyNote: "",
    current: true,
    highlights: [],
    technologies: [],
    links: [],
    order: 1,
  },
  {
    id: 1,
    role: "Software Engineer",
    org: "ByteSpate",
    place: "Dhaka",
    period: "May 2024 —Jan 2025",
    focus:
      "Contributed to full-stack development using React, Next.js, Node.js, and TypeScript in a fast-paced team. Designed and integrated RESTful APIs, worked with monolithic and microservice architectures, and built scalable backend logic using PostgreSQL, MongoDB, and Prisma. Collaborated cross-functionally, participated in code reviews, and maintained internal documentation.",
    logoUrl: "",
    companyNote: "",
    current: false,
    highlights: [],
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
