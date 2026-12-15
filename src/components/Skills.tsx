import { isDarkLogo, skillIconUrl } from "@/lib/techIcon";
import { groupSkills } from "@/lib/skillCategories";
import type { Skill } from "@/lib/types";
import { Reveal } from "./Reveal";

type SkillsProps = {
  skills: Skill[];
};

export function Skills({ skills }: SkillsProps) {
  if (skills.length === 0) return null;
  const groups = groupSkills(skills);

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">Skills</p>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-text sm:text-5xl">My toolkit</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-right">
              Tools and technologies I reach for when building fast, scalable, production-ready web apps.
            </p>
          </header>
        </Reveal>

        <div>
          {groups.map((group, i) => (
            <Reveal key={group.category} delay={i * 60} className="skill-group">
              <div className="skill-row">
                <h3 className="flex items-baseline gap-2 text-base font-bold text-text">
                  {group.category}
                  <span className="font-mono text-xs font-medium text-muted">{group.skills.length}</span>
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill.id} className="skill-chip">
                      {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG logo, no optimisation needed */}
                      <img
                        src={skillIconUrl(skill.icon)}
                        alt=""
                        width={18}
                        height={18}
                        loading="lazy"
                        className={`h-[18px] w-[18px] object-contain ${isDarkLogo(skill.icon) ? "logo-mono" : ""}`}
                      />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
