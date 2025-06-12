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

// Simplified floating component with optimized animations
const FloatingElement = ({
  children,
  delay = 0,
  duration = 20,
  className = "",
  complex = false,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  complex?: boolean;
}) => (
  <motion.div
    className={`absolute ${className}`}
    animate={
      complex
        ? {
            y: [0, -30, 15, -20, 0],
            x: [0, 20, -15, 10, 0],
            rotate: [0, 180, 270, 90, 360],
            scale: [1, 1.2, 0.9, 1.1, 1],
          }
        : {
            y: [-15, 15, -15],
            rotate: [0, 10, 0],
            scale: [1, 1.05, 1],
          }
    }
    transition={{
      duration,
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
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden pt-16"
    >
      {/* Optimized Particle System */}
      <ParticleSystem />

      {/* Premium animated background elements */}
      <div className="absolute inset-0">
        {/* Optimized golden orbs */}
        <motion.div
          className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-[#D4C37D]/25 to-[#F5E6A3]/25 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.4, 1.2, 1.6, 1],
            opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
            x: [0, 20, -15, 30, 0],
            y: [0, -20, 10, -25, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-40 right-32 w-32 h-32 bg-gradient-to-r from-[#F5E6A3]/30 to-[#D4C37D]/30 rounded-full blur-xl"
          animate={{
            scale: [1.1, 0.9, 1.3, 0.8, 1.1],
            opacity: [0.3, 0.7, 0.4, 0.8, 0.3],
            x: [-15, 20, -10, 25, -15],
            y: [15, -25, 20, -30, 15],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Optimized floating icons */}
        <FloatingElement
          className="top-1/4 right-20 text-[#D4C37D]/20"
          complex
          duration={20}
        >
          <Crown className="w-16 h-16" />
        </FloatingElement>

        <FloatingElement
          className="bottom-1/4 left-16 text-[#F5E6A3]/20"
          complex
          duration={22}
          delay={2}
        >
          <Gem className="w-14 h-14" />
        </FloatingElement>

        <FloatingElement
          className="top-1/3 left-1/5 text-[#D4C37D]/15"
          complex
          duration={24}
          delay={1}
        >
          <Atom className="w-16 h-16" />
        </FloatingElement>

        <FloatingElement
          className="bottom-1/3 right-1/5 text-[#F5E6A3]/25"
          complex
          duration={20}
          delay={3}
        >
          <Sparkles className="w-12 h-12" />
        </FloatingElement>

        {/* Optimized infinity symbol */}
        <motion.div
          className="absolute top-1/3 left-1/5 text-[#D4C37D]/15 text-7xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 0.9, 1.1, 1],
            opacity: [0.15, 0.4, 0.25, 0.5, 0.15],
            x: [0, 30, -20, 25, 0],
            y: [0, -25, 15, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ∞
        </motion.div>

        {/* Optimized geometric shapes */}
        <motion.div
          className="absolute top-1/2 left-1/6 w-20 h-20 border-2 border-[#D4C37D]/30 rounded-full"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 left-1/3 w-16 h-16 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20"
          style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
          animate={{
            rotate: [0, -360],
            scale: [1, 1.4, 1],
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* Optimized grid pattern overlay */}
      <div
        className={
          'absolute inset-0 bg-[url(\'data:image/svg+xml,%3Csvg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23D4C37D" fill-opacity="0.05"%3E%3Cpath d="M40 40v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM10 40v-4H8v4H4v2h4v4h2v-4h4v-2h-4zM10 10V6H8v4H4v2h4v4h2v-4h4v-2h-4z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')] opacity-20'
        }
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Optimized main title */}
          <motion.div variants={staggerItem} className="space-y-6">
            <motion.h1
              variants={textReveal}
              className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-tight relative"
            >
              <motion.span
                className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent relative inline-block"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                We Build
                <motion.div
                  className="absolute -inset-3 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 blur-2xl"
                  animate={{
                    opacity: [0, 0.3, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.span>
              <br />
              <motion.span
                className="text-white relative"
                animate={{
                  textShadow: [
                    "0 0 15px rgba(212, 195, 125, 0.3)",
                    "0 0 30px rgba(212, 195, 125, 0.4)",
                    "0 0 15px rgba(212, 195, 125, 0.3)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Great Games
              </motion.span>
            </motion.h1>

            {/* Optimized text section */}
            <motion.p
              variants={textReveal}
              className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Crafting{" "}
              <span className="text-[#D4C37D] font-semibold relative inline-block">
                infinite possibilities
                <motion.span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4C37D] block"
                  animate={{
                    scaleX: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </span>{" "}
              in gaming experiences that push the boundaries of interactive
              entertainment. Where creativity meets cutting-edge technology.
            </motion.p>
          </motion.div>

          {/* Optimized call-to-action button */}
          <motion.div variants={staggerItem} className="flex justify-center">
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(212, 195, 125, 0.25)",
              }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0 px-10 py-5 text-lg font-bold shadow-lg shadow-[#D4C37D]/15 relative z-10 overflow-hidden"
                onClick={() => {
                  const gamesSection = document.getElementById("games");
                  if (gamesSection) {
                    const headerOffset = 100;
                    const elementPosition = gamesSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                      top: Math.max(0, offsetPosition),
                      behavior: "smooth"
                    });
                  }
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <span className="relative z-10">Explore Our Games</span>
                <ArrowRight className="ml-3 w-5 h-5 relative z-10" />
              </Button>
              <motion.div className="absolute -inset-1 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </motion.div>

          {/* Optimized stats section */}
          <motion.div
            variants={staggerItem}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 max-w-4xl mx-auto"
          >
            <motion.div
              className="text-center relative group"
              whileHover={{ scale: 1.03, y: -3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/15 to-[#F5E6A3]/15 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30">
                <motion.div
                  className="mb-3"
                  animate={{
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Users className="w-7 h-7 text-[#D4C37D] mx-auto" />
                </motion.div>
                <div className="mb-2">
                  <AnimatedCounter endValue={50} suffix="M+" duration={2} />
                </div>
                <div className="text-gray-400 text-sm">Players Worldwide</div>
              </div>
            </motion.div>

            <motion.div
              className="text-center relative group"
              whileHover={{ scale: 1.03, y: -3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/15 to-[#F5E6A3]/15 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30">
                <motion.div
                  className="mb-3"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                >
                  <Crown className="w-7 h-7 text-[#D4C37D] mx-auto" />
                </motion.div>
                <div className="mb-2">
                  <AnimatedCounter endValue={25} suffix="+" duration={1.5} />
                </div>
                <div className="text-gray-400 text-sm">Award-Winning Games</div>
              </div>
            </motion.div>

            <motion.div
              className="text-center relative group"
              whileHover={{ scale: 1.03, y: -3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/15 to-[#F5E6A3]/15 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 p-6 rounded-2xl border border-[#D4C37D]/20 backdrop-blur-sm bg-slate-900/30">
                <motion.div
                  className="mb-3"
                  animate={{
                    y: [-2, 2, -2],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }}
                >
                  <Star className="w-7 h-7 text-[#D4C37D] mx-auto" />
                </motion.div>
                <div className="mb-2">
                  <AnimatedCounter endValue={8} suffix="" duration={1} />
                </div>
                <div className="text-gray-400 text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Optimized scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-7 h-10 border-2 border-[#D4C37D]/50 rounded-full flex justify-center relative backdrop-blur-sm">
          <motion.div
            className="w-2 h-3 bg-[#D4C37D] rounded-full mt-2"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.div
            className="absolute -inset-2 bg-[#D4C37D]/20 rounded-full blur-sm"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};
