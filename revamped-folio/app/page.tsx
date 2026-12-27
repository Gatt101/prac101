import { GITHUB, SITE, socials } from "@/lib/site";
import ContactSection from "./components/contact-section";
import ExperienceSection from "./components/experience-section";
import HeroSection from "./components/hero-section";
import ProjectSection from "./components/project-section";
import TechStackSection from "./components/tech-stack-section";

/** Tells search engines which Gaurav Patil this is. Every fact here is also visible on the page. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Gaurav Patil", alternateName: "gaurav.social" },
    {
      "@type": "ProfilePage",
      url: `${SITE}/`,
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE}/#person`,
        name: "Gaurav Patil",
        alternateName: GITHUB.split("/").pop(),
        url: `${SITE}/`,
        jobTitle: "Agentic AI Engineer",
        description: "AI engineer in Mumbai who builds healthcare agents and OpenDual, an open-source personal agent.",
        address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
        worksFor: { "@type": "Organization", name: "Digital Health Associates" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Vidyavardhini’s College of Engineering and Technology" },
        knowsAbout: ["AI agents", "Large language models", "Retrieval-augmented generation", "LangGraph", "Model Context Protocol"],
        sameAs: socials.filter((s) => s.name !== "OpenDual").map((s) => s.href),
      },
    },
  ],
};

export default function Home() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <ProjectSection />
      <TechStackSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
