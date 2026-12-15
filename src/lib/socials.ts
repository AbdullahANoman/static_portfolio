import type { Profile } from "./types";

export type Social = { label: string; href: string; icon: string };

export function buildSocials(profile: Pick<Profile, "githubUrl" | "linkedinUrl" | "xUrl" | "mediumUrl" | "facebookUrl" | "instagramUrl">): Social[] {
  const entries: Social[] = [
    { label: "GitHub", href: profile.githubUrl, icon: "github" },
    { label: "LinkedIn", href: profile.linkedinUrl, icon: "linkedin" },
    { label: "X", href: profile.xUrl, icon: "x" },
    { label: "Medium", href: profile.mediumUrl, icon: "medium" },
    { label: "Facebook", href: profile.facebookUrl, icon: "facebook" },
    { label: "Instagram", href: profile.instagramUrl, icon: "instagram" },
  ];
  return entries.filter((s) => s.href && s.href.trim().length > 0);
}
