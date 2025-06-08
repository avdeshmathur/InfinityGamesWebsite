import { motion } from "framer-motion";

const scrollTexts = [
  "Great Games",
  "Best Design",
  "Creative Minds",
  "Fun Gameplay",
];

export const InfiniteScroll = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#D4C37D]/20 via-[#D4C37D]/10 to-[#D4C37D]/20 border-y border-[#D4C37D]/30 py-6 mt-8">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [0, -2000],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        {/* First set */}
        {scrollTexts.map((text, index) => (
          <div key={`first-${index}`} className="flex items-center">
            <span className="text-4xl md:text-6xl font-bold text-[#D4C37D] mx-8 md:mx-16">
              {text}
            </span>
            <div className="w-4 h-4 bg-[#D4C37D] rounded-full mx-8 md:mx-16" />
          </div>
        ))}

        {/* Second set (for seamless loop) */}
        {scrollTexts.map((text, index) => (
          <div key={`second-${index}`} className="flex items-center">
            <span className="text-4xl md:text-6xl font-bold text-[#D4C37D] mx-8 md:mx-16">
              {text}
            </span>
            <div className="w-4 h-4 bg-[#D4C37D] rounded-full mx-8 md:mx-16" />
          </div>
        ))}

        {/* Third set (for seamless loop) */}
        {scrollTexts.map((text, index) => (
          <div key={`third-${index}`} className="flex items-center">
            <span className="text-4xl md:text-6xl font-bold text-[#D4C37D] mx-8 md:mx-16">
              {text}
            </span>
            <div className="w-4 h-4 bg-[#D4C37D] rounded-full mx-8 md:mx-16" />
          </div>
        ))}
      </motion.div>

      {/* Gradient overlays for fade effect */}
      <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10" />
      <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10" />
    </div>
  );
};
