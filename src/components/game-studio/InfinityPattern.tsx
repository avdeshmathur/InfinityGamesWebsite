import { motion } from "framer-motion";

export const InfinityPattern = () => {
  const infinitySymbols = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 40 + 20,
    x: Math.random() * 100,
    y: Math.random() * 100,
    opacity: Math.random() * 0.15 + 0.05,
    rotation: Math.random() * 360,
    duration: Math.random() * 20 + 15,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {infinitySymbols.map((symbol) => (
        <motion.div
          key={symbol.id}
          className="absolute text-[#D4C37D]/20"
          style={{
            left: `${symbol.x}%`,
            top: `${symbol.y}%`,
            fontSize: `${symbol.size}px`,
            opacity: symbol.opacity,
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

      {/* Larger centered infinity symbols */}
      <motion.div
        className="absolute top-1/4 left-1/4 text-[#D4C37D]/5 text-9xl"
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
  );
};
