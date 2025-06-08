import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Gamepad2 } from "lucide-react";
import {
  fadeInUp,
  textReveal,
  floating,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl"
          animate={floating}
        />
        <motion.div
          className="absolute bottom-40 right-32 w-24 h-24 bg-blue-500/20 rounded-full blur-xl"
          animate={{
            ...floating,
            transition: { ...floating.transition, delay: 1 },
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-40 h-40 bg-pink-500/10 rounded-full blur-2xl"
          animate={{
            ...floating,
            transition: { ...floating.transition, delay: 2 },
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className={
          'absolute inset-0 bg-[url(\'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')] opacity-30'
        }
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Studio logo/icon */}
          <motion.div
            variants={staggerItem}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <motion.div
                className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <Gamepad2 className="w-12 h-12 text-white" />
              </motion.div>
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-purple-500/50 to-pink-500/50 rounded-3xl blur-xl opacity-50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>

          {/* Main title */}
          <motion.div variants={staggerItem} className="space-y-4">
            <motion.h1
              variants={textReveal}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight"
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Infinity Games
              </span>
              <br />
              <span className="text-white">Studio</span>
            </motion.h1>

            <motion.p
              variants={textReveal}
              className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Crafting immersive gaming experiences that push the boundaries of
              interactive entertainment. Where creativity meets cutting-edge
              technology.
            </motion.p>
          </motion.div>

          {/* Call-to-action buttons */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 px-8 py-6 text-lg font-semibold shadow-2xl shadow-purple-500/25"
              >
                Explore Our Games
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold backdrop-blur-sm"
              >
                <Play className="mr-2 w-5 h-5" />
                Watch Trailer
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats or achievements */}
          <motion.div
            variants={staggerItem}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto"
          >
            <motion.div className="text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-3xl font-bold text-white mb-2">50M+</div>
              <div className="text-gray-400">Players Worldwide</div>
            </motion.div>

            <motion.div className="text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-3xl font-bold text-white mb-2">15</div>
              <div className="text-gray-400">Award-Winning Games</div>
            </motion.div>

            <motion.div className="text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-3xl font-bold text-white mb-2">8</div>
              <div className="text-gray-400">Years of Excellence</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};
