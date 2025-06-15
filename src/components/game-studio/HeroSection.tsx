import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Sparkles,
  Star,
  Crown,
  Gem,
  Atom,
  Users,
} from "lucide-react";
import {
  fadeInUp,
  textReveal,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";
import { ParticleSystem } from "./ParticleSystem";
import { AnimatedCounter } from "./AnimatedCounter";

// Simplified floating component
const FloatingElement = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    className={`absolute ${className}`}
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
      {/* Simplified Particle System */}
      <ParticleSystem />

      {/* Simplified background elements */}
      <div className="absolute inset-0">
        {/* Simplified golden orbs */}
        <motion.div
          className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-full blur-2xl"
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
          className="absolute bottom-40 right-32 w-32 h-32 bg-gradient-to-r from-[#F5E6A3]/20 to-[#D4C37D]/20 rounded-full blur-xl"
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

        {/* Simplified floating icons */}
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
            className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-tight"
          >
            <span className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent">
              We Build
            </span>
            <br />
            <span className="text-white">Great Games</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Creating immersive gaming experiences that captivate players and push the boundaries of what's possible.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-[#D4C37D] hover:bg-[#F5E6A3] text-slate-900"
            >
              View Our Games
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#D4C37D] text-[#D4C37D] hover:bg-[#D4C37D]/10"
            >
              Contact Us
            </Button>
          </motion.div>
        </motion.div>

        {/* Simplified stats section */}
        <motion.div
          variants={staggerContainer}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <motion.div
            variants={staggerItem}
            className="text-center relative group"
          >
            <div className="relative z-10 p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30">
              <Crown className="w-7 h-7 text-[#D4C37D] mx-auto mb-3" />
              <div className="mb-2">
                <AnimatedCounter endValue={25} suffix="+" duration={1.5} />
              </div>
              <div className="text-gray-400 text-sm">Award-Winning Games</div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="text-center relative group"
          >
            <div className="relative z-10 p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30">
              <Users className="w-7 h-7 text-[#D4C37D] mx-auto mb-3" />
              <div className="mb-2">
                <AnimatedCounter endValue={1000000} suffix="+" duration={1.5} />
              </div>
              <div className="text-gray-400 text-sm">Happy Players</div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="text-center relative group"
          >
            <div className="relative z-10 p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30">
              <Star className="w-7 h-7 text-[#D4C37D] mx-auto mb-3" />
              <div className="mb-2">
                <AnimatedCounter endValue={4.8} suffix="/5" duration={1.5} decimals={1} />
              </div>
              <div className="text-gray-400 text-sm">Average Rating</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Simplified scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-7 h-10 border-2 border-[#D4C37D]/50 rounded-full flex justify-center">
          <motion.div
            className="w-2 h-3 bg-[#D4C37D] rounded-full mt-2"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};
