import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Users,
  Lightbulb,
  Award,
  Zap,
  Heart,
  Sparkles,
  Rocket,
} from "lucide-react";
import {
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  staggerItem,
  scaleIn,
} from "@/lib/animations";

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description:
      "We push the boundaries of what's possible in gaming, constantly exploring new technologies and creative approaches.",
    color: "from-[#D4C37D] to-[#F5E6A3]",
  },
  {
    icon: Users,
    title: "Player-Centric",
    description:
      "Every decision we make is guided by our commitment to creating meaningful experiences for our players.",
    color: "from-[#D4C37D] to-[#B8A65C]",
  },
  {
    icon: Lightbulb,
    title: "Creative Excellence",
    description:
      "We believe in the power of imagination and strive to bring unique, compelling stories to life.",
    color: "from-[#F5E6A3] to-[#D4C37D]",
  },
  {
    icon: Award,
    title: "Quality Commitment",
    description:
      "We never compromise on quality, ensuring every game meets our highest standards before release.",
    color: "from-[#B8A65C] to-[#D4C37D]",
  },
];

const achievements = [
  { number: "50M+", label: "Players Reached", icon: Users },
  { number: "95%", label: "Positive Reviews", icon: Heart },
  { number: "25+", label: "Industry Awards", icon: Award },
  { number: "8", label: "Years in Business", icon: Rocket },
];

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-800 relative overflow-hidden scroll-mt-16"
    >
      {/* Enhanced background elements with infinity patterns */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-40 left-20 w-40 h-40 bg-[#D4C37D]/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-32 h-32 bg-[#D4C37D]/10 rounded-full blur-2xl"
          animate={{
            scale: [1.2, 0.8, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Infinity symbols */}
        <motion.div
          className="absolute top-32 right-32 text-[#D4C37D]/5 text-9xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ∞
        </motion.div>

        <motion.div
          className="absolute bottom-32 left-32 text-[#D4C37D]/5 text-7xl"
          animate={{
            rotate: [360, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ∞
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-20"
        >
          {/* Main about content with enhanced visuals */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text content */}
            <motion.div variants={fadeInLeft} className="space-y-8">
              <div className="space-y-4">
                <motion.h2
                  className="text-4xl sm:text-5xl font-bold text-white"
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.8, ease: "easeOut" },
                    },
                  }}
                >
                  About{" "}
                  <span className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent">
                    Infinity Games
                  </span>
                </motion.h2>
                <motion.p
                  className="text-xl text-gray-300 leading-relaxed"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.8, delay: 0.2 },
                    },
                  }}
                >
                  Founded in 2016, Infinity Games Studio has been at the
                  forefront of interactive entertainment, creating unforgettable
                  gaming experiences that captivate players worldwide.
                </motion.p>
              </div>

              <motion.div
                className="space-y-6"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.3,
                    },
                  },
                }}
              >
                <motion.p
                  className="text-gray-400 leading-relaxed"
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  Our journey began with a simple vision: to create games that
                  not only entertain but inspire. We believe that games have the
                  power to bring people together, tell meaningful stories, and
                  push the boundaries of what interactive media can achieve.
                </motion.p>

                <motion.p
                  className="text-gray-400 leading-relaxed"
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  From our headquarters, our passionate team of developers,
                  artists, designers, and storytellers work tirelessly to craft
                  experiences that resonate with players across all platforms
                  and genres.
                </motion.p>
              </motion.div>

              {/* Enhanced achievements */}
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-2 gap-6"
              >
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8, y: 20 },
                      visible: {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        transition: {
                          duration: 0.6,
                          ease: "easeOut",
                        },
                      },
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(212, 195, 125, 0.2)",
                    }}
                    className="text-center p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/80 rounded-xl border border-[#D4C37D]/20 backdrop-blur-sm relative overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5"
                      whileHover={{ opacity: 0.8 }}
                    />
                    <achievement.icon className="w-8 h-8 text-[#D4C37D] mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white mb-2 relative z-10">
                      {achievement.number}
                    </div>
                    <div className="text-gray-400 text-sm relative z-10">
                      {achievement.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Enhanced visual element */}
            <motion.div variants={fadeInRight} className="relative">
              <div className="relative">
                <motion.div
                  className="aspect-square bg-gradient-to-br from-[#D4C37D]/20 via-[#F5E6A3]/20 to-[#D4C37D]/20 rounded-3xl border border-[#D4C37D]/30 backdrop-blur-sm relative overflow-hidden"
                  animate={{
                    rotate: [0, 5, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {/* Animated grid pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className={
                        'absolute inset-0 bg-[url(\'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23D4C37D" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')] opacity-30'
                      }
                    />
                  </div>

                  {/* Center infinity symbol */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="text-[#D4C37D]/50 text-8xl"
                    >
                      ∞
                    </motion.div>
                  </div>
                </motion.div>

                {/* Enhanced floating elements */}
                <motion.div
                  className="absolute -top-6 -right-6 w-20 h-20 bg-[#D4C37D]/30 rounded-full blur-xl"
                  animate={{
                    y: [-20, 20, -20],
                    x: [-10, 10, -10],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <motion.div
                  className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#F5E6A3]/30 rounded-full blur-xl"
                  animate={{
                    y: [20, -20, 20],
                    x: [10, -10, 10],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Enhanced values grid */}
          <motion.div variants={staggerContainer} className="space-y-12">
            <motion.div variants={staggerItem} className="text-center">
              <h3 className="text-3xl font-bold text-white mb-4">Our Values</h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                These core principles guide everything we do and shape the
                culture of our studio.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 50, scale: 0.9 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.8,
                        ease: "easeOut",
                      },
                    },
                  }}
                  whileHover={{
                    y: -10,
                    transition: { duration: 0.3 },
                  }}
                >
                  <Card className="bg-slate-900/50 border-slate-700/50 hover:bg-slate-900/70 transition-all duration-300 h-full relative overflow-hidden group hover:border-[#D4C37D]/30">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />
                    <CardContent className="p-6 space-y-4 relative z-10">
                      <motion.div
                        className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center relative`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <value.icon className="w-6 h-6 text-slate-900" />
                        <motion.div
                          className="absolute inset-0 bg-white/20 rounded-lg"
                          initial={{ scale: 0 }}
                          whileHover={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>

                      <h4 className="text-xl font-semibold text-white group-hover:text-[#D4C37D] transition-colors">
                        {value.title}
                      </h4>

                      <p className="text-gray-400 text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
