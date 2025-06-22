import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const animatedWords = [
  { word: "Great", color: "from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D]" },
  { word: "Beautiful", color: "from-[#FFB6C1] via-[#FFC0CB] to-[#FFB6C1]" },
  { word: "Fun", color: "from-[#00FF00] via-[#32CD32] to-[#00FF00]" },
  { word: "Epic", color: "from-[#FF4500] via-[#FF6347] to-[#FF4500]" },
  { word: "Creative", color: "from-[#8A2BE2] via-[#9370DB] to-[#8A2BE2]" },
];

export const AnimatedHeroText = ({
  onWordChange,
}: {
  onWordChange?: (word: string) => void;
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [showGlitch, setShowGlitch] = useState(false);

  const currentWordData = animatedWords[currentWordIndex];

  useEffect(() => {
    const word = currentWordData.word;
    let currentIndex = 0;
    setIsTyping(true);
    setDisplayText("");

    // Notify parent component about word change
    if (onWordChange) {
      onWordChange(word);
    }

    // Typing animation
    const typingInterval = setInterval(() => {
      if (currentIndex <= word.length) {
        setDisplayText(word.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);

        // Show glitch effect before changing word
        setTimeout(() => {
          setShowGlitch(true);
          setTimeout(() => {
            setShowGlitch(false);
            setCurrentWordIndex((prev) => (prev + 1) % animatedWords.length);
          }, 300);
        }, 1500); // Wait 1.5s before glitch effect
      }
    }, 150); // Typing speed

    return () => clearInterval(typingInterval);
  }, [currentWordIndex, currentWordData.word, onWordChange]);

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
        className="text-white mb-2"
      >
        We Make
      </motion.div>

      {/* Animated word with typing and glitch effect */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative h-[1.2em] overflow-hidden mb-2"
      >
        <motion.span
          className={`absolute inset-0 bg-gradient-to-r ${currentWordData.color} bg-clip-text text-transparent block ${
            showGlitch ? "animate-glitch" : ""
          }`}
          style={{
            backgroundSize: "200% 100%",
            animation: "shimmer 3s ease-in-out infinite",
          }}
          animate={{
            scale: showGlitch ? [1, 1.02, 0.98, 1] : 1,
            x: showGlitch ? [0, 2, -2, 0] : 0,
          }}
          transition={{
            duration: showGlitch ? 0.3 : 0,
            repeat: showGlitch ? 3 : 0,
          }}
        >
          {displayText}
          {isTyping && (
            <motion.span
              className="inline-block w-1 bg-current ml-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              |
            </motion.span>
          )}
        </motion.span>

        {/* Glitch overlay effects */}
        {showGlitch && (
          <>
            <motion.span
              className={`absolute inset-0 bg-gradient-to-r ${currentWordData.color} bg-clip-text text-transparent block opacity-70`}
              style={{
                transform: "translateX(2px)",
                filter: "hue-rotate(90deg)",
              }}
            >
              {displayText}
            </motion.span>
            <motion.span
              className={`absolute inset-0 bg-gradient-to-r ${currentWordData.color} bg-clip-text text-transparent block opacity-70`}
              style={{
                transform: "translateX(-2px)",
                filter: "hue-rotate(-90deg)",
              }}
            >
              {displayText}
            </motion.span>
          </>
        )}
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
    </motion.h1>
  );
};
