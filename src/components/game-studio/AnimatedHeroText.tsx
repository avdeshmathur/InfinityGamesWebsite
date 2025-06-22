import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const animatedWords = ["Great", "Beautiful", "Fun", "Epic", "Creative"];

export const AnimatedHeroText = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % animatedWords.length);
    }, 2500); // Change word every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentWord = animatedWords[currentWordIndex];

  return (
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight"
    >
      {/* "We Make" - white text */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-white"
      >
        We Make
      </motion.div>

      {/* Animated word - soft gold */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative h-[1.2em] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={currentWord}
            initial={{
              opacity: 0,
              y: 50,
              rotateX: -90,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -50,
              rotateX: 90,
              scale: 0.8,
            }}
            transition={{
              duration: 0.6,
              ease: [0.4, 0.0, 0.2, 1],
            }}
            className="absolute inset-0 bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent block"
            style={{
              backgroundSize: "200% 100%",
              animation: "shimmer 3s ease-in-out infinite",
            }}
          >
            {currentWord}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* "Games" - white text */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-white"
      >
        Games
      </motion.div>

      {/* Add shimmer keyframes to global styles */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
    </motion.h1>
  );
};
