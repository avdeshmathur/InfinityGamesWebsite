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
  development: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "coming-soon": "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const statusLabels = {
  released: "Available Now",
  development: "In Development",
  "coming-soon": "Coming Soon",
};

export const FeaturedGames = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Games
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover our portfolio of immersive gaming experiences, each
              crafted with passion and innovation.
            </p>
          </motion.div>

          {/* Games grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {featuredGames.map((game, index) => (
              <motion.div
                key={game.id}
                variants={staggerItem}
                whileHover="hover"
                className="group"
              >
                <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={game.image}
                      alt={game.title}
                      className="w-full h-48 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                    {/* Status badge */}
                    <div className="absolute top-4 left-4">
                      <Badge
                        variant="outline"
                        className={`${statusColors[game.status]} backdrop-blur-sm`}
                      >
                        {statusLabels[game.status]}
                      </Badge>
                    </div>

                    {/* Hover overlay */}
                    <motion.div
                      className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-white border-white/50 hover:bg-white/10"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Learn More
                      </Button>
                    </motion.div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                        {game.title}
                      </h3>
                      <Badge
                        variant="secondary"
                        className="bg-slate-700 text-gray-300"
                      >
                        {game.genre}
                      </Badge>
                    </div>

                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                      {game.description}
                    </p>

                    {/* Platform icons */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {game.platform.map((platform) => {
                        const Icon =
                          platformIcons[
                            platform as keyof typeof platformIcons
                          ] || Monitor;
                        return (
                          <div
                            key={platform}
                            className="flex items-center gap-1 text-gray-400 text-xs"
                            title={platform}
                          >
                            <Icon className="w-3 h-3" />
                            <span className="hidden sm:inline">{platform}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Release date */}
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{game.releaseDate}</span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1">
                      {game.features.slice(0, 3).map((feature) => (
                        <Badge
                          key={feature}
                          variant="outline"
                          className="text-xs border-slate-600 text-gray-400"
                        >
                          {feature}
                        </Badge>
                      ))}
                      {game.features.length > 3 && (
                        <Badge
                          variant="outline"
                          className="text-xs border-slate-600 text-gray-400"
                        >
                          +{game.features.length - 3} more
                        </Badge>
                      )}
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
                className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 px-8 py-3"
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
