import { createFileRoute } from "@tanstack/react-router";
import {
  ScrollProgress, AnimatedBackground, Navbar, Hero,
} from "@/components/portfolio/Core";
import { About, Skills } from "@/components/portfolio/AboutSkills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications, LeetCode } from "@/components/portfolio/CertsLeetCode";
import { GitHubSection, Experience, Achievements, Blog } from "@/components/portfolio/JourneyBlog";
import { Contact, Footer, Loader } from "@/components/portfolio/ContactFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:image", content: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=630&fit=crop" },
      { name: "twitter:image", content: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=630&fit=crop" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-background text-foreground">
      <Loader />
      <ScrollProgress />
      <AnimatedBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <LeetCode />
        <GitHubSection />
        <Experience />
        <Achievements />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
