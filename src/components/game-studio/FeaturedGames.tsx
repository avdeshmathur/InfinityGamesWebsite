import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Calendar,
  Monitor,
  Smartphone,
  Gamepad,
} from "lucide-react";
import { featuredGames } from "@/data/games";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  hoverScale,
  hoverGlow,
} from "@/lib/animations";

const platformIcons = {
  PC: Monitor,
  "PlayStation 5": Gamepad,
  "Xbox Series X": Gamepad,
  "Nintendo Switch": Gamepad,
  Mobile: Smartphone,
  Mac: Monitor,
};

const statusColors = {
  released: "bg-green-500/20 text-green-400 border-green-500/30",
  development: "bg-[#D4C37D]/20 text-[#D4C37D] border-[#D4C37D]/30",
  "coming-soon": "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const statusLabels = {
  released: "Available Now",
  development: "In Development",
  "coming-soon": "Coming Soon",
};

export const FeaturedGames = () => {
  return (
    <section
      id="games"
      className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative scroll-mt-16"
    >
      {/* Infinity pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-[#D4C37D] text-8xl">∞</div>
        <div className="absolute bottom-20 right-20 text-[#D4C37D] text-6xl rotate-45">
          ∞
        </div>
        <div className="absolute top-1/2 left-1/2 text-[#D4C37D] text-9xl transform -translate-x-1/2 -translate-y-1/2 rotate-12">
          ∞
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          {/* Section header */}
          <motion.div variants={staggerItem} className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              Our{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Games
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover premium experiences—each a testament to our passion for immersive, next-gen play.
            </p>
          </motion.div>

          {/* Games grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Smash N Collect */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-white">Smash N Collect</h3>
                <div className="space-y-2">
                  <p className="text-[#D4C37D]">Genre: Arcade</p>
                  <p className="text-gray-400">Platforms: Android • iOS</p>
                  <p className="text-gray-400">Launch: 2024</p>
                </div>
                <p className="text-gray-300">
                  A pulse-quickening smash-'em-up where every hit unlocks a cascade of rewards—engineered for addictive, joy-driven moments.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">Instant Gratification</span>
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">Dynamic Power-Ups</span>
                </div>
              </div>
            </motion.div>

            {/* Hop Jam */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-white">Hop Jam</h3>
                <div className="space-y-2">
                  <p className="text-[#D4C37D]">Genre: Rhythm-Platformer</p>
                  <p className="text-gray-400">Platforms: Android • iOS</p>
                  <p className="text-gray-400">Launch: 2024</p>
                </div>
                <p className="text-gray-300">
                  A beat-perfect adventure that fuses music and motion—dive into a vibrant world where your every hop syncs with the soundtrack.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">Musical Mastery</span>
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">Seamless Level Flow</span>
                </div>
              </div>
            </motion.div>

            {/* Neon City Racers */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-white">Neon City Racers</h3>
                <div className="space-y-2">
                  <p className="text-[#D4C37D]">Genre: Racing</p>
                  <p className="text-gray-400">Platforms: PC • PS5 • Xbox Series X</p>
                  <p className="text-gray-400">Launch: 2025</p>
                </div>
                <p className="text-gray-300">
                  Strap in for high-voltage races through cyberpunk sprawl—customize your ride, outsmart dynamic weather, rule the neon streets.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">60+ Elite Vehicles</span>
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">Adaptive Environments</span>
                </div>
              </div>
            </motion.div>

            {/* Mystic Legends */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-white">Mystic Legends</h3>
                <div className="space-y-2">
                  <p className="text-[#D4C37D]">Genre: Strategy RPG</p>
                  <p className="text-gray-400">Platforms: PC • Mobile • Switch</p>
                  <p className="text-gray-400">Launch: 2023</p>
                </div>
                <p className="text-gray-300">
                  Command mythical armies in a gorgeously hand-crafted realm—master turn-based tactics, collect legendary creatures, forge your legacy.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">Deep Tactical Combat</span>
                  <span className="px-3 py-1 bg-[#D4C37D]/10 text-[#D4C37D] rounded-full text-sm">Epic Creature Compendium</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* View all games button */}
          <motion.div variants={staggerItem} className="text-center">
            <motion.div whileHover={hoverScale} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10 px-8 py-3"
              >
                View All Games
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
