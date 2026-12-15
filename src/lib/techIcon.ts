const SLUG_OVERRIDES: Record<string, string> = {
  "next.js": "nextdotjs",
  nextjs: "nextdotjs",
  "node.js": "nodedotjs",
  nodejs: "nodedotjs",
  "vue.js": "vuedotjs",
  "nuxt.js": "nuxtdotjs",
  postgresql: "postgresql",
  postgres: "postgresql",
  mongodb: "mongodb",
  tailwind: "tailwindcss",
  "tailwind css": "tailwindcss",
  express: "express",
  "express.js": "express",
  nestjs: "nestjs",
  graphql: "graphql",
  typescript: "typescript",
  javascript: "javascript",
  react: "react",
  redux: "redux",
  docker: "docker",
  git: "git",
  github: "github",
  figma: "figma",
  postman: "postman",
  html5: "html5",
  html: "html5",
  css3: "css",
  css: "css",
  bootstrap: "bootstrap",
  firebase: "firebase",
  prisma: "prisma",
  aws: "amazonaws",
  "framer motion": "framer",
  vercel: "vercel",
};

export function techIconSlug(techName: string): string | null {
  const key = techName.trim().toLowerCase();
  if (SLUG_OVERRIDES[key]) return SLUG_OVERRIDES[key];
  const stripped = key.replace(/[^a-z0-9]/g, "");
  return stripped.length > 0 ? stripped : null;
}

export function techIconUrl(techName: string): string | null {
  const slug = techIconSlug(techName);
  return slug ? `https://cdn.simpleicons.org/${slug}` : null;
}

// Simple Icons slugs that were renamed upstream; old values may still be stored.
const RENAMED_SLUGS: Record<string, string> = { css3: "css" };

/**
 * Image URL for a skill's `icon` field. Either a Simple Icons slug
 * (https://simpleicons.org, e.g. "react") or a full image URL / uploaded path.
 */
export function skillIconUrl(icon: string): string {
  const value = icon.trim();
  if (/^https?:\/\//.test(value) || value.startsWith("/")) return value;
  const slug = value.toLowerCase();
  return `https://cdn.simpleicons.org/${RENAMED_SLUGS[slug] ?? slug}`;
}

// Logos whose brand colour is black / very dark: they disappear on the dark
// theme, so the `logo-mono` class turns them white there (see globals.css).
const DARK_LOGOS = new Set([
  "nextdotjs",
  "express",
  "prisma",
  "github",
  "vercel",
  "socketdotio",
  "jsonwebtokens",
  "shadcnui",
  "mongoose",
  "threedotjs",
  "notion",
  "markdown",
  "apple",
]);

export function isDarkLogo(slugOrUrl: string | null | undefined): boolean {
  if (!slugOrUrl) return false;
  const slug = slugOrUrl.trim().toLowerCase().replace(/^https:\/\/cdn\.simpleicons\.org\//, "");
  return DARK_LOGOS.has(slug);
}
