import dynamic from "next/dynamic";
import { ClientEffects } from "@/components/ui/ClientEffects";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { AboutSection } from "@/components/sections/AboutSection";

const SkillsSection = dynamic(() =>
  import("@/components/sections/SkillsSection").then((m) => m.SkillsSection)
);
const ExperienceSection = dynamic(() =>
  import("@/components/sections/ExperienceSection").then(
    (m) => m.ExperienceSection
  )
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const EducationSection = dynamic(() =>
  import("@/components/sections/EducationSection").then(
    (m) => m.EducationSection
  )
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);
const Footer = dynamic(() =>
  import("@/components/layout/Footer").then((m) => m.Footer)
);

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <ClientEffects />
      <Navbar />
      <main id="main-content" className="relative">
        <HeroSection />
        <TechMarquee />
        <AboutSection />
        <div className="section-lazy">
          <SkillsSection />
        </div>
        <div className="section-lazy">
          <ExperienceSection />
        </div>
        <div className="section-lazy">
          <ProjectsSection />
        </div>
        <div className="section-lazy">
          <EducationSection />
        </div>
        <div className="section-lazy">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
