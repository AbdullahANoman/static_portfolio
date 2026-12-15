import { resolveResumeUrl } from "@/lib/assets";
import type { Social } from "@/lib/socials";
import type { Profile } from "@/lib/types";
import { CopyEmailButton } from "./CopyEmailButton";
import { HoursOverlap } from "./HoursOverlap";

type FooterProps = {
  profile: Profile;
  socials: Social[];
  /** The dark "Hiring a …?" call-to-action band; the bottom bar always shows. */
  showContact?: boolean;
};

export function Footer({ profile, socials, showContact = true }: FooterProps) {
  const resumeHref = resolveResumeUrl(profile.resumeUrl);
  const role = profile.tagline.trim();
  const headline = role
    ? `Hiring ${/^[aeiou]/i.test(role) ? "an" : "a"} ${role}?`
    : "Have a role or project in mind?";
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("A role you might fit")}`;
  // Fixed locale and zone so the server and browser render the same string.
  const updated = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(profile.updatedAt));

  return (
    <footer>
      {showContact && (
      <div id="contact" className="footer-cta scroll-mt-24">
        <div className="container grid gap-12 py-20 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-16 lg:py-24">
          <div>
            <h2 className="max-w-xl text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {headline}
            </h2>
            <p className="mt-6 max-w-lg text-base text-white/75">
              Send me a line about the role. I&apos;ll reply with how my work maps to it.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={mailto} className="footer-btn footer-btn-solid">
                Email me about a role
              </a>
              {resumeHref && (
                <a
                  href={resumeHref}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-btn footer-btn-outline"
                >
                  Download CV
                </a>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href={`mailto:${profile.email}`} className="break-all font-semibold text-white">
                {profile.email}
              </a>
              <CopyEmailButton email={profile.email} />
            </div>

            {socials.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <HoursOverlap />
        </div>
      </div>
      )}

      <div className={`container flex flex-col gap-2 py-6 text-sm text-muted ${showContact ? "" : "border-t border-border"} sm:flex-row sm:items-center sm:justify-between`}>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Last updated {updated}</p>
      </div>
    </footer>
  );
}
