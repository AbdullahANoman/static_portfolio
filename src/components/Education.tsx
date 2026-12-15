import type { Education as EducationEntry } from "@/lib/types";
import { Reveal } from "./Reveal";
import { GraduationCapIcon, MapPinIcon } from "./icons";

type EducationProps = {
  education: EducationEntry | null;
};

export function Education({ education }: EducationProps) {
  if (!education) return null;

  return (
    <section id="education" className="section relative overflow-hidden">
      <div className="container relative">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="section-badge">Academic Background</span>
            <h2 className="section-title mt-4">Education</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              The academic foundation behind my work in software development.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="project-card mx-auto mt-14 flex max-w-2xl flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet/30 bg-violet/10 text-violet">
              <GraduationCapIcon className="h-6 w-6" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs uppercase tracking-wider text-violet">
                {education.period}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-text">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-text/80">{education.school}</p>
              {education.place && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
                  <MapPinIcon className="h-4 w-4" />
                  {education.place}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
