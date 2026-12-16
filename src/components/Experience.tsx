import Image from "next/image";
import { resolveImageUrl } from "@/lib/assets";
import type { Experience as ExperienceEntry } from "@/lib/types";
import { ArrowUpRightIcon, BriefcaseIcon, CalendarIcon, MapPinIcon } from "./icons";
import { Reveal } from "./Reveal";

type ExperienceProps = {
  experience: ExperienceEntry[];
};

export function Experience({ experience }: ExperienceProps) {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-mint">Experience</p>
              <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-text sm:text-4xl">My journey</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-right">
              Where I&apos;ve been building scalable systems and growing as an engineer.
            </p>
          </header>
        </Reveal>

        <div role="list" className="mt-12">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 80} className="exp-item">
              <div role="listitem" className="exp-row">
                <PeriodPill job={job} />

                <div className="exp-rail" aria-hidden>
                  <span className={`exp-dot ${i === 0 ? "exp-dot-active" : ""}`} />
                </div>

                <JobCard job={job} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PeriodPill({ job }: { job: ExperienceEntry }) {
  const duration = durationLabel(job.period, job.current);

  return (
    <div className="exp-meta">
      <div className="exp-period">
        <CalendarIcon className="h-4 w-4 shrink-0 text-mint" />
        <div className="min-w-0">
          <p className="text-sm font-bold leading-tight text-text">{job.period}</p>
          {duration && <p className="mt-0.5 font-mono text-[0.7rem] text-muted">{duration}</p>}
        </div>
      </div>
    </div>
  );
}

function JobCard({ job }: { job: ExperienceEntry }) {
  const logo = resolveImageUrl(job.logoUrl || null);
  const logoContent = logo ? (
    <Image src={logo} alt={`${job.org} logo`} width={56} height={56} className="h-full w-full object-contain" unoptimized />
  ) : (
    <span className="text-xl font-extrabold text-text">{job.org.charAt(0).toUpperCase()}</span>
  );

  return (
    <article className="exp-card">
      {job.website ? (
        <a href={job.website} target="_blank" rel="noopener noreferrer" className="exp-logo" aria-label={`${job.org} website`}>
          {logoContent}
        </a>
      ) : (
        <div className="exp-logo">{logoContent}</div>
      )}

      <div className="exp-divider" aria-hidden />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-lg font-bold text-text sm:text-xl">{job.role}</h3>
          {job.current && <span className="exp-badge">Current</span>}
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          {job.website ? (
            <a href={job.website} target="_blank" rel="noopener noreferrer" className="exp-org text-base">
              {job.org}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="exp-org text-base">{job.org}</span>
          )}
          {job.place && (
            <>
              <span className="h-3.5 w-px bg-border" aria-hidden />
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-3.5 w-3.5" />
                {job.place}
              </span>
            </>
          )}
        </div>

        {job.companyNote && (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <BriefcaseIcon className="h-3.5 w-3.5" />
              {job.companyNote}
            </span>
          </div>
        )}

        {job.focus && <p className="mt-2 text-sm leading-relaxed text-muted">{job.focus}</p>}

        {job.highlights.length > 0 && (
          <ul className="exp-bullets mt-3">
            {job.highlights.map((point, i) => (
              <li key={i} className="exp-bullet">
                {point}
              </li>
            ))}
          </ul>
        )}

        {(job.technologies.length > 0 || job.links.length > 0) && (
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {job.technologies.length > 0 && (
              <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                {job.technologies.map((tech) => (
                  <li key={tech} className="project-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            )}
            {job.links.length > 0 && (
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 sm:ml-auto sm:justify-end">
                {job.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="exp-link">
                      {link.label}
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const ONGOING = /present|now|current/i;

/** Parses "Jan 2025", "2024", "Present" into a month index (year * 12 + month). */
function parsePoint(text: string, isEnd: boolean): number | null {
  if (ONGOING.test(text)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const year = text.match(/\d{4}/);
  if (!year) return null;
  const lower = text.toLowerCase();
  const monthIdx = MONTHS.findIndex((m) => lower.includes(m));
  const month = monthIdx >= 0 ? monthIdx : isEnd ? 11 : 0;
  return Number(year[0]) * 12 + month;
}

/** "Jan 2025 — Present" → "1+ yr", "2022 – 2024" → "2 yrs". Null if unparseable. */
function durationLabel(period: string, current: boolean): string | null {
  const parts = period.split(/\s*[–—-]\s*|\s+to\s+/i).filter(Boolean);
  if (parts.length !== 2) return null;

  const ongoing = current || ONGOING.test(parts[1]);
  const yearOnly = !MONTHS.some((m) => period.toLowerCase().includes(m));

  let years: number;
  let remainder: boolean;
  if (yearOnly) {
    const a = parts[0].match(/\d{4}/)?.[0];
    const b = ongoing ? String(new Date().getFullYear()) : parts[1].match(/\d{4}/)?.[0];
    if (!a || !b || Number(b) < Number(a)) return null;
    years = Number(b) - Number(a);
    remainder = ongoing;
    if (years === 0) return ongoing ? "< 1 yr" : "1 yr";
  } else {
    const start = parsePoint(parts[0], false);
    const end = parsePoint(parts[1], true);
    if (start === null || end === null || end < start) return null;
    const months = end - start + 1;
    if (months < 12) return `${months} mo${months === 1 ? "" : "s"}`;
    years = Math.floor(months / 12);
    remainder = months % 12 > 0 || ongoing;
  }

  return `${years}${remainder ? "+" : ""} yr${years === 1 ? "" : "s"}`;
}
