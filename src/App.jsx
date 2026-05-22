import { HeroSection } from "./components/HeroSection";
import { MarqueeSection } from "./components/MarqueeSection";
import { AboutSection } from "./components/AboutSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { FooterSection } from "./components/FooterSection";

function App() {
  return (
    <main className="w-full min-h-screen bg-[#0C0C0C] overflow-x-clip text-[#D7E2EA]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <FooterSection />
    </main>
  );
}

export default App;
