import { motion } from "framer-motion";
import { useMemo, useEffect, useState } from "react";

export const ParticleSystem = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  // Check if mobile menu is open
  useEffect(() => {
    const checkMobileMenu = () => {
      setIsMobileMenuOpen(document.body.classList.contains("mobile-menu-open"));
    };

    // Check on mount
    checkMobileMenu();

    // Listen for changes
    const observer = new MutationObserver(checkMobileMenu);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Determine if we should render based on screen size and menu state
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    setShouldRender(
      !isMobileMenuOpen && (!isMobile || window.innerWidth >= 480),
    );
  }, [isMobileMenuOpen]);

  // Ultra-minimal particles
  const particles = useMemo(() => {
    if (!shouldRender) return [];

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 2 : 12;

    return Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      size: 3 + Math.random() * 3,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: 0.2 + Math.random() * 0.3,
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 8,
      direction: Math.random() > 0.5 ? 1 : -1,
    }));
  }, [shouldRender]);

  const goldenParticles = useMemo(() => {
    if (!shouldRender) return [];

    const isMobile = window.innerWidth < 768;
    const goldCount = isMobile ? 1 : 4;

    return Array.from({ length: goldCount }, (_, i) => ({
      id: i + 20,
      size: 4 + Math.random() * 4,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: 0.3 + Math.random() * 0.4,
      duration: 20 + Math.random() * 15,
      delay: Math.random() * 5,
    }));
  }, [shouldRender]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Minimal regular particles */}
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
            y: [0, -80 * particle.direction, 0],
            x: [0, 40 * particle.direction, 0],
            scale: [1, 1.3, 1],
            opacity: [
              particle.opacity,
              particle.opacity * 0.4,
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

      {/* Minimal golden particles */}
      {goldenParticles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-[#D4C37D]/50"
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
            y: [0, -120, 0],
            x: [0, 60, 0],
            scale: [1, 1.5, 1],
            rotate: [0, 180],
            opacity: [particle.opacity, 0.2, particle.opacity],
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
  );
};
