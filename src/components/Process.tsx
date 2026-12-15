import type { Process as ProcessContent } from "@/lib/types";
import { isDarkLogo, techIconSlug, techIconUrl } from "@/lib/techIcon";
import { TargetIcon, ZapIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Process({ process }: { process: ProcessContent }) {
  const steps = process.steps.filter((s) => s.title.trim());
  const tools = process.tools.filter(Boolean);

  return (
    <section id="process" className="section">
      <div className="container">
        {/* Pitch: text on the left, the stack on the right */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center lg:gap-16">
          <Reveal>
            {process.badge && (
              <span className="process-badge">
                <ZapIcon className="h-3.5 w-3.5" />
                {process.badge}
              </span>
            )}
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-text sm:text-5xl">{process.title}</h2>
            {process.question && (
              <p className="mt-4 max-w-2xl text-lg font-semibold leading-snug text-text sm:text-xl">
                {process.question} {process.answer && <strong className="process-answer">{process.answer}</strong>}
              </p>
            )}
            {process.intro && (
              <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{process.intro}</p>
            )}
          </Reveal>

          {tools.length > 0 && (
            <Reveal delay={100}>
              <div className="process-stack">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Stack I ship with</p>
                <ul className="mt-4 grid grid-cols-3 gap-x-3 gap-y-5">
                  {tools.map((tool) => (
                    <li key={tool} className="flex flex-col items-center gap-2 text-center">
                      <ToolLogo name={tool} />
                      <span className="text-[0.7rem] font-medium leading-tight text-muted">{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>

        {/* Steps as ruled columns */}
        {steps.length > 0 && (
          <Reveal>
            {process.stepsTitle && (
              <h3 className="mt-16 max-w-5xl text-3xl font-extrabold leading-[1.05] tracking-tight text-text sm:text-5xl">
                {process.stepsTitle}
              </h3>
            )}
            <ol className="process-steps" style={{ "--steps": steps.length } as React.CSSProperties}>
              {steps.map((step, i) => {
                return (
                  <li key={i} className="process-step">
                    <p className="text-xs font-bold text-muted">Step {i + 1}</p>
                    <h4 className="mt-1.5 font-bold leading-snug text-text">{step.title}</h4>
                    {step.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
                    )}
                  </li>
                );
              })}
            </ol>
          </Reveal>
        )}

        {/* What I'd measure */}
        {process.measureText && (
          <Reveal>
            <div className="process-measure">
              <TargetIcon className="mt-0.5 h-6 w-6 flex-shrink-0 text-violet" />
              <p className="text-[0.95rem] leading-relaxed text-muted">
                {process.measureTitle && <strong className="font-bold text-text">{process.measureTitle}</strong>}{" "}
                {process.measureText}
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function ToolLogo({ name }: { name: string }) {
  const url = techIconUrl(name);
  return (
    <span className="process-logo">
      {url && (
        // eslint-disable-next-line @next/next/no-img-element -- remote SVG logo, no optimisation needed
        <img
          src={url}
          alt=""
          loading="lazy"
          className={`h-6 w-6 object-contain ${isDarkLogo(techIconSlug(name)) ? "logo-mono" : ""}`}
        />
      )}
    </span>
  );
}
