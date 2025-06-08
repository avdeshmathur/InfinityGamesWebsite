import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Star, Crown } from "lucide-react";
import {
  fadeInUp,
  textReveal,
  floating,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";
import { ParticleSystem } from "./ParticleSystem";
import { AnimatedCounter } from "./AnimatedCounter";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden pt-16"
    >
      {/* Particle System */}
      <ParticleSystem />

      {/* Enhanced animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-[#D4C37D]/20 rounded-full blur-xl"
          animate={floating}
        />
        <motion.div
          className="absolute bottom-40 right-32 w-24 h-24 bg-[#D4C37D]/25 rounded-full blur-xl"
          animate={{
            ...floating,
            transition: { ...floating.transition, delay: 1 },
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-40 h-40 bg-[#D4C37D]/10 rounded-full blur-2xl"
          animate={{
            ...floating,
            transition: { ...floating.transition, delay: 2 },
          }}
        />

        {/* Premium golden orbs */}
        <motion.div
          className="absolute top-32 right-1/4 w-20 h-20 bg-gradient-to-r from-[#D4C37D]/30 to-[#B8A65C]/30 rounded-full blur-lg"
          animate={{
            y: [-15, 25, -15],
            x: [10, -10, 10],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />

        <motion.div
          className="absolute bottom-1/3 left-1/4 w-16 h-16 bg-gradient-to-r from-[#D4C37D]/25 to-[#F5E6A3]/25 rounded-full blur-lg"
          animate={{
            rotate: [0, 360],
            scale: [0.8, 1.5, 0.8],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Floating premium icons */}
        <motion.div
          className="absolute top-1/4 right-20 text-[#D4C37D]/20"
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Crown className="w-16 h-16" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 left-16 text-[#D4C37D]/20"
          animate={{
            y: [20, -20, 20],
            rotate: [0, -15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <Star className="w-12 h-12" />
        </motion.div>

        {/* Infinity symbols floating */}
        <motion.div
          className="absolute top-1/3 left-1/5 text-[#D4C37D]/15 text-6xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ∞
        </motion.div>
      </div>

      {/* Premium grid pattern overlay */}
      <div
        className={
          'absolute inset-0 bg-[url(\'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23D4C37D" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')] opacity-30'
        }
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Logo exactly matching your design */}
          <motion.div
            variants={staggerItem}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <motion.div
                className="w-32 h-32 flex items-center justify-center shadow-2xl shadow-[#D4C37D]/30 relative"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: "#D4C37D",
                  borderRadius: "28px",
                  boxShadow:
                    "0 12px 40px rgba(212, 195, 125, 0.4), inset 0 1px 3px rgba(255,255,255,0.2), 0 4px 8px rgba(0,0,0,0.1)",
                }}
              >
                {/* Perfect infinity symbol matching your logo */}
                <motion.div
                  className="relative"
                  whileHover={{
                    scale: 1.05,
                    filter: "drop-shadow(0 0 15px rgba(255,255,255,0.4))",
                  }}
                >
                  {/* Custom infinity shape matching your design */}
                  <div className="relative w-20 h-10">
                    {/* Left circle */}
                    <div
                      className="absolute left-0 top-0 w-10 h-10 bg-white rounded-full shadow-md"
                      style={{
                        boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                      }}
                    >
                      {/* Left inner hole */}
                      <div
                        className="absolute top-1/2 left-1/2 w-2 h-3 rounded-full transform -translate-x-1/2 -translate-y-1/2 rotate-[-20deg]"
                        style={{ background: "#D4C37D" }}
                      />
                    </div>

                    {/* Right circle */}
                    <div
                      className="absolute right-0 top-0 w-10 h-10 bg-white rounded-full shadow-md"
                      style={{
                        boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                      }}
                    >
                      {/* Right inner hole */}
                      <div
                        className="absolute top-1/2 left-1/2 w-2 h-3 rounded-full transform -translate-x-1/2 -translate-y-1/2 rotate-[20deg]"
                        style={{ background: "#D4C37D" }}
                      />
                    </div>

                    {/* Center connection */}
                    <div
                      className="absolute top-1/2 left-1/2 w-2 h-4 bg-white transform -translate-x-1/2 -translate-y-1/2"
                      style={{
                        clipPath:
                          "polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)",
                      }}
                    />
                  </div>
                </motion.div>

                {/* Subtle highlight effect */}
                <motion.div
                  className="absolute top-4 left-4 right-4 h-8 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-2xl"
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>

              <motion.div
                className="absolute -inset-8 bg-gradient-to-r from-[#D4C37D]/50 to-[#F5E6A3]/50 rounded-3xl blur-xl opacity-50"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.7, 0.3],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Orbiting elements */}
              <motion.div
                className="absolute -inset-12"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="relative w-full h-full">
                  <div className="absolute top-0 left-1/2 w-3 h-3 bg-[#D4C37D] rounded-full -translate-x-1/2" />
                  <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-[#D4C37D] rounded-full -translate-x-1/2" />
                  <div className="absolute left-0 top-1/2 w-3 h-3 bg-[#D4C37D] rounded-full -translate-y-1/2" />
                  <div className="absolute right-0 top-1/2 w-3 h-3 bg-[#D4C37D] rounded-full -translate-y-1/2" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Enhanced main title */}
          <motion.div variants={staggerItem} className="space-y-4">
            <motion.h1
              variants={textReveal}
              className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-tight"
            >
              <span className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent relative">
                Infinity Games
                <motion.div
                  className="absolute -inset-2 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 blur-2xl"
                  animate={{
                    opacity: [0, 0.5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </span>
              <br />
              <span className="text-white">Studio</span>
            </motion.h1>

            <motion.p
              variants={textReveal}
              className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Crafting{" "}
              <span className="text-[#D4C37D] font-semibold">
                infinite possibilities
              </span>{" "}
              in gaming experiences that push the boundaries of interactive
              entertainment. Where creativity meets cutting-edge technology.
            </motion.p>
          </motion.div>

          {/* Enhanced call-to-action button */}
          <motion.div variants={staggerItem} className="flex justify-center">
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 60px rgba(212, 195, 125, 0.6)",
              }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0 px-12 py-6 text-xl font-bold shadow-2xl shadow-[#D4C37D]/25 relative z-10"
              >
                Explore Our Games
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-[#D4C37D]/30 to-[#F5E6A3]/30 rounded-2xl blur-xl"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.3, 0.8, 0.3],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </motion.div>

          {/* Enhanced stats with animated counters */}
          <motion.div
            variants={staggerItem}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 max-w-4xl mx-auto"
          >
            <motion.div
              className="text-center relative group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/10 to-[#F5E6A3]/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 p-6 rounded-xl border border-[#D4C37D]/20 backdrop-blur-sm">
                <div className="mb-2">
                  <AnimatedCounter endValue={50} suffix="M+" duration={2.5} />
                </div>
                <div className="text-gray-400">Players Worldwide</div>
              </div>
            </motion.div>

            <motion.div
              className="text-center relative group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/10 to-[#F5E6A3]/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 p-6 rounded-xl border border-[#D4C37D]/20 backdrop-blur-sm">
                <div className="mb-2">
                  <AnimatedCounter endValue={25} suffix="+" duration={2} />
                </div>
                <div className="text-gray-400">Award-Winning Games</div>
              </div>
            </motion.div>

            <motion.div
              className="text-center relative group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/10 to-[#F5E6A3]/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 p-6 rounded-xl border border-[#D4C37D]/20 backdrop-blur-sm">
                <div className="mb-2">
                  <AnimatedCounter endValue={8} suffix="" duration={1.5} />
                </div>
                <div className="text-gray-400">Years of Excellence</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-[#D4C37D]/50 rounded-full flex justify-center relative">
          <motion.div
            className="w-1.5 h-3 bg-[#D4C37D] rounded-full mt-2"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="absolute -inset-2 bg-[#D4C37D]/20 rounded-full blur-sm animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
};
