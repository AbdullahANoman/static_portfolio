import type { Skill } from "./types";

/** Groups in display order. Custom categories typed in the admin come after these. */
export const SKILL_CATEGORIES = ["Languages", "Frontend", "Backend", "Database", "Tools & DevOps"] as const;

const FALLBACK = "Other";

// Keyed by Simple Icons slug or lower-cased name, so common skills group
// themselves until a category is set in the admin.
const KNOWN: Record<string, (typeof SKILL_CATEGORIES)[number]> = {
  javascript: "Languages",
  typescript: "Languages",
  html5: "Languages",
  html: "Languages",
  css: "Languages",
  css3: "Languages",
  python: "Languages",
  go: "Languages",
  golang: "Languages",
  cplusplus: "Languages",
  "c++": "Languages",
  csharp: "Languages",
  "c#": "Languages",
  java: "Languages",
  php: "Languages",
  sass: "Frontend",
  tailwindcss: "Frontend",
  bootstrap: "Frontend",
  shadcnui: "Frontend",
  react: "Frontend",
  nextdotjs: "Frontend",
  redux: "Frontend",
  reactquery: "Frontend",
  reactrouter: "Frontend",
  vite: "Frontend",
  vuedotjs: "Frontend",
  angular: "Frontend",
  framer: "Frontend",
  nodedotjs: "Backend",
  express: "Backend",
  nestjs: "Backend",
  socketdotio: "Backend",
  jsonwebtokens: "Backend",
  zod: "Backend",
  graphql: "Backend",
  postgresql: "Database",
  mysql: "Database",
  mongodb: "Database",
  mongoose: "Database",
  prisma: "Database",
  supabase: "Database",
  firebase: "Database",
  redis: "Database",
  typeorm: "Database",
  git: "Tools & DevOps",
  github: "Tools & DevOps",
  docker: "Tools & DevOps",
  kubernetes: "Tools & DevOps",
  vercel: "Tools & DevOps",
  jest: "Tools & DevOps",
  postman: "Tools & DevOps",
  figma: "Tools & DevOps",
  amazonaws: "Tools & DevOps",
  linux: "Tools & DevOps",
  githubactions: "Tools & DevOps",
};

/** The skill's category: the one set in the admin, else a best guess. */
export function skillCategory(skill: Pick<Skill, "name" | "icon" | "category">): string {
  if (skill.category?.trim()) return skill.category.trim();
  const icon = skill.icon.trim().toLowerCase();
  const name = skill.name.trim().toLowerCase();
  return KNOWN[icon] ?? KNOWN[name] ?? KNOWN[name.replace(/[^a-z0-9]/g, "")] ?? FALLBACK;
}

/** Skills grouped by category, groups in display order, skills keeping their own order. */
export function groupSkills(skills: Skill[]): { category: string; skills: Skill[] }[] {
  const groups = new Map<string, Skill[]>();
  for (const skill of skills) {
    const key = skillCategory(skill);
    groups.set(key, [...(groups.get(key) ?? []), skill]);
  }
  const rank = (c: string) => {
    const i = (SKILL_CATEGORIES as readonly string[]).indexOf(c);
    return i === -1 ? (c === FALLBACK ? 1000 : 100) : i;
  };
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([category, list]) => ({ category, skills: list }));
}
