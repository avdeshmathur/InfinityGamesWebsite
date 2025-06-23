import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const words = ["Great", "Creative", "Fun", "Beautiful"];

export const AnimatedWordCycling = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [showGlitch, setShowGlitch] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    let typingTimer: NodeJS.Timeout;
    let deletingTimer: NodeJS.Timeout;

    if (isTyping) {
      if (displayText !== word) {
        typingTimer = setTimeout(() => {
          setDisplayText(word.slice(0, displayText.length + 1));
        }, 150); // Typing speed
      } else {
        // Start glitch effect before erasing
        setTimeout(() => {
          setShowGlitch(true);
          setTimeout(() => {
            setShowGlitch(false);
            setIsTyping(false);
          }, 300); // Glitch duration
        }, 1500); // Wait before glitch
      }
    } else {
      if (displayText !== "") {
        deletingTimer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 100); // Deleting speed
      } else {
        setIsTyping(true);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => {
      clearTimeout(typingTimer);
      clearTimeout(deletingTimer);
    };
  }, [currentWordIndex, displayText, isTyping]);

  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="text-8xl md:text-8xl lg:text-8xl text-gray-300 pt-20 lg:pt-8 mb-16 lg:mb-8 max-w-3xl pl-4 md:pl-6 lg:pl-12 font-bold flex flex-col items-start gap-2"
    >
      <span className="block">We Make</span>
      <span className="relative inline-block">
        <motion.span
          animate={{
            opacity: 1,
            scale: showGlitch ? [1, 1.02, 0.98, 1] : 1,
            x: showGlitch ? [0, 2, -2, 1, -1, 0] : 0,
          }}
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
          {displayText}
          {!showGlitch && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="inline-block ml-1"
            >
              |
            </motion.span>
          )}
        </motion.span>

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
              {displayText}
            </motion.span>
            <motion.span
              className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] font-bold opacity-70"
              style={{
                transform: "translateX(-2px)",
                filter: "hue-rotate(-90deg)",
              }}
            >
              {displayText}
            </motion.span>
          </>
        )}
      </span>
      <span className="block">Games</span>
    </motion.h2>
  );
};
