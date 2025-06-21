import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Target,
  Users,
  Lightbulb,
  Award,
  Zap,
  Heart,
  Sparkles,
  Rocket,
  Star,
  Crown,
} from "lucide-react";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";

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
      className="relative py-20 bg-gradient-to-tr from-gray-800 via-slate-800 to-gray-700 overflow-hidden mt-8 shadow-2xl"
      style={{
        backgroundImage: `
          linear-gradient(45deg, rgba(212, 195, 125, 0.08) 0%, transparent 50%),
          radial-gradient(ellipse at center, rgba(245, 230, 163, 0.06) 0%, transparent 70%),
          conic-gradient(from 0deg at 50% 50%, rgba(212, 195, 125, 0.04) 0%, transparent 50%, rgba(245, 230, 163, 0.04) 100%)
        `,
      }}
    >
      {/* Cool corner overlap effect */}
      <div
        className="absolute -top-8 left-0 right-0 h-16 bg-gray-800"
        style={{
          clipPath: "polygon(0 100%, 8% 0%, 92% 0%, 100% 100%)",
        }}
      />
      <div className="container mx-auto px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-12 items-center"
        >
          {/* About Us Section with its own background */}
          <div className="bg-slate-700 rounded-2xl p-8 md:p-12 shadow-xl">
            <motion.div
              variants={fadeInUp}
              className="space-y-6 max-w-3xl mx-auto text-center"
            >
              <motion.h2
                className="text-5xl sm:text-6xl font-bold text-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                About{" "}
                <span className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent">
                  Us
                </span>
              </motion.h2>
              <motion.p
                className="text-lg sm:text-xl text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                We are a passionate team of game developers dedicated to
                creating immersive and engaging gaming experiences. Our focus is
                on delivering high-quality games that push the boundaries of
                interactive entertainment.
              </motion.p>
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    variants={staggerItem}
                    className="text-center p-6 bg-slate-800/80 rounded-xl border border-[#D4C37D]/20 relative overflow-hidden group hover:bg-slate-800/90 transition-colors duration-300"
                    whileHover={{
                      y: -5,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <motion.div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <motion.div
                      className="text-2xl font-bold text-[#D4C37D] mb-2"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {achievement.number}
                    </motion.div>
                    <motion.div
                      className="text-gray-400 text-sm"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {achievement.label}
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Our Core Values Section with different background */}
        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 mt-20 shadow-xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-4xl sm:text-5xl font-bold text-white text-center mb-12">
              Our{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] via-[#F5E6A3] to-[#D4C37D] bg-clip-text text-transparent">
                Core Values
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="bg-slate-800/50 border-slate-600/50 hover:bg-slate-800/70 transition-all duration-300 h-full relative overflow-hidden group hover:border-[#D4C37D]/50 cursor-pointer rounded-xl"
                >
                  <div className="p-6">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center mb-4`}
                    >
                      <value.icon className="w-6 h-6 text-slate-900" />
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">
                      {value.title}
                    </h4>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
