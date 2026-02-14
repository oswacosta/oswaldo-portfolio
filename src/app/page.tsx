import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { TechStackSection } from "@/components/portfolio/tech-stack-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { Footer } from "@/components/portfolio/footer";
import { FadeIn } from "@/components/portfolio/fade-in";

export default function Home() {
  return (
    <div className="bg-background text-foreground font-body">
      <HeroSection />
      <main className="container mx-auto px-4 md:px-6 space-y-24 md:space-y-32 pb-24 md:pb-32">
        <FadeIn>
          <AboutSection />
        </FadeIn>
        <FadeIn>
          <ProjectsSection />
        </FadeIn>
        <FadeIn>
          <TechStackSection />
        </FadeIn>
      </main>
      <FadeIn>
        <Footer />
      </FadeIn>
    </div>
  );
}
