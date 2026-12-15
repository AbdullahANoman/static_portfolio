import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { buildSocials } from "@/lib/socials";
import { isSectionVisible, type SectionId } from "@/lib/sections";
import {
  education,
  experience,
  highlights,
  process as processContent,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

export default function Home() {
  const socials = buildSocials(profile);
  const show = (id: SectionId) => isSectionVisible(profile.hiddenSections, id);

  return (
    <div className="flex flex-1 flex-col">
      <Navbar name={profile.name} resumeUrl={profile.resumeUrl} hiddenSections={profile.hiddenSections} />
      <main className="flex-1">
        <Hero profile={profile} highlights={show("highlights") ? highlights : []} socials={socials} />
        {show("process") && processContent && <Process process={processContent} />}
        {show("experience") && <Experience experience={experience} />}
        {show("skills") && <Skills skills={skills} />}
        {show("projects") && <Projects projects={projects} />}
        {show("education") && <Education education={education} />}
      </main>
      <Footer profile={profile} socials={socials} showContact={show("contact")} />
    </div>
  );
}

