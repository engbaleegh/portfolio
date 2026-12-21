import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LangProvider } from "@/components/providers/lang";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { profile, skillGroups } from "@/lib/content";
import { getCachedProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default async function Home() {
  const projects = await getCachedProjects();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name.en,
    jobTitle: "Full Stack Developer",
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressCountry: "SA" },
    sameAs: [profile.linkedin, profile.github],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Ibb University" },
    knowsAbout: skillGroups.flatMap((g) => g.items),
  };

  return (
    <LangProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects projects={projects} />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </LangProvider>
  );
}
