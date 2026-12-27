import ContactSection from "./components/contact-section";
import ExperienceSection from "./components/experience-section";
import HeroSection from "./components/hero-section";
import ProjectSection from "./components/project-section";
import TechStackSection from "./components/tech-stack-section";

export default function Home() {
  return (
    <main id="main">
      <HeroSection />
      <ProjectSection />
      <TechStackSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
