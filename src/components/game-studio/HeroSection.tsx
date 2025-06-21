import { motion } from "framer-motion";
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
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden pt-16"
    >
      {/* Mobile-optimized Particle System */}
      <ParticleSystem />

      {/* Mobile-optimized background elements */}
      <div className="absolute inset-0">
        {/* Simplified golden orbs with reduced animation on mobile */}
        <motion.div
          className="absolute top-20 left-20 w-20 h-20 md:w-40 md:h-40 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-full blur-2xl"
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
          <Crown className="w-16 h-16" />
        </FloatingElement>

        <FloatingElement className="bottom-1/4 left-16 text-[#F5E6A3]/20">
          <Gem className="w-14 h-14" />
        </FloatingElement>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.h1
            variants={textReveal}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
          >
            <span className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent">
              We Build
            </span>
            <br />
            <span className="text-white">Great Games</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto px-4"
          >
            Creating immersive gaming experiences that captivate players and
            push the boundaries of what's possible.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-8 flex justify-center px-4"
          >
            <Button
              size="lg"
              className="bg-[#D4C37D] hover:bg-[#F5E6A3] text-slate-900 text-base md:text-lg"
            >
              View Our Games
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>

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

      {/* Mobile-optimized scroll indicator */}
      <motion.div
        className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2"
        style={{
          willChange: "transform",
          contain: "layout style paint",
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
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
