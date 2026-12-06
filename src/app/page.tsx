import { AtmosphericBackdrop } from "@/components/animations/AtmosphericBackdrop";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { PortfolioMotionController } from "@/components/animations/PortfolioMotionController";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { FooterSection } from "@/components/layout/FooterSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <PortfolioMotionController>
        <div className="relative min-h-dvh w-full overflow-x-clip">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <AtmosphericBackdrop />
          <Navbar />
          <main id="main-content">
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
          </main>
          <FooterSection />
        </div>
      </PortfolioMotionController>
    </SmoothScrollProvider>
  );
}
