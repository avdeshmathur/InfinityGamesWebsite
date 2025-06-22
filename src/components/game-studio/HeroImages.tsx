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
    <div className="relative w-full h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={imageKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={currentImage.url}
            alt={currentImage.alt}
            className="w-full h-full object-cover"
            style={{
              filter: "brightness(0.8) contrast(1.2) saturate(1.1)",
            }}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
