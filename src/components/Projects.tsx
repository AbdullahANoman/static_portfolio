"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { resolveImageUrl } from "@/lib/assets";
import { isDarkLogo, techIconUrl } from "@/lib/techIcon";
import type { Project } from "@/lib/types";
import { Dialog } from "./Dialog";
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExternalLinkIcon,
  GalleryIcon,
  GithubIcon,
  PanelIcon,
} from "./icons";
import { Reveal } from "./Reveal";

const ALL = "All";
const MAX_CARD_TAGS = 5;

/** Thumbnail first, then the gallery images, without duplicates. */
function projectImages(project: Project): string[] {
  const urls = [project.thumbnailUrl, ...project.images]
    .map((url) => resolveImageUrl(url))
    .filter((url): url is string => Boolean(url));
  return [...new Set(urls)];
}

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState(ALL);
  const [galleryFor, setGalleryFor] = useState<Project | null>(null);
  const [detailsFor, setDetailsFor] = useState<Project | null>(null);

  // Filter tabs come from the categories actually in use, in display order.
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      const c = p.category.trim();
      if (c) counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return [...counts.entries()];
  }, [projects]);

  if (projects.length === 0) return null;

  const visible =
    filter === ALL
      ? projects
      : projects.filter((p) => p.category.trim() === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-mint">
              Projects
            </p>
            <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-text sm:text-4xl">
              Selected work
            </h2>
          </div>

          {categories.length > 1 && (
            <div
              className="project-filter"
              role="tablist"
              aria-label="Filter projects"
            >
              {[[ALL, projects.length] as const, ...categories].map(
                ([name, count]) => (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={filter === name}
                    onClick={() => setFilter(name)}
                    className="project-filter-tab"
                  >
                    {name}
                    <span className="project-filter-count">{count}</span>
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8 grid grid-flow-row-dense gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onGallery={() => setGalleryFor(project)}
              onDetails={() => setDetailsFor(project)}
            />
          ))}
        </div>
      </Reveal>

      <GalleryDialog project={galleryFor} onClose={() => setGalleryFor(null)} />
      <DetailsDialog
        project={detailsFor}
        onClose={() => setDetailsFor(null)}
        onGallery={(p) => {
          setDetailsFor(null);
          setGalleryFor(p);
        }}
      />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ card */

function ProjectCard({
  project,
  onGallery,
  onDetails,
}: {
  project: Project;
  onGallery: () => void;
  onDetails: () => void;
}) {
  const images = projectImages(project);
  const cover = images[0];
  const codeUrl = project.clientRepoUrl || project.serverRepoUrl;
  const extraTags = project.technologies.length - MAX_CARD_TAGS;

  return (
    <article
      className={`work-card group ${project.featured ? "md:col-span-2" : ""}`}
    >
      <div className="relative h-48 shrink-0 overflow-hidden border-b border-overlay-2 bg-overlay-1 sm:h-56">
        {cover && (
          <Image
            src={cover}
            alt={project.title}
            fill
            sizes={
              project.featured
                ? "(max-width: 768px) 100vw, 66vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        {images.length > 0 && (
          <button
            type="button"
            onClick={onGallery}
            className="project-gallery-btn"
          >
            <GalleryIcon className="h-3.5 w-3.5" />
            Gallery
            {images.length > 1 && (
              <span className="opacity-70">{images.length}</span>
            )}
          </button>
        )}
      </div>

      <div className="flex grow flex-col p-5">
        <ProjectMeta project={project} />

        <h3 className="mt-2 text-lg font-bold leading-snug text-text">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        {project.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, MAX_CARD_TAGS).map((tech) => (
              <li key={tech} className="project-tag">
                {tech}
              </li>
            ))}
            {extraTags > 0 && (
              <li className="project-tag text-muted">+{extraTags}</li>
            )}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn"
            >
              Live
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          )}
          {codeUrl && (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          )}
          <button type="button" onClick={onDetails} className="project-btn">
            <PanelIcon className="h-3.5 w-3.5" />
            Details
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  if (!project.category && !project.year && !project.badge) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
      {project.category && (
        <span className="font-semibold text-text">{project.category}</span>
      )}
      {project.year && <span className="text-muted">{project.year}</span>}
      {project.badge && <span className="project-badge">{project.badge}</span>}
    </div>
  );
}

/* --------------------------------------------------------------- details */

function DetailsDialog({
  project,
  onClose,
  onGallery,
}: {
  project: Project | null;
  onClose: () => void;
  onGallery: (project: Project) => void;
}) {
  const cover = project ? projectImages(project)[0] : undefined;

  return (
    <Dialog
      open={project !== null}
      onClose={onClose}
      label={project?.title ?? "Project details"}
      className="max-w-3xl"
    >
      {project && (
        <div className="overflow-hidden rounded-2xl border border-overlay-3 bg-[var(--bg-elevated)] shadow-2xl">
          {cover && (
            <div className="relative h-56 border-b border-overlay-2 sm:h-72">
              <Image
                src={cover}
                alt={project.title}
                fill
                sizes="768px"
                className="object-cover object-top"
              />
              <button
                type="button"
                onClick={() => onGallery(project)}
                className="project-gallery-btn"
              >
                <GalleryIcon className="h-3.5 w-3.5" />
                Open gallery
              </button>
            </div>
          )}

          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <ProjectMeta project={project} />
                <h3 className="mt-2 text-xl font-bold text-text sm:text-2xl">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="project-icon-btn"
                aria-label="Close"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {project.summary}
            </p>

            {project.details.length > 0 && (
              <div className="mt-6">
                <h4 className="project-dialog-heading">Overview</h4>
                <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                  {project.details.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            )}

            {project.keyFeatures.length > 0 && (
              <div className="mt-6">
                <h4 className="project-dialog-heading">Key features</h4>
                <ul className="mt-2 space-y-2">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.technologies.length > 0 && (
              <div className="mt-6">
                <h4 className="project-dialog-heading">Tech stack</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => {
                    const icon = techIconUrl(tech);
                    return (
                      <li
                        key={tech}
                        className="project-tag flex items-center gap-1.5"
                      >
                        {icon && (
                          <img
                            src={icon}
                            alt=""
                            className={`h-3.5 w-3.5 ${isDarkLogo(icon) ? "logo-mono" : ""}`}
                            loading="lazy"
                            onError={(e) =>
                              (e.currentTarget.style.display = "none")
                            }
                          />
                        )}
                        {tech}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {(project.liveUrl ||
              project.clientRepoUrl ||
              project.serverRepoUrl) && (
              <div className="mt-7 flex flex-wrap gap-2 border-t border-overlay-2 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid"
                  >
                    Visit live site
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                )}
                {project.clientRepoUrl && (
                  <a
                    href={project.clientRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <GithubIcon className="h-4 w-4" />
                    {project.serverRepoUrl ? "Client code" : "Code"}
                  </a>
                )}
                {project.serverRepoUrl && (
                  <a
                    href={project.serverRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <GithubIcon className="h-4 w-4" />
                    {project.clientRepoUrl ? "Server code" : "Code"}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
}

/* --------------------------------------------------------------- gallery */

function GalleryDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const images = useMemo(
    () => (project ? projectImages(project) : []),
    [project],
  );
  const [index, setIndex] = useState(0);
  const [openedFor, setOpenedFor] = useState<Project | null>(null);
  const count = images.length;

  // Start from the first image each time a different gallery opens.
  if (openedFor !== project) {
    setOpenedFor(project);
    setIndex(0);
  }

  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + count) % count),
    [count],
  );

  useEffect(() => {
    if (!project || count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [project, count, step]);

  const current = images[Math.min(index, count - 1)];

  return (
    <Dialog
      open={project !== null && count > 0}
      onClose={onClose}
      label={`${project?.title ?? ""} gallery`}
      className="max-w-5xl"
    >
      {project && current && (
        <div>
          <div className="mb-3 flex items-center justify-between gap-4 text-white">
            <p className="truncate text-sm font-semibold">{project.title}</p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-white/70">
                {index + 1} / {count}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="gallery-ctrl"
                aria-label="Close gallery"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-black/40">
            <Image
              key={current}
              src={current}
              alt={`${project.title}: image ${index + 1} of ${count}`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="gallery-ctrl absolute left-3 top-1/2 -translate-y-1/2"
                  aria-label="Previous image"
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="gallery-ctrl absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label="Next image"
                >
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {count > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {images.map((url, i) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === index}
                  className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-md border-2 transition ${
                    i === index
                      ? "border-mint"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={url}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </Dialog>
  );
}
