import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const words = ["Great", "Creative", "Fun", "Beautiful"];

export const AnimatedWordCycling = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showGlitch, setShowGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      // Start glitch effect
      setShowGlitch(true);

      setTimeout(() => {
        // Change word after glitch effect
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setShowGlitch(false);
      }, 300); // Glitch duration
    }, 5000); // 5 seconds interval

    return () => clearInterval(interval);
  }, []);

  const currentWord = words[currentWordIndex];

  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="text-2xl md:text-3xl lg:text-4xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0"
    >
      We Make{" "}
      <span className="relative inline-block">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentWord}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: showGlitch ? [1, 1.02, 0.98, 1] : 1,
              x: showGlitch ? [0, 2, -2, 1, -1, 0] : 0,
            }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: showGlitch ? 0.3 : 0.5,
              repeat: showGlitch ? 3 : 0,
            }}
            className={`text-transparent bg-clip-text bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] font-bold ${
              showGlitch ? "animate-glitch" : ""
            }`}
            style={{
              backgroundSize: "200% 100%",
              animation: !showGlitch
                ? "shimmer 3s ease-in-out infinite"
                : undefined,
            }}
          >
            {currentWord}
          </motion.span>
        </AnimatePresence>

        {/* Glitch overlay effects */}
        {showGlitch && (
          <>
            <motion.span
              className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] font-bold opacity-70"
              style={{
                transform: "translateX(2px)",
                filter: "hue-rotate(90deg)",
              }}
            >
              {currentWord}
            </motion.span>
            <motion.span
              className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] font-bold opacity-70"
              style={{
                transform: "translateX(-2px)",
                filter: "hue-rotate(-90deg)",
              }}
            >
              {currentWord}
            </motion.span>
          </>
        )}
      </span>{" "}
      Games
    </motion.h2>
  );
};
