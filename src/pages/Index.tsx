import { Navigation } from "@/components/game-studio/Navigation";
import { HeroSection } from "@/components/game-studio/HeroSection";
import { InfiniteScroll } from "@/components/game-studio/InfiniteScroll";
import { FeaturedGames } from "@/components/game-studio/FeaturedGames";
import { AboutSection } from "@/components/game-studio/AboutSection";
import { TeamSection } from "@/components/game-studio/TeamSection";
import { ContactSection } from "@/components/game-studio/ContactSection";
import { InfinityPattern } from "@/components/game-studio/InfinityPattern";

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-900 relative">
      {/* Global infinity pattern background */}
      <InfinityPattern />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <div className="relative z-10">
        <HeroSection />
        <InfiniteScroll />
        <FeaturedGames />
        <AboutSection />
        <TeamSection />
        <ContactSection />
      </div>
    </div>
  );
};

export default Index;
