import { motion } from "framer-motion";
import { useMemo } from "react";

export const InfinityPattern = () => {
  // Reduce complexity on mobile devices
  const infinitySymbols = useMemo(() => {
    const isMobile = window.innerWidth < 768;
    const symbolCount = isMobile ? 4 : 12;

    return Array.from({ length: symbolCount }, (_, i) => ({
      id: i,
      size: Math.random() * 40 + 20,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.15 + 0.05,
      rotation: Math.random() * 360,
      duration: Math.random() * 20 + 15,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Reduce particles on mobile with CSS classes */}
      <div className="hidden md:block">
        {infinitySymbols.map((symbol) => (
          <motion.div
            key={symbol.id}
            className="absolute text-[#D4C37D]/20"
            style={{
              left: `${symbol.x}%`,
              top: `${symbol.y}%`,
              fontSize: `${symbol.size}px`,
              opacity: symbol.opacity,
              willChange: "transform",
              contain: "layout style paint",
            }}
            initial={{ rotate: symbol.rotation }}
            animate={{
              rotate: [symbol.rotation, symbol.rotation + 360],
              y: [0, -50, 0],
              x: [0, 30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: symbol.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: symbol.id * 2,
            }}
          >
            ∞
          </motion.div>
        ))}

        {/* Larger centered infinity symbols - desktop only */}
        <motion.div
          className="absolute top-1/4 left-1/4 text-[#D4C37D]/5 text-9xl"
          style={{
            willChange: "transform",
            contain: "layout style paint",
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ∞
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 right-1/4 text-[#D4C37D]/5 text-9xl"
          style={{
            willChange: "transform",
            contain: "layout style paint",
          }}
          animate={{
            rotate: [360, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ∞
        </motion.div>
      </div>

      {/* Simplified mobile version */}
      <div className="block md:hidden">
        {infinitySymbols.slice(0, 2).map((symbol) => (
          <motion.div
            key={symbol.id}
            className="absolute text-[#D4C37D]/10 text-4xl"
            style={{
              left: `${symbol.x}%`,
              top: `${symbol.y}%`,
              willChange: "transform",
              contain: "layout style paint",
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              delay: symbol.id * 5,
            }}
          >
            ∞
          </motion.div>
        ))}
      </div>
    </div>
  );
};
