import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const wordImages = {
  Great: {
    url: "https://images.pexels.com/photos/1264393/pexels-photo-1264393.jpeg",
    alt: "Close-up of colorful glitter stars on a vibrant blue and purple background",
  },
  Beautiful: {
    url: "https://images.pexels.com/photos/8185918/pexels-photo-8185918.jpeg",
    alt: "Happy child enjoying a video game session indoors, holding a controller",
  },
  Fun: {
    url: "https://images.pexels.com/photos/9821661/pexels-photo-9821661.jpeg",
    alt: "Child playing a video game in an arcade, focused on the screen",
  },
  Epic: {
    url: "https://images.pexels.com/photos/14201953/pexels-photo-14201953.jpeg",
    alt: "A person in detailed fantasy armor holding a sword",
  },
  Creative: {
    url: "https://images.pexels.com/photos/8097284/pexels-photo-8097284.jpeg",
    alt: "A woman in a leotard dances wearing a VR headset indoors",
  },
};

export const HeroImages = ({ currentWord }: { currentWord: string }) => {
  const [imageKey, setImageKey] = useState(0);

  useEffect(() => {
    setImageKey((prev) => prev + 1);
  }, [currentWord]);

  const currentImage = wordImages[currentWord as keyof typeof wordImages];

  if (!currentImage) return null;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={imageKey}
          initial={{
            opacity: 0,
            scale: 0.8,
            rotateY: -90,
            z: -50,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotateY: 0,
            z: 0,
          }}
          exit={{
            opacity: 0,
            scale: 1.2,
            rotateY: 90,
            z: 50,
          }}
          transition={{
            duration: 0.8,
            ease: [0.4, 0.0, 0.2, 1],
          }}
          className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl group"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#D4C37D]/20 to-[#F5E6A3]/20 rounded-2xl blur-xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Main image */}
          <motion.img
            src={currentImage.url}
            alt={currentImage.alt}
            className="w-full h-full object-cover rounded-2xl relative z-10"
            style={{
              filter: "brightness(0.8) contrast(1.2) saturate(1.1)",
            }}
            whileHover={{
              scale: 1.05,
              filter: "brightness(0.9) contrast(1.3) saturate(1.2)",
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Overlay gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          />

          {/* Floating particles */}
          <motion.div
            className="absolute top-4 right-4 w-3 h-3 bg-[#D4C37D] rounded-full z-30"
            animate={{
              y: [0, -20, 0],
              opacity: [0.5, 1, 0.5],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-6 left-6 w-2 h-2 bg-[#F5E6A3] rounded-full z-30"
            animate={{
              y: [0, -15, 0],
              opacity: [0.4, 0.8, 0.4],
              scale: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Background geometric shapes */}
      <motion.div
        className="absolute -top-10 -right-10 w-20 h-20 border-2 border-[#D4C37D]/30 rounded-full"
        animate={{
          rotate: [0, 360],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute -bottom-8 -left-8 w-16 h-16 bg-[#F5E6A3]/20 rounded-lg"
        animate={{
          rotate: [0, -360],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};
