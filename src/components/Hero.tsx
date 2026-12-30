import Image from "next/image";
import { resolveImageUrl, resolveResumeUrl } from "@/lib/assets";
import type { Social } from "@/lib/socials";
import type { Highlight, Profile } from "@/lib/types";
import { DownloadIcon, MailIcon, MapPinIcon } from "./icons";
import { Reveal } from "./Reveal";

type HeroProps = {
  profile: Profile;
  highlights: Highlight[];
  socials: Social[];
};

export function Hero({ profile, highlights, socials }: HeroProps) {
  const photo = resolveImageUrl(profile.avatarUrl);
  const resume = resolveResumeUrl(profile.resumeUrl);
  const initial = profile.name.trim().charAt(0).toUpperCase() || "?";
  const intro = profile.bio[0];

  return (
    <section id="hero" className="section hero-section relative overflow-hidden">
      <div className="glow-violet" />

      <div className="container relative">
        {/* Photo + name + role line */}
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <div className="hero-avatar">
              {photo ? (
                <Image
                  src={photo}
                  alt={profile.name}
                  width={128}
                  height={128}
                  priority
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-mono text-4xl text-muted">{initial}</span>
              )}
            </div>

            <div className="min-w-0">
              <h1 className="text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-text sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-base leading-snug text-muted sm:text-xl">
                {profile.tagline}
                {profile.company && (
                  <>
                    {" at "}
                    <span className="font-semibold text-text">{profile.company}</span>
                  </>
                )}
                {profile.careerGoal && (
                  <>
                    <span aria-hidden className="mx-2 text-mint">
                      →
                    </span>
                    <span className="text-text">{profile.careerGoal}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          {profile.punchline && (
            <p className="mt-8 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl">
              {profile.punchline}
            </p>
          )}

          {intro && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.05rem]">{intro}</p>
          )}
        </Reveal>

        {/* Achievement highlights */}
        {highlights.length > 0 && (
          <Reveal delay={100}>
            <ul className="hero-highlights mt-10">
              {highlights.map((item) => (
                <li key={item.id} className="hero-highlight">
                  <p className="font-semibold leading-snug text-text">{item.title}</p>
                  {item.detail && <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.detail}</p>}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {/* Actions + availability */}
        <Reveal delay={180}>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="btn-solid">
                  <MailIcon className="h-4 w-4" />
                  Email me about a role
                </a>
              )}
              {resume && (
                <a href={resume} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <DownloadIcon className="h-4 w-4" />
                  Download CV
                </a>
              )}
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-text-link"
                >
                  {s.label}
                </a>
              ))}
            </div>

            {(profile.location || profile.availability) && (
              <div className="max-w-md text-sm leading-relaxed text-muted">
                {profile.location && (
                  <p className="flex items-center gap-1.5 font-medium text-text">
                    <MapPinIcon className="h-4 w-4 text-mint" />
                    {profile.location}
                  </p>
                )}
                {profile.availability && <p className="mt-1">{profile.availability}</p>}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
