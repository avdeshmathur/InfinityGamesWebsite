import { motion } from "framer-motion";
import { Crown, Gem, Users, Star, GamepadIcon, Sparkles } from "lucide-react";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { ParticleSystem } from "./ParticleSystem";
import { AnimatedCounter } from "./AnimatedCounter";
import { AnimatedHeroText } from "./AnimatedHeroText";

// Enhanced floating component with more dynamic animations
const FloatingElement = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    className={`absolute ${className} hidden md:block`}
    style={{
      willChange: "transform",
      contain: "layout style paint",
    }}
    animate={{
      y: [-20, 20, -20],
      rotate: [0, 360],
      scale: [0.8, 1.2, 0.8],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
  >
    {children}
  </motion.div>
);

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-24"
    >
      {/* Enhanced Particle System */}
      <ParticleSystem />

      {/* Dramatic background effects */}
      <div className="absolute inset-0">
        {/* Central radial gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-[#D4C37D]/5 via-transparent to-transparent" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-[#D4C37D]/10 to-[#F5E6A3]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
            x: [-50, 50, -50],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-l from-[#F5E6A3]/15 to-[#D4C37D]/15 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 0.8, 1.2],
            opacity: [0.15, 0.25, 0.15],
            x: [50, -50, 50],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Enhanced floating gaming icons */}
        <FloatingElement className="top-20 left-20 text-[#D4C37D]/30" delay={0}>
          <Crown className="w-12 h-12" />
        </FloatingElement>

        <FloatingElement
          className="top-32 right-32 text-[#F5E6A3]/25"
          delay={1}
        >
          <Gem className="w-10 h-10" />
        </FloatingElement>

        <FloatingElement
          className="bottom-40 left-40 text-[#D4C37D]/20"
          delay={2}
        >
          <GamepadIcon className="w-14 h-14" />
        </FloatingElement>

        <FloatingElement
          className="bottom-60 right-20 text-[#F5E6A3]/30"
          delay={3}
        >
          <Sparkles className="w-8 h-8" />
        </FloatingElement>

        <FloatingElement
          className="top-1/2 left-16 text-[#D4C37D]/15"
          delay={4}
        >
          <Star className="w-16 h-16" />
        </FloatingElement>

        <FloatingElement
          className="top-1/3 right-16 text-[#F5E6A3]/20"
          delay={5}
        >
          <Users className="w-12 h-12" />
        </FloatingElement>

        {/* Additional atmospheric elements */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-conic from-[#D4C37D]/5 via-transparent to-[#F5E6A3]/5 rounded-full"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Main content - Centered layout */}
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-6xl mx-auto">
          {/* Hero Text - Now centered and more prominent */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8 md:mb-12"
          >
            <AnimatedHeroText />
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Crafting immersive digital experiences that push the boundaries of
            <span className="text-[#D4C37D] font-semibold">
              {" "}
              imagination
            </span>{" "}
            and
            <span className="text-[#F5E6A3] font-semibold"> innovation</span>
          </motion.p>

          {/* Call to action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16 md:mb-20"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(212, 195, 125, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] text-black font-bold text-lg rounded-full hover:shadow-2xl transition-all duration-300"
            >
              Explore Our Games
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, borderColor: "#F5E6A3" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-[#D4C37D] text-[#D4C37D] font-bold text-lg rounded-full hover:bg-[#D4C37D]/10 transition-all duration-300"
            >
              Watch Our Story
            </motion.button>
          </motion.div>

          {/* Enhanced stats section with better spacing and design */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto"
          >
            <motion.div variants={staggerItem} className="group">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative p-6 md:p-8 rounded-3xl border border-[#D4C37D]/30 backdrop-blur-lg bg-gradient-to-br from-slate-900/50 to-slate-800/30 hover:border-[#D4C37D]/50 transition-all duration-300"
                style={{
                  contain: "layout style paint",
                }}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#D4C37D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Crown className="w-8 h-8 md:w-10 md:h-10 text-[#D4C37D] mx-auto mb-4" />
                <div className="mb-2 relative z-10">
                  <AnimatedCounter endValue={25} suffix="+" duration={1.5} />
                </div>
                <div className="text-gray-400 text-base md:text-lg font-medium">
                  Award-Winning Games
                </div>
              </motion.div>
            </motion.div>

            <motion.div variants={staggerItem} className="group">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative p-6 md:p-8 rounded-3xl border border-[#D4C37D]/30 backdrop-blur-lg bg-gradient-to-br from-slate-900/50 to-slate-800/30 hover:border-[#D4C37D]/50 transition-all duration-300"
                style={{
                  contain: "layout style paint",
                }}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#D4C37D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Users className="w-8 h-8 md:w-10 md:h-10 text-[#D4C37D] mx-auto mb-4" />
                <div className="mb-2 relative z-10">
                  <AnimatedCounter
                    endValue={50000000}
                    suffix="+"
                    duration={1.5}
                  />
                </div>
                <div className="text-gray-400 text-base md:text-lg font-medium">
                  Happy Players
                </div>
              </motion.div>
            </motion.div>

            <motion.div variants={staggerItem} className="group">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative p-6 md:p-8 rounded-3xl border border-[#D4C37D]/30 backdrop-blur-lg bg-gradient-to-br from-slate-900/50 to-slate-800/30 hover:border-[#D4C37D]/50 transition-all duration-300"
                style={{
                  contain: "layout style paint",
                }}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#D4C37D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Star className="w-8 h-8 md:w-10 md:h-10 text-[#D4C37D] mx-auto mb-4" />
                <div className="mb-2 relative z-10">
                  <AnimatedCounter
                    endValue={4.8}
                    suffix="/5"
                    duration={1.5}
                    decimals={1}
                  />
                </div>
                <div className="text-gray-400 text-base md:text-lg font-medium">
                  Average Rating
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced scroll indicator with glow effect */}
      <motion.div
        className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2"
        style={{
          willChange: "transform",
          contain: "layout style paint",
        }}
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="w-8 h-12 border-2 border-[#D4C37D]/60 rounded-full flex justify-center relative"
          whileHover={{ borderColor: "#F5E6A3", scale: 1.1 }}
        >
          <motion.div
            className="w-2 h-4 bg-gradient-to-b from-[#D4C37D] to-[#F5E6A3] rounded-full mt-2"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-[#D4C37D]/20 blur-sm" />
        </motion.div>
      </motion.div>
    </section>
  );
};
