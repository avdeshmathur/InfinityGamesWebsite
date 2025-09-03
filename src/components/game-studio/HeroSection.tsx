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
  Trophy,
  Users,
  ChevronDown,
} from "lucide-react";
import Particles from "./Particles";
import { AnimatedCounter } from "./AnimatedCounter";
import { AnimatedWordCycling } from "./AnimatedWordCycling";

// Gaming achievement badges
const achievements = [
  {
    icon: Crown,
    topText: "25+",
    bottomText: "Awards",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: Users,
    topText: "50M+",
    bottomText: "Players",
    color: "from-blue-400 to-purple-500",
  },
  {
    icon: Star,
    topText: "4.8",
    bottomText: "★ Rating",
    color: "from-pink-400 to-red-500",
  },
  {
    icon: Trophy,
    topText: "#1",
    bottomText: "Top Charts",
    color: "from-green-400 to-teal-500",
  },
];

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

// Game images for cycling display (use GIFs from public folder)
const gameImages = [
  {
    id: 1,
    name: "Chaos in Clouds",
    image: "/ChaosInCloudsGIF.gif",
    category: "Arcade",
    color: "from-indigo-600 to-purple-600",
  },
  {
    id: 2,
    name: "Smash N Collect",
    image: "/SmashNCollectGif.gif",
    category: "Arcade",
    color: "from-red-600 to-orange-600",
  },
  {
    id: 3,
    name: "Battle Mania",
    image: "/BattleManiaGIF.gif",
    category: "Action",
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: 4,
    name: "Gaucha Heroes",
    image: "/GauchaHeroesGIF.gif",
    category: "RPG",
    color: "from-green-600 to-teal-600",
  },
];

// Phone mockup component with image sequence hidden on mobile
const PhoneMockup = ({ delay = 0 }: { delay?: number }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % gameImages.length);
    }, 8000); // Change image every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const currentGame = gameImages[currentImageIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay }}
      className="relative block pb-6 md:pb-0"
    >
      <div className="relative w-56 h-[420px] md:w-64 md:h-[500px] mx-auto">
        {/* Phone frame with minimal bezel */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black rounded-[3rem] p-1.5 shadow-2xl">
          {/* Inner frame with subtle bezel */}
          <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
            {/* Bezel gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-700 via-gray-800 to-gray-700 opacity-50"></div>
            
            {/* Screen content with thin bezel padding */}
            <div className="absolute inset-[2px] bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-[2.3rem] overflow-hidden">
              {/* Game UI mockup */}
              <div className="h-full">
                {/* Main game area with cycling images */}
                <div className="h-full relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentGame.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0"
                    >
                      {/* Game image full screen (no overlay tint) */}
                      <div className="absolute inset-0">
                        <img
                          src={currentGame.image}
                          alt={currentGame.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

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
                </div>
              </div>
            </div>

            {/* Screen glow effect removed for clarity */}
          </div>
        </div>

        {/* Phone glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-[3rem] blur-xl -z-10"></div>
      </div>
    </motion.div>
  );
};

// Tagline component
const Tagline = () => {
  const words = [
    "Experienced",
    "Loved",
    "Lived",
    "Mastered",
    "Remembered",
    "Discovered",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000); // change every 2s
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="text-center lg:text-left font-extrabold leading-tight pt-8 md:pt-0 pl-0 lg:pl-8">
      {/* Line 1 - Built */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl lg:text-8xl text-white"
      >
        Built
      </motion.div>

      {/* Line 2 - to Be */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-5xl md:text-7xl lg:text-8xl text-white"
      >
        to Be
      </motion.div>

      {/* Line 3 - Cycling words */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl text-[#D4C37D]"
        >
          {words[index]}
        </motion.div>
      </AnimatePresence>
    </div>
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
      className="relative min-h-screen flex items-center justify-center bg-slate-900 overflow-hidden pt-14 lg:pt-18"
      style={{
        background: `
          radial-gradient(circle at 20% 20%, rgba(212, 195, 125, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(245, 230, 163, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(212, 195, 125, 0.08) 0%, transparent 50%),
          linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #2a2a2a 100%)
        `,
      }}
    >
      {/* Particles Background */}
      <div style={{ width: '100%', height: '100vh', position: 'absolute', top: 0, left: 0 }}>
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left side - Main content */}
          <div className="text-center lg:text-left">
            {/* Use the updated AnimatedWordCycling component */}
            <AnimatedWordCycling />

            {/* Achievement stats (temporarily commented out) */}
            {/*
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto"
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.08, y: -8 }}
                  className="group"
                >
                  <div
                    className={`relative aspect-square flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${achievement.color} bg-opacity-80 border border-white/20 backdrop-blur-md hover:border-white/40 shadow-xl transition-all duration-300`}
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop", delay: index * 0.2 }}
                      className="mb-2"
                    >
                      <achievement.icon className="w-8 h-8 text-white drop-shadow-lg" />
                    </motion.div>
                    <div className="text-white font-extrabold text-3xl mb-1 drop-shadow-lg">
                      {achievement.topText}
                    </div>
                    <div className="text-white text-sm font-medium drop-shadow-lg text-center">
                      {achievement.bottomText}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            */}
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};
