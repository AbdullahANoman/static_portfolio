/** Public-site sections that can be switched off from the admin (Hero always shows). */
export const SECTIONS = [
  {
    id: "highlights",
    label: "Highlights",
    description: "The row of achievement cards under your intro at the top of the page.",
  },
  {
    id: "process",
    label: "Process",
    description: "“The obvious question” pitch, your delivery steps and what you'd measure.",
  },
  { id: "experience", label: "Experience", description: "Your work-history timeline." },
  { id: "skills", label: "Skills", description: "Your skills grid." },
  { id: "projects", label: "Projects", description: "Portfolio projects with filters and details." },
  { id: "education", label: "Education", description: "Your degree and school." },
  {
    id: "contact",
    label: "Contact",
    description: "The dark “Hiring a …?” band in the footer with email, CV and the working-hours overlap.",
  },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export function isSectionVisible(hidden: readonly string[] | undefined, id: SectionId) {
  return !hidden?.includes(id);
}
