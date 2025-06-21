import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Github, ExternalLink } from "lucide-react";
import { teamMembers } from "@/data/team";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  hoverScale,
} from "@/lib/animations";

const socialIcons = {
  twitter: Twitter,
  linkedin: Linkedin,
  github: Github,
};

export const TeamSection = () => {
  return (
    <section
      id="team"
      className="py-24 bg-slate-800 relative scroll-mt-16 mt-8 shadow-2xl"
    >
      {/* Cool corner overlap effect */}
      <div
        className="absolute -top-8 left-0 right-0 h-16 bg-slate-800"
        style={{
          clipPath: "polygon(0 100%, 12% 0%, 88% 0%, 100% 100%)",
        }}
      />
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
            <h2 className="text-5xl sm:text-6xl font-bold text-white">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
              The creative minds behind our innovative gaming experiences.
            </p>
          </motion.div>

          {/* Team grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                variants={staggerItem}
                whileHover={{
                  y: -15,
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(212, 195, 125, 0.3)",
                }}
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                }}
                className="group cursor-pointer"
                onClick={() => {
                  if (member.social.linkedin) {
                    window.open(member.social.linkedin, "_blank");
                  }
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

                  <div className="relative overflow-hidden aspect-square w-full max-h-64 flex items-center justify-center">
                    <motion.img
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      whileHover={{
                        scale: 1.08,
                        filter: "brightness(1.1)",
                      }}
                      transition={{ duration: 0.4 }}
                    />
                    {/* Enhanced overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                    {/* Removed on-image role badge as requested */}
                  </div>

                  <CardContent className="p-4 space-y-3 relative z-10">
                    <div className="space-y-2">
                      <motion.h3
                        className="text-lg font-bold text-white group-hover:text-[#D4C37D] transition-colors duration-300"
                        whileHover={{ x: 5 }}
                      >
                        {member.name}
                      </motion.h3>
                      <Badge
                        variant="secondary"
                        className="bg-slate-700 text-gray-300 text-xs group-hover:bg-[#D4C37D]/10 group-hover:text-[#D4C37D] transition-colors duration-300"
                      >
                        {member.role}
                      </Badge>
                    </div>

                    <motion.p
                      className="text-gray-400 text-sm leading-relaxed line-clamp-2 group-hover:text-gray-300 transition-colors duration-300"
                      whileHover={{ x: 3 }}
                    >
                      {member.bio}
                    </motion.p>

                    {/* Social links */}
                    <div className="flex items-center gap-3">
                      {Object.entries(member.social).map(([platform, url]) => {
                        if (!url) return null;
                        const Icon =
                          socialIcons[platform as keyof typeof socialIcons];
                        if (!Icon) return null;
                        return (
                          <motion.a
                            key={platform}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-gray-400 hover:text-[#D4C37D] transition-colors duration-300"
                          >
                            <Icon className="w-4 h-4" />
                          </motion.a>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Join team button */}
          <motion.div variants={staggerItem} className="text-center">
            <motion.div whileHover={hoverScale} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="border-[#D4C37D]/50 text-slate-900 hover:text-[#D4C37D] hover:bg-[#D4C37D]/10 px-8 py-3"
              >
                Join Our Team
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
