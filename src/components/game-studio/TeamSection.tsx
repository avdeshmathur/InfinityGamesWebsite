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
    <section className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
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
              Meet Our{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The passionate individuals behind our award-winning games. Each
              bringing unique expertise and creativity to every project.
            </p>
          </motion.div>

          {/* Team grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                variants={staggerItem}
                whileHover="hover"
                className="group"
              >
                <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 h-full">
                  <CardContent className="p-0">
                    {/* Avatar section */}
                    <div className="relative">
                      <motion.img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-64 object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                      {/* Role badge */}
                      <div className="absolute bottom-4 left-4">
                        <Badge
                          variant="outline"
                          className="bg-slate-900/80 text-purple-400 border-purple-500/50 backdrop-blur-sm"
                        >
                          {member.role}
                        </Badge>
                      </div>

                      {/* Social links overlay */}
                      <motion.div
                        className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ opacity: 0, y: -10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                      >
                        {Object.entries(member.social).map(
                          ([platform, username]) => {
                            const Icon =
                              socialIcons[platform as keyof typeof socialIcons];
                            if (!Icon || !username) return null;

                            return (
                              <motion.button
                                key={platform}
                                className="w-8 h-8 bg-slate-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Icon className="w-4 h-4" />
                              </motion.button>
                            );
                          },
                        )}
                      </motion.div>
                    </div>

                    {/* Content section */}
                    <div className="p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                          {member.name}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {member.bio}
                        </p>
                      </div>

                      {/* Specialties */}
                      <div className="flex flex-wrap gap-2">
                        {member.specialties.map((specialty) => (
                          <Badge
                            key={specialty}
                            variant="outline"
                            className="text-xs border-slate-600 text-gray-400 hover:border-purple-500/50 hover:text-purple-400 transition-colors"
                          >
                            {specialty}
                          </Badge>
                        ))}
                      </div>

                      {/* Connect button */}
                      <motion.div
                        whileHover={hoverScale}
                        whileTap={{ scale: 0.95 }}
                        className="pt-2"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-slate-600 text-gray-400 hover:border-purple-500/50 hover:text-purple-400 hover:bg-purple-500/10"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Connect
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
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 px-8 py-3"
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
