import { createFileRoute } from "@tanstack/react-router";
import { ScrollProgress, Navbar, Hero } from "@/components/portfolio/Core";
import { About, Skills } from "@/components/portfolio/AboutSkills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications, LeetCode } from "@/components/portfolio/CertsLeetCode";
import { GitHubSection, Experience, Achievements } from "@/components/portfolio/JourneyBlog";
import { Contact, Footer } from "@/components/portfolio/ContactFooter";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <GitHubSection />
        <LeetCode />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
