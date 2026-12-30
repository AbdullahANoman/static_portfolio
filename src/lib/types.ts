export type Profile = {
  id: number;
  name: string;
  roleText: string;
  tagline: string;
  /** One-line statement in the hero. Empty = hidden. */
  punchline: string;
  bio: string[];
  resumeUrl: string;
  avatarUrl: string | null;
  location: string;
  stackShort: string[];
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  xUrl: string;
  mediumUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  company: string;
  careerGoal: string;
  availability: string;
  /** Section ids switched off in the admin (see lib/sections.ts). */
  hiddenSections: string[];
  updatedAt: string;
};

export type Highlight = {
  id: number;
  title: string;
  detail: string;
  order: number;
};

export type Skill = {
  id: number;
  name: string;
  icon: string;
  /** Group on the site; empty = inferred (see lib/skillCategories.ts). */
  category: string;
  order: number;
};

export type Project = {
  id: number;
  title: string;
  summary: string;
  thumbnailUrl: string;
  images: string[];
  technologies: string[];
  details: string[];
  keyFeatures: string[];
  liveUrl: string | null;
  clientRepoUrl: string | null;
  serverRepoUrl: string | null;
  order: number;
  featured: boolean;
  category: string;
  year: string;
  badge: string;
  createdAt: string;
};

export type ExperienceLink = {
  label: string;
  url: string;
};

export type Experience = {
  id: number;
  role: string;
  org: string;
  place: string;
  period: string;
  /** Optional one-line summary under the role. */
  focus: string;
  logoUrl: string;
  /** Company website, linked from the name and logo. */
  website?: string;
  /** Short note on what the company does, e.g. "B2B & B2C OTA". */
  companyNote: string;
  current: boolean;
  highlights: string[];
  technologies: string[];
  links: ExperienceLink[];
  order: number;
};

export type Education = {
  id: number;
  school: string;
  degree: string;
  period: string;
  place: string;
};

export type StepIcon = "search" | "code" | "check" | "rocket" | "chart" | "shield";

export type ProcessStep = {
  icon: StepIcon;
  title: string;
  description: string;
};

export type Process = {
  id: number;
  badge: string;
  title: string;
  question: string;
  /** Highlighted answer after the question, e.g. "Yes." */
  answer: string;
  intro: string;
  stepsTitle: string;
  steps: ProcessStep[];
  measureTitle: string;
  measureText: string;
  /** Tech names; logos come from Simple Icons. */
  tools: string[];
  updatedAt: string;
};
