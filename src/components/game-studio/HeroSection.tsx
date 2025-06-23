import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  Gamepad2,
  Download,
  Play,
  Star,
  Crown,
  Zap,
  Trophy,
  Users,
  ChevronDown,
  Sparkles,
  Target,
  Shield,
  Swords,
} from "lucide-react";
import { ParticleSystem } from "./ParticleSystem";
import { AnimatedCounter } from "./AnimatedCounter";
import { AnimatedWordCycling } from "./AnimatedWordCycling";

// Gaming achievement badges
const achievements = [
  {
    icon: Crown,
    label: "25+ Awards",
    value: "25+",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: Users,
    label: "50M+ Players",
    value: "50M+",
    color: "from-blue-400 to-purple-500",
  },
  {
    icon: Star,
    label: "4.8★ Rating",
    value: "4.8",
    color: "from-pink-400 to-red-500",
  },
  {
    icon: Trophy,
    label: "Top Charts",
    value: "#1",
    color: "from-green-400 to-teal-500",
  },
];

// Floating game elements
const gameElements = [
  {
    icon: Shield,
    position: "top-20 left-20",
    delay: 0,
    color: "text-blue-400",
  },
  {
    icon: Swords,
    position: "top-32 right-32",
    delay: 1,
    color: "text-red-400",
  },
  {
    icon: Target,
    position: "bottom-40 left-40",
    delay: 2,
    color: "text-green-400",
  },
  {
    icon: Zap,
    position: "bottom-60 right-20",
    delay: 3,
    color: "text-yellow-400",
  },
  {
    icon: Sparkles,
    position: "top-1/2 left-16",
    delay: 4,
    color: "text-purple-400",
  },
  {
    icon: Trophy,
    position: "top-1/3 right-16",
    delay: 5,
    color: "text-pink-400",
  },
];

// Animated floating element component
const FloatingGameElement = ({ icon: Icon, position, delay, color }: any) => (
  <motion.div
    className={`absolute ${position} hidden lg:block pointer-events-none`}
    initial={{ opacity: 0, scale: 0, rotate: -180 }}
    animate={{
      opacity: [0.3, 0.7, 0.3],
      scale: [0.8, 1.2, 0.8],
      rotate: [0, 360],
      y: [-20, 20, -20],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
  >
    <div className={`${color} drop-shadow-lg filter`}>
      <Icon className="w-8 h-8" />
    </div>
  </motion.div>
);

// Neon text component
const NeonText = ({ children, className = "", delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    className={`relative ${className}`}
  >
    <motion.div
      className="absolute inset-0 blur-sm"
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
    <div className="relative z-10">{children}</div>
  </motion.div>
);

// Game images for cycling display
const gameImages = [
  {
    id: 1,
    name: "Epic Quest",
    image: "https://images.pexels.com/photos/1293269/pexels-photo-1293269.jpeg", // Fantasy game scene
    category: "RPG",
    color: "from-purple-600 to-blue-600",
  },
  {
    id: 2,
    name: "Speed Rush",
    image: "https://images.pexels.com/photos/1637861/pexels-photo-1637861.jpeg", // Racing/sports scene
    category: "Racing",
    color: "from-red-600 to-orange-600",
  },
  {
    id: 3,
    name: "Puzzle Master",
    image: "https://images.pexels.com/photos/1040157/pexels-photo-1040157.jpeg", // Puzzle/strategy
    category: "Puzzle",
    color: "from-green-600 to-teal-600",
  },
  {
    id: 4,
    name: "Space Wars",
    image: "https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg", // Space/sci-fi
    category: "Action",
    color: "from-indigo-600 to-purple-600",
  },
];

// Phone mockup component with cycling images
const PhoneMockup = ({ delay = 0 }: { delay?: number }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % gameImages.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const currentGame = gameImages[currentImageIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay }}
      className="relative"
    >
      <div className="relative w-64 h-[500px] mx-auto">
        {/* Phone frame */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black rounded-[3rem] p-2 shadow-2xl">
          <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
            {/* Screen content */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
              {/* Game UI mockup */}
              <div className="p-3 h-full flex flex-col">
                {/* Top status bar */}
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#D4C37D] rounded-full"></div>
                    <span className="text-white text-xs font-bold">
                      Level {currentGame.id * 12}
                    </span>
                  </div>
                  <div className="text-[#F5E6A3] text-xs font-bold">
                    ⭐ {(currentGame.id * 1247).toLocaleString()}
                  </div>
                </div>

                {/* Main game area with cycling images */}
                <div className="flex-1 relative rounded-lg overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentGame.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0"
                    >
                      <img
                        src={currentGame.image}
                        alt={currentGame.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Game overlay */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${currentGame.color}/30 to-transparent`}
                      ></div>

                      {/* Game title overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                        <div className="text-white font-bold text-sm">
                          {currentGame.name}
                        </div>
                        <div className="text-[#D4C37D] text-xs">
                          {currentGame.category}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Gaming UI elements overlay */}
                  <div className="absolute top-3 right-3">
                    <div className="w-8 h-8 bg-[#D4C37D]/80 rounded-full flex items-center justify-center">
                      <Crown className="w-4 h-4 text-black" />
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < currentGame.id ? "bg-[#F5E6A3]" : "bg-gray-600"
                          }`}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom action buttons */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div className="h-10 bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] rounded-lg flex items-center justify-center">
                    <Gamepad2 className="w-4 h-4 text-black" />
                  </div>
                  <div className="h-10 bg-gradient-to-r from-gray-600 to-gray-500 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <div className="h-10 bg-gradient-to-r from-[#F5E6A3] to-[#D4C37D] rounded-lg flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-black" />
                  </div>
                </div>

                {/* Progress indicators */}
                <div className="flex justify-center mt-2 gap-1">
                  {gameImages.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentImageIndex
                          ? "bg-[#D4C37D] w-4"
                          : "bg-gray-600"
                      }`}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Screen glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 pointer-events-none"></div>
          </div>
        </div>

        {/* Phone glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-[3rem] blur-xl -z-10"></div>
      </div>
    </motion.div>
  );
};

export const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener("mousemove", handleMouseMove);
      return () =>
        heroElement.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [0, 400], [5, -5]);
  const rotateY = useTransform(mouseX, [0, 400], [-5, 5]);

  useEffect(() => {
    mouseX.set(mousePosition.x);
    mouseY.set(mousePosition.y);
  }, [mousePosition, mouseX, mouseY]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 20%, rgba(212, 195, 125, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(245, 230, 163, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(212, 195, 125, 0.08) 0%, transparent 50%),
          linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #2a2a2a 100%)
        `,
      }}
    >
      {/* Enhanced Particle System */}
      <ParticleSystem />

      {/* Dynamic background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            animation: "grid-move 20s linear infinite",
          }}
        />

        {/* Floating orbs */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 rounded-full blur-xl"
            style={{
              background: `radial-gradient(circle, ${
                [
                  "rgba(212, 195, 125, 0.1)",
                  "rgba(245, 230, 163, 0.08)",
                  "rgba(212, 195, 125, 0.06)",
                ][i % 3]
              } 0%, transparent 70%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Floating game elements */}
      {gameElements.map((element, index) => (
        <FloatingGameElement key={index} {...element} />
      ))}

      {/* Main content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left side - Main content */}
          <div className="text-center lg:text-left">
            {/* Gaming badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-full border border-[#D4C37D]/30 mb-6"
            >
              <Gamepad2 className="w-4 h-4 text-[#D4C37D]" />
              <span className="text-[#D4C37D] text-sm font-medium">
                Mobile Gaming Excellence
              </span>
              <Sparkles className="w-4 h-4 text-[#F5E6A3]" />
            </motion.div>

            {/* Main headline with neon effect */}
            <NeonText className="mb-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D]">
                  INFINITY
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F5E6A3] via-[#D4C37D] to-[#F5E6A3]">
                  GAMES
                </span>
              </h1>
            </NeonText>

            {/* Animated subheading with word cycling */}
            <AnimatedWordCycling />

            {/* Achievement stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <div
                    className={`relative p-4 rounded-2xl bg-gradient-to-br ${achievement.color} bg-opacity-10 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all duration-300`}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <achievement.icon className="w-6 h-6 text-white mb-2 mx-auto" />
                    <div className="text-white font-bold text-lg">
                      {achievement.value}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {achievement.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] rounded-full font-bold text-lg overflow-hidden text-black"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#F5E6A3] to-[#D4C37D] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex items-center gap-3">
                  <Download className="w-5 h-5" />
                  <span>Download Now</span>
                  <motion.div
                    animate={{ x: isHovered ? 5 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  </motion.div>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-[#D4C37D] text-[#D4C37D] rounded-full font-bold text-lg hover:bg-[#D4C37D]/10 transition-all duration-300 flex items-center gap-3 justify-center"
              >
                <Play className="w-5 h-5" />
                <span>Watch Trailer</span>
              </motion.button>
            </motion.div>

            {/* App store badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-6 py-3 bg-black/50 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">A</span>
                </div>
                <div>
                  <div className="text-gray-400 text-xs">Download on the</div>
                  <div className="text-white font-bold text-sm">App Store</div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-6 py-3 bg-black/50 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">G</span>
                </div>
                <div>
                  <div className="text-gray-400 text-xs">Get it on</div>
                  <div className="text-white font-bold text-sm">
                    Google Play
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right side - Phone mockups */}
          <motion.div
            className="relative"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          >
            <div className="relative flex justify-center items-center">
              {/* Main phone */}
              <PhoneMockup delay={0.2} />
            </div>

            {/* Floating UI elements around phones */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="absolute top-10 -left-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full p-3"
            >
              <Trophy className="w-6 h-6 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.4 }}
              className="absolute bottom-20 -right-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3"
            >
              <Star className="w-6 h-6 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.6 }}
              className="absolute top-1/2 -right-20 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4"
            >
              <div className="text-white text-center">
                <div className="font-bold text-xl">4.9★</div>
                <div className="text-xs opacity-80">Rating</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.2 }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-12 border-2 border-[#D4C37D] rounded-full flex justify-center relative overflow-hidden">
            <motion.div
              className="w-2 h-4 bg-gradient-to-b from-[#D4C37D] to-[#F5E6A3] rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-full" />
          </div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#D4C37D] text-sm font-medium"
          >
            Scroll to explore
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
