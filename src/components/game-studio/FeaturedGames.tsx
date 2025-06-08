import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Calendar,
  Monitor,
  Smartphone,
  Gamepad,
} from "lucide-react";
import { featuredGames } from "@/data/games";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  hoverScale,
  hoverGlow,
} from "@/lib/animations";

const platformIcons = {
  PC: Monitor,
  "PlayStation 5": Gamepad,
  "Xbox Series X": Gamepad,
  "Nintendo Switch": Gamepad,
  Mobile: Smartphone,
  Mac: Monitor,
};

const statusColors = {
  released: "bg-green-500/20 text-green-400 border-green-500/30",
  development: "bg-[#D4C37D]/20 text-[#D4C37D] border-[#D4C37D]/30",
  "coming-soon": "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const statusLabels = {
  released: "Available Now",
  development: "In Development",
  "coming-soon": "Coming Soon",
};

export const FeaturedGames = () => {
  return (
    <section
      id="games"
      className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative scroll-mt-16"
    >
      {/* Infinity pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-[#D4C37D] text-8xl">∞</div>
        <div className="absolute bottom-20 right-20 text-[#D4C37D] text-6xl rotate-45">
          ∞
        </div>
        <div className="absolute top-1/2 left-1/2 text-[#D4C37D] text-9xl transform -translate-x-1/2 -translate-y-1/2 rotate-12">
          ∞
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          {/* Section header */}
          <motion.div variants={staggerItem} className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              Our{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Games
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover our portfolio of immersive gaming experiences, each
              crafted with passion and innovation.
            </p>
          </motion.div>

          {/* Compact games grid with pick-up effects */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {featuredGames.map((game, index) => (
              <motion.div
                key={game.id}
                variants={staggerItem}
                whileHover={{
                  y: -20,
                  scale: 1.03,
                  rotateX: 5,
                  rotateY: 5,
                  boxShadow:
                    "0 25px 50px rgba(212, 195, 125, 0.3), 0 0 0 1px rgba(212, 195, 125, 0.1)",
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                }}
                className="group cursor-pointer perspective-1000"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-400 hover:border-[#D4C37D]/30 relative">
                  {/* Glow effect on hover */}
                  <motion.div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                  {/* Floating particles effect */}
                  <motion.div
                    className="absolute top-2 right-2 w-2 h-2 bg-[#D4C37D]/50 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{
                      y: [0, -20, 0],
                      scale: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  />

                  <div className="relative overflow-hidden h-48">
                    <motion.img
                      src={game.image}
                      alt={game.title}
                      className="w-full h-full object-cover"
                      whileHover={{
                        scale: 1.15,
                        filter: "brightness(1.1) contrast(1.1)",
                      }}
                      transition={{ duration: 0.6 }}
                    />

                    {/* Enhanced overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

                    {/* Status badge */}
                    <div className="absolute top-3 left-3">
                      <Badge
                        variant="outline"
                        className={`${statusColors[game.status]} backdrop-blur-sm text-xs group-hover:scale-105 transition-transform duration-300`}
                      >
                        {statusLabels[game.status]}
                      </Badge>
                    </div>

                    {/* Enhanced hover overlay */}
                    <motion.div
                      className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-[#D4C37D] border-[#D4C37D]/50 hover:bg-[#D4C37D]/10 backdrop-blur-sm"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Learn More
                        </Button>
                      </motion.div>
                    </motion.div>

                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 skew-x-12"
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        ease: "easeInOut",
                      }}
                    />
                  </div>

                  <CardContent className="p-4 space-y-3 relative z-10">
                    <div className="space-y-2">
                      <motion.h3
                        className="text-lg font-bold text-white group-hover:text-[#D4C37D] transition-colors duration-300"
                        whileHover={{ x: 5 }}
                      >
                        {game.title}
                      </motion.h3>
                      <Badge
                        variant="secondary"
                        className="bg-slate-700 text-gray-300 text-xs group-hover:bg-[#D4C37D]/10 group-hover:text-[#D4C37D] transition-colors duration-300"
                      >
                        {game.genre}
                      </Badge>
                    </div>

                    <motion.p
                      className="text-gray-400 text-sm leading-relaxed line-clamp-2 group-hover:text-gray-300 transition-colors duration-300"
                      whileHover={{ x: 3 }}
                    >
                      {game.description}
                    </motion.p>

                    {/* Platform icons */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {game.platform
                        .slice(0, 3)
                        .map((platform, platformIndex) => {
                          const Icon =
                            platformIcons[
                              platform as keyof typeof platformIcons
                            ] || Monitor;
                          return (
                            <motion.div
                              key={platform}
                              className="flex items-center gap-1 text-gray-400 text-xs group-hover:text-[#D4C37D] transition-colors duration-300"
                              title={platform}
                              whileHover={{ scale: 1.1 }}
                              transition={{ delay: platformIndex * 0.1 }}
                            >
                              <Icon className="w-3 h-3" />
                              <span className="hidden sm:inline">
                                {platform}
                              </span>
                            </motion.div>
                          );
                        })}
                      {game.platform.length > 3 && (
                        <span className="text-gray-400 text-xs group-hover:text-[#D4C37D] transition-colors duration-300">
                          +{game.platform.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Release date and features */}
                    <div className="flex items-center justify-between">
                      <motion.div
                        className="flex items-center gap-2 text-gray-400 text-xs group-hover:text-[#D4C37D] transition-colors duration-300"
                        whileHover={{ x: 2 }}
                      >
                        <Calendar className="w-3 h-3" />
                        <span>{game.releaseDate}</span>
                      </motion.div>
                      <div className="flex gap-1">
                        {game.features
                          .slice(0, 2)
                          .map((feature, featureIndex) => (
                            <motion.div
                              key={feature}
                              whileHover={{ scale: 1.05 }}
                              transition={{ delay: featureIndex * 0.1 }}
                            >
                              <Badge
                                variant="outline"
                                className="text-xs border-slate-600 text-gray-400 px-2 py-0 group-hover:border-[#D4C37D]/50 group-hover:text-[#D4C37D] transition-colors duration-300"
                              >
                                {feature}
                              </Badge>
                            </motion.div>
                          ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* View all games button */}
          <motion.div variants={staggerItem} className="text-center">
            <motion.div whileHover={hoverScale} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10 px-8 py-3"
              >
                View All Games
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
