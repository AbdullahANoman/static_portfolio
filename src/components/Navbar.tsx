"use client";

import { useEffect, useMemo, useState } from "react";
import { resolveResumeUrl } from "@/lib/assets";
import { ThemeToggle } from "./ThemeToggle";
import {
  BriefcaseIcon,
  DownloadIcon,
  FolderCodeIcon,
  GraduationCapIcon,
  HouseIcon,
  LayersIcon,
  MailIcon,
  RocketIcon,
} from "./icons";

const navTabs = [
  { id: "hero", label: "Home", icon: HouseIcon },
  { id: "process", label: "Process", icon: RocketIcon },
  { id: "experience", label: "Experience", icon: BriefcaseIcon },
  { id: "skills", label: "Skills", icon: LayersIcon },
  { id: "projects", label: "Projects", icon: FolderCodeIcon },
  { id: "education", label: "Education", icon: GraduationCapIcon },
  { id: "contact", label: "Contact", icon: MailIcon },
] as const;

type NavbarProps = {
  name: string;
  resumeUrl?: string;
  /** Section ids switched off in the admin; their links are dropped. */
  hiddenSections?: string[];
};

export function Navbar({ name, resumeUrl, hiddenSections = [] }: NavbarProps) {
  const hiddenKey = hiddenSections.join(",");
  const tabs = useMemo(
    () => navTabs.filter((tab) => !hiddenKey.split(",").includes(tab.id)),
    [hiddenKey],
  );
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);
  const resumeHref = resolveResumeUrl(resumeUrl);

  useEffect(() => {
    const sections = tabs
      .map((tab) => document.getElementById(tab.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [tabs]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full px-4 py-4 sm:px-6 md:px-8">
      <div className="nav-shell mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-6">
        <nav className="hidden items-center gap-4 justify-self-start md:flex lg:gap-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className={`nav-link ${isActive ? "nav-link-active" : ""}`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                <span className="nav-link-underline" />
              </a>
            );
          })}
        </nav>

        <a
          href="#hero"
          className="min-w-0 truncate text-base font-bold text-mint transition-colors duration-300 hover:text-coral md:justify-self-center"
        >
          {name}
        </a>

        <div className="hidden items-center gap-3 justify-self-end md:flex">
          <ThemeToggle />
          {resumeHref && (
            <a
              href={resumeHref}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-mint/35 bg-mint/15 px-4 py-2 text-xs font-semibold text-text transition-all duration-300 hover:bg-mint hover:text-accent-fg"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              Resume
            </a>
          )}
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <span className="font-mono text-xs text-mint">
            {tabs.find((t) => t.id === active)?.label ?? "Home"}
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-border px-3 py-1.5 font-mono text-xs text-muted hover:text-text"
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? "close" : "menu"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="hidden justify-self-end rounded-lg border border-border px-3 py-1.5 font-mono text-xs text-muted hover:text-text sm:block md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? "close" : "menu"}
        </button>
      </div>

      {open && (
        <div className="nav-shell mx-auto mt-2 flex max-w-5xl flex-col gap-1 p-2 md:hidden">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive ? "text-mint" : "text-muted"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </a>
            );
          })}
          {resumeHref && (
            <a
              href={resumeHref}
              download
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-3 rounded-lg border-t border-border px-3 pt-3 text-sm font-medium text-mint"
            >
              <DownloadIcon className="h-4 w-4" />
              Resume
            </a>
          )}
          <div className="mt-1 flex items-center justify-between gap-3 border-t border-border px-3 pt-3 text-sm font-medium text-muted">
            Theme
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
