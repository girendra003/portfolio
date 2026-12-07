import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <HeroSection />
        <div className="tech-ribbon" aria-label="Core technologies">
          <div>
            <span>GOLANG</span>
            <i>+</i>
            <span>KAFKA</span>
            <i>+</i>
            <span>POSTGRESQL</span>
            <i>+</i>
            <span>REDIS</span>
            <i>+</i>
            <span>DISTRIBUTED SYSTEMS</span>
            <i>+</i>
            <span>MICROSERVICES</span>
          </div>
        </div>
        <AboutSection />
        <WorkSection />
        <ArchitectureSection />
        <ExpertiseSection />
        <ExperienceSection />
        <PhilosophySection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
