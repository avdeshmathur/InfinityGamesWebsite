import { HeroSection } from "@/components/game-studio/HeroSection";
import { FeaturedGames } from "@/components/game-studio/FeaturedGames";
import { AboutSection } from "@/components/game-studio/AboutSection";
import { TeamSection } from "@/components/game-studio/TeamSection";
import { ContactSection } from "@/components/game-studio/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      <HeroSection />
      <FeaturedGames />
      <AboutSection />
      <TeamSection />
      <ContactSection />
    </div>
  );
};

export default Index;
