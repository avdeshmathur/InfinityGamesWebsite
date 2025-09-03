import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const words = [
  "Experienced",
  "Loved", 
  "Lived",
  "Mastered",
  "Remembered",
  "Discovered",
];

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
      className="text-5xl md:text-7xl lg:text-8xl text-white pt-8 md:pt-0 pl-0 lg:pl-8 mb-16 lg:mb-8 max-w-3xl mx-auto lg:mx-0 font-extrabold flex flex-col items-center lg:items-start leading-tight"
    >
      {/* Line 1 - Built */}
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="block"
      >
        Built
      </motion.span>

      {/* Line 2 - to Be */}
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="block"
      >
        to Be
      </motion.span>

      {/* Line 3 - Cycling words */}
      <span className="relative inline-block">
        <AnimatePresence mode="wait">
          <motion.span
            key={words[currentWordIndex]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] font-extrabold block"
            style={{ backgroundSize: "200% 100%", animation: "shimmer 3s ease-in-out infinite" }}
          >
            {words[currentWordIndex]}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.h2>
  );
};
