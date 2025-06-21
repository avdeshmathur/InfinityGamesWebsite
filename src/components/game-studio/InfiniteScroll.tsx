import { motion } from "framer-motion";

const scrollTexts = [
  "Great Games",
  "Best Design",
  "Creative Minds",
  "Fun Gameplay",
];

export const InfiniteScroll = () => {
  return (
    <div className="relative overflow-hidden bg-white border-y border-gray-300 py-9 md:py-9 lg:py-12 mt-12 md:mt-16">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [-1200, -2400],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 15,
            ease: "linear",
          },
        }}
      >
        {/* First set */}
        {scrollTexts.map((text, index) => (
          <div key={`first-${index}`} className="flex items-center">
            <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mx-8 md:mx-16">
              {text}
            </span>
            <div className="w-4 h-4 bg-black rounded-full mx-8 md:mx-16" />
          </div>
        ))}

        {/* Second set (for seamless loop) */}
        {scrollTexts.map((text, index) => (
          <div key={`second-${index}`} className="flex items-center">
            <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mx-8 md:mx-16">
              {text}
            </span>
            <div className="w-4 h-4 bg-black rounded-full mx-8 md:mx-16" />
          </div>
        ))}

        {/* Third set (for seamless loop) */}
        {scrollTexts.map((text, index) => (
          <div key={`third-${index}`} className="flex items-center">
            <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mx-8 md:mx-16">
              {text}
            </span>
            <div className="w-4 h-4 bg-black rounded-full mx-8 md:mx-16" />
          </div>
        ))}

        {/* Fourth set (for seamless loop) */}
        {scrollTexts.map((text, index) => (
          <div key={`fourth-${index}`} className="flex items-center">
            <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mx-8 md:mx-16">
              {text}
            </span>
            <div className="w-4 h-4 bg-black rounded-full mx-8 md:mx-16" />
          </div>
        ))}
      </motion.div>

      {/* Gradient overlays for fade effect */}
      <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
    </div>
  );
};
