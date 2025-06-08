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
      className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative scroll-mt-16"
    >
      {/* Infinity pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 left-40 text-[#D4C37D] text-7xl rotate-12">
          ∞
        </div>
        <div className="absolute bottom-40 right-40 text-[#D4C37D] text-6xl -rotate-12">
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
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The passionate individuals behind our award-winning games. Each
              bringing unique expertise and creativity to every project.
            </p>
          </motion.div>

          {/* Team grid with pick-up effects */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                variants={staggerItem}
                whileHover={{
                  y: -25,
                  scale: 1.02,
                  rotateX: 8,
                  rotateY: 3,
                  boxShadow:
                    "0 30px 60px rgba(212, 195, 125, 0.25), 0 0 0 1px rgba(212, 195, 125, 0.1)",
                }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                }}
                className="group cursor-pointer perspective-1000"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden backdrop-blur-sm hover:bg-slate-800/80 transition-all duration-500 hover:border-[#D4C37D]/50 relative h-full">
                  <CardContent className="p-0 relative">
                    {/* Enhanced animated background glow effect */}
                    <motion.div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

                    {/* Multiple floating sparkle effects */}
                    <motion.div
                      className="absolute top-4 right-4 w-2 h-2 bg-[#D4C37D]/50 rounded-full opacity-0 group-hover:opacity-100 z-10"
                      animate={{
                        scale: [0, 1, 0],
                        y: [0, -15, 0],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: index * 0.3,
                      }}
                    />

                    <motion.div
                      className="absolute top-8 right-12 w-1 h-1 bg-[#F5E6A3]/60 rounded-full opacity-0 group-hover:opacity-100 z-10"
                      animate={{
                        scale: [0, 1.5, 0],
                        y: [0, -20, 0],
                        x: [0, -10, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.4 + 0.5,
                      }}
                    />

                    {/* Avatar section */}
                    <div className="relative">
                      <motion.img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-64 object-cover"
                        whileHover={{
                          scale: 1.08,
                          filter: "brightness(1.1) contrast(1.1)",
                          rotateZ: 1,
                        }}
                        transition={{ duration: 0.6 }}
                      />

                      {/* Enhanced gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />

                      {/* Role badge with enhanced animation */}
                      <div className="absolute bottom-4 left-4">
                        <motion.div
                          whileHover={{ scale: 1.1, y: -2 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Badge
                            variant="outline"
                            className="bg-slate-900/80 text-[#D4C37D] border-[#D4C37D]/50 backdrop-blur-sm group-hover:bg-[#D4C37D]/10 transition-colors duration-300"
                          >
                            {member.role}
                          </Badge>
                        </motion.div>
                      </div>

                      {/* Enhanced social links overlay */}
                      <motion.div
                        className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ opacity: 0, y: -10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                      >
                        {Object.entries(member.social).map(
                          ([platform, username], socialIndex) => {
                            const Icon =
                              socialIcons[platform as keyof typeof socialIcons];
                            if (!Icon || !username) return null;

                            return (
                              <motion.button
                                key={platform}
                                className="w-8 h-8 bg-slate-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-[#D4C37D] transition-colors duration-300"
                                whileHover={{
                                  scale: 1.3,
                                  rotate: 15,
                                  y: -3,
                                  boxShadow:
                                    "0 5px 15px rgba(212, 195, 125, 0.3)",
                                }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ delay: socialIndex * 0.1 }}
                              >
                                <Icon className="w-4 h-4" />
                              </motion.button>
                            );
                          },
                        )}
                      </motion.div>

                      {/* Enhanced border effect on hover */}
                      <motion.div
                        className="absolute inset-0 border-2 border-transparent group-hover:border-[#D4C37D]/30 transition-colors duration-500"
                        whileHover={{
                          boxShadow: "inset 0 0 20px rgba(212, 195, 125, 0.1)",
                        }}
                      />

                      {/* Shine effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4C37D]/20 to-transparent opacity-0 group-hover:opacity-100 skew-x-12"
                        animate={{
                          x: ["-100%", "100%"],
                        }}
                        transition={{
                          duration: 1.5,
                          ease: "easeInOut",
                        }}
                      />
                    </div>

                    {/* Content section */}
                    <div className="p-6 space-y-4 relative z-10">
                      <div className="space-y-2">
                        <motion.h3
                          className="text-xl font-bold text-white group-hover:text-[#D4C37D] transition-colors duration-300"
                          whileHover={{ scale: 1.05, x: 5 }}
                        >
                          {member.name}
                        </motion.h3>
                        <motion.p
                          className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {member.bio}
                        </motion.p>
                      </div>

                      {/* Enhanced specialties */}
                      <div className="flex flex-wrap gap-2">
                        {member.specialties.map((specialty, specIndex) => (
                          <motion.div
                            key={specialty}
                            whileHover={{
                              scale: 1.1,
                              y: -2,
                              boxShadow: "0 4px 8px rgba(212, 195, 125, 0.2)",
                            }}
                            transition={{ delay: specIndex * 0.1 }}
                          >
                            <Badge
                              variant="outline"
                              className="text-xs border-slate-600 text-gray-400 hover:border-[#D4C37D]/50 hover:text-[#D4C37D] transition-colors duration-300 group-hover:border-[#D4C37D]/30"
                            >
                              {specialty}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>

                      {/* Enhanced connect button */}
                      <motion.div
                        whileHover={{
                          scale: 1.02,
                          y: -2,
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="pt-2"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-slate-600 text-gray-400 hover:border-[#D4C37D]/50 hover:text-[#D4C37D] hover:bg-[#D4C37D]/10 transition-all duration-300 group-hover:border-[#D4C37D]/30 relative overflow-hidden"
                        >
                          <motion.div className="absolute inset-0 bg-gradient-to-r from-[#D4C37D]/10 to-[#F5E6A3]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <ExternalLink className="w-4 h-4 mr-2 relative z-10" />
                          <span className="relative z-10">Connect</span>
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Join team CTA */}
          <motion.div variants={staggerItem} className="text-center space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">
                Want to Join Our Team?
              </h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                We're always looking for passionate individuals who share our
                vision for creating amazing games. Check out our open positions
                and become part of the Infinity Games family.
              </p>
            </div>

            <motion.div whileHover={hoverScale} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0 px-8 py-3 font-semibold"
              >
                View Open Positions
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
