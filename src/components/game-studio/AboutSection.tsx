import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Lightbulb, Award, Zap, Heart } from "lucide-react";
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
  },
  {
    icon: Users,
    title: "Player-Centric",
    description:
      "Every decision we make is guided by our commitment to creating meaningful experiences for our players.",
  },
  {
    icon: Lightbulb,
    title: "Creative Excellence",
    description:
      "We believe in the power of imagination and strive to bring unique, compelling stories to life.",
  },
  {
    icon: Award,
    title: "Quality Commitment",
    description:
      "We never compromise on quality, ensuring every game meets our highest standards before release.",
  },
  {
    icon: Zap,
    title: "Cutting-Edge Tech",
    description:
      "We leverage the latest technology to deliver stunning visuals and seamless gameplay experiences.",
  },
  {
    icon: Heart,
    title: "Passionate Team",
    description:
      "Our team's passion for gaming drives everything we do, from concept to final product.",
  },
];

const achievements = [
  { number: "50M+", label: "Players Reached" },
  { number: "95%", label: "Positive Reviews" },
  { number: "25+", label: "Industry Awards" },
  { number: "8", label: "Years in Business" },
];

export const AboutSection = () => {
  return (
    <section className="py-24 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-20"
        >
          {/* Main about content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text content */}
            <motion.div variants={fadeInLeft} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl sm:text-5xl font-bold text-white">
                  About{" "}
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Infinity Games
                  </span>
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Founded in 2016, Infinity Games Studio has been at the
                  forefront of interactive entertainment, creating unforgettable
                  gaming experiences that captivate players worldwide.
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-gray-400 leading-relaxed">
                  Our journey began with a simple vision: to create games that
                  not only entertain but inspire. We believe that games have the
                  power to bring people together, tell meaningful stories, and
                  push the boundaries of what interactive media can achieve.
                </p>

                <p className="text-gray-400 leading-relaxed">
                  From our headquarters, our passionate team of developers,
                  artists, designers, and storytellers work tirelessly to craft
                  experiences that resonate with players across all platforms
                  and genres.
                </p>
              </div>

              {/* Achievements */}
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-2 gap-6"
              >
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    variants={staggerItem}
                    className="text-center p-4 bg-slate-900/50 rounded-lg border border-slate-700/50"
                  >
                    <div className="text-2xl font-bold text-white mb-1">
                      {achievement.number}
                    </div>
                    <div className="text-gray-400 text-sm">
                      {achievement.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Visual element */}
            <motion.div variants={fadeInRight} className="relative">
              <div className="relative">
                <motion.div
                  className="aspect-square bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl border border-slate-700/50 backdrop-blur-sm"
                  animate={{
                    rotate: [0, 5, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Floating elements */}
                <motion.div
                  className="absolute top-20 right-20 w-20 h-20 bg-purple-500/30 rounded-full blur-xl"
                  animate={{
                    y: [-20, 20, -20],
                    x: [-10, 10, -10],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <motion.div
                  className="absolute bottom-20 left-20 w-16 h-16 bg-pink-500/30 rounded-full blur-xl"
                  animate={{
                    y: [20, -20, 20],
                    x: [10, -10, 10],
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

          {/* Values grid */}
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
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {values.map((value, index) => (
                <motion.div key={index} variants={scaleIn}>
                  <Card className="bg-slate-900/50 border-slate-700/50 hover:bg-slate-900/70 transition-all duration-300 h-full">
                    <CardContent className="p-6 space-y-4">
                      <motion.div
                        className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <value.icon className="w-6 h-6 text-white" />
                      </motion.div>

                      <h4 className="text-xl font-semibold text-white">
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
