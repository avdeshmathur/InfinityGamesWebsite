import { motion } from "framer-motion";
import { useMemo, useEffect, useState } from "react";

export const InfinityPattern = () => {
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

  // Completely disable on mobile or when menu is open
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    setShouldRender(!isMobile && !isMobileMenuOpen);
  }, [isMobileMenuOpen]);

  // Drastically reduce symbols for better performance
  const infinitySymbols = useMemo(() => {
    if (!shouldRender) return [];

    return Array.from({ length: 3 }, (_, i) => ({
      id: i,
      size: 60 + Math.random() * 20,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      opacity: 0.03 + Math.random() * 0.02,
      rotation: Math.random() * 360,
      duration: 25 + Math.random() * 10,
    }));
  }, [shouldRender]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Only render on desktop and when menu is closed */}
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
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: symbol.duration,
            repeat: Infinity,
            ease: "linear",
            delay: symbol.id * 8,
          }}
        >
          ∞
        </motion.div>
      ))}

      {/* Single large centered symbol - very subtle */}
      <motion.div
        className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#D4C37D]/5 text-8xl"
        style={{
          willChange: "transform",
          contain: "layout style paint",
        }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        ∞
      </motion.div>
    </div>
  );
};
