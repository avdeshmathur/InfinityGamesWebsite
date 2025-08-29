import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const words = ["Great", "Creative", "Fun", "Beautiful"];

export const AnimatedWordCycling = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2000); // Change word every 2 seconds
    return () => clearTimeout(timer);
  }, [currentWordIndex]);

  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-9xl text-gray-300 pt-24 lg:pt-8 mb-16 lg:mb-8 max-w-3xl mx-auto lg:mx-0 font-bold flex flex-col items-center lg:items-start gap-2"
    >
      <span className="block">We Make</span>
      <span className="relative inline-block">
        <AnimatePresence mode="wait">
          <motion.span
            key={words[currentWordIndex]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] font-bold"
            style={{ backgroundSize: "200% 100%", animation: "shimmer 3s ease-in-out infinite" }}
          >
            {words[currentWordIndex]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="block">Games</span>
    </motion.h2>
  );
};
