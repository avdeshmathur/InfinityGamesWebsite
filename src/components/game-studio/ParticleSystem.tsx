import { motion } from "framer-motion";
import { useMemo } from "react";

export const ParticleSystem = () => {
  // Drastically reduce particles on mobile
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const particles = useMemo(() => {
    const particleCount = isMobile ? 8 : 50;
    return Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      size: Math.random() * 6 + 2,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.6 + 0.2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      direction: Math.random() > 0.5 ? 1 : -1,
    }));
  }, [isMobile]);

  const goldenParticles = useMemo(() => {
    const goldCount = isMobile ? 4 : 20;
    return Array.from({ length: goldCount }, (_, i) => ({
      id: i + 50,
      size: Math.random() * 8 + 4,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.8 + 0.3,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 3,
    }));
  }, [isMobile]);

  const sparkleCount = isMobile ? 3 : 15;
  const geoCount = isMobile ? 2 : 8;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Regular floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/40"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            opacity: particle.opacity,
            willChange: "transform",
            contain: "layout style paint",
          }}
          animate={{
            y: [0, -100 * particle.direction, 0],
            x: [0, 50 * particle.direction, 0],
            scale: [1, 1.5, 1],
            opacity: [
              particle.opacity,
              particle.opacity * 0.3,
              particle.opacity,
            ],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}

      {/* Golden particles - reduced on mobile */}
      <div className={isMobile ? "opacity-50" : ""}>
        {goldenParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-[#D4C37D]/60"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: particle.opacity,
              willChange: "transform",
              contain: "layout style paint",
            }}
            animate={{
              y: [0, -150, 0],
              x: [0, 75, 0],
              scale: [1, 2, 1],
              rotate: [0, 360],
              opacity: [particle.opacity, 0.1, particle.opacity],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Sparkle effects - minimal on mobile */}
      <div className={`${isMobile ? "hidden" : "block"}`}>
        {Array.from({ length: sparkleCount }).map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute w-1 h-1 bg-[#D4C37D]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              clipPath:
                "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              willChange: "transform",
              contain: "layout style paint",
            }}
            animate={{
              scale: [0, 3, 0],
              rotate: [0, 180, 360],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Floating geometric shapes - desktop only */}
      <div className="hidden md:block">
        {Array.from({ length: geoCount }).map((_, i) => (
          <motion.div
            key={`geo-${i}`}
            className="absolute border border-[#D4C37D]/30"
            style={{
              width: 20 + Math.random() * 30,
              height: 20 + Math.random() * 30,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              borderRadius: Math.random() > 0.5 ? "50%" : "0%",
              willChange: "transform",
              contain: "layout style paint",
            }}
            animate={{
              y: [0, -200, 0],
              x: [0, 100, 0],
              rotate: [0, 360],
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
};
