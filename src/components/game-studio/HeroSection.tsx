import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Crown, Gem, Users, Star } from "lucide-react";
import {
  fadeInUp,
  textReveal,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";
import { ParticleSystem } from "./ParticleSystem";
import { AnimatedCounter } from "./AnimatedCounter";
import { AnimatedHeroText } from "./AnimatedHeroText";
import { HeroImages } from "./HeroImages";

// Mobile-optimized floating component
const FloatingElement = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    className={`absolute ${className} hidden md:block`}
    style={{
      willChange: "transform",
      contain: "layout style paint",
    }}
    animate={{
      y: [-10, 10, -10],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    {children}
  </motion.div>
);

export const HeroSection = () => {
  const [currentWord, setCurrentWord] = useState("Great");

  const handleWordChange = (word: string) => {
    setCurrentWord(word);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-black overflow-hidden pt-24 md:pt-24 lg:pt-32"
    >
      {/* Mobile-optimized Particle System */}
      <ParticleSystem />

      {/* Mobile-optimized background elements */}
      <div className="absolute inset-0">
        {/* Simplified golden orbs with reduced animation on mobile */}
        <motion.div
          className="absolute top-20 right-20 w-20 h-20 md:w-40 md:h-40 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-full blur-2xl"
          style={{
            willChange: "transform",
            contain: "layout style paint",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-40 right-32 w-16 h-16 md:w-32 md:h-32 bg-gradient-to-r from-[#F5E6A3]/20 to-[#D4C37D]/20 rounded-full blur-xl"
          style={{
            willChange: "transform",
            contain: "layout style paint",
          }}
          animate={{
            scale: [1.1, 0.9, 1.1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Floating icons - desktop only for performance */}
        <FloatingElement className="top-1/4 right-20 text-[#D4C37D]/20">
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Crown className="w-16 h-16" />
          </motion.div>
        </FloatingElement>

        <FloatingElement className="bottom-1/4 right-16 text-[#F5E6A3]/20">
          <motion.div
            animate={{
              rotate: [0, -360],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <Gem className="w-14 h-14" />
          </motion.div>
        </FloatingElement>

        {/* Additional floating elements for PC/tablet */}
        <motion.div
          className="absolute top-1/3 left-1/4 text-[#D4C37D]/10 hidden lg:block"
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 180, 360],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Star className="w-12 h-12" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 left-1/3 text-[#F5E6A3]/15 hidden lg:block"
          animate={{
            x: [-15, 15, -15],
            rotate: [0, -180, -360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <Users className="w-10 h-10" />
        </motion.div>
      </div>

      {/* Main content - Split layout */}
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <div className="max-w-4xl">
            <AnimatedHeroText onWordChange={handleWordChange} />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="mt-6 text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 max-w-3xl leading-relaxed"
            >
              Creating immersive gaming experiences that captivate players and
              push the boundaries of what's possible.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mt-8 flex justify-start"
            >
              <Button
                size="lg"
                className="bg-[#D4C37D] hover:bg-[#F5E6A3] text-black text-lg md:text-xl px-8 py-4 md:px-10 md:py-5"
              >
                View Our Games
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>

          {/* Right side - Dynamic images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="hidden lg:block h-96 xl:h-[500px]"
          >
            <HeroImages currentWord={currentWord} />
          </motion.div>
        </div>

        {/* Mobile-optimized stats section */}
        <motion.div
          variants={staggerContainer}
          className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto px-4"
        >
          <motion.div
            variants={staggerItem}
            className="text-center relative group"
          >
            <div
              className="relative z-10 p-4 md:p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30"
              style={{
                contain: "layout style paint",
              }}
            >
              <Crown className="w-6 h-6 md:w-7 md:h-7 text-[#D4C37D] mx-auto mb-3" />
              <div className="mb-2">
                <AnimatedCounter endValue={25} suffix="+" duration={1.5} />
              </div>
              <div className="text-gray-400 text-sm md:text-base">
                Award-Winning Games
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="text-center relative group"
          >
            <div
              className="relative z-10 p-4 md:p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30"
              style={{
                contain: "layout style paint",
              }}
            >
              <Users className="w-6 h-6 md:w-7 md:h-7 text-[#D4C37D] mx-auto mb-3" />
              <div className="mb-2">
                <AnimatedCounter
                  endValue={50000000}
                  suffix="+"
                  duration={1.5}
                />
              </div>
              <div className="text-gray-400 text-sm md:text-base">
                Happy Players
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="text-center relative group"
          >
            <div
              className="relative z-10 p-4 md:p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30"
              style={{
                contain: "layout style paint",
              }}
            >
              <Star className="w-6 h-6 md:w-7 md:h-7 text-[#D4C37D] mx-auto mb-3" />
              <div className="mb-2">
                <AnimatedCounter
                  endValue={4.8}
                  suffix="/5"
                  duration={1.5}
                  decimals={1}
                />
              </div>
              <div className="text-gray-400 text-sm md:text-base">
                Average Rating
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Responsive scroll indicator */}
      <motion.div
        className="absolute bottom-8 md:bottom-12 lg:bottom-16 left-1/2 transform -translate-x-1/2"
        style={{
          willChange: "transform",
          contain: "layout style paint",
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="w-6 h-8 md:w-7 md:h-10 border-2 border-[#D4C37D]/50 rounded-full flex justify-center">
          <motion.div
            className="w-1.5 h-2.5 md:w-2 md:h-3 bg-[#D4C37D] rounded-full mt-1.5 md:mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};
