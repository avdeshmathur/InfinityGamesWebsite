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
import {
  staggerContainer,
  staggerItem,
  fadeInUp,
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
      className="relative py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeInUp} className="space-y-6">
            <motion.h2 
              className="text-4xl font-bold text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              About Our Game Studio
            </motion.h2>
            <motion.p 
              className="text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              We are a passionate team of game developers dedicated to creating
              immersive and engaging gaming experiences. Our focus is on
              delivering high-quality games that push the boundaries of
              interactive entertainment.
            </motion.p>
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="text-center p-6 bg-slate-900/80 rounded-xl border border-[#D4C37D]/20 relative overflow-hidden group hover:bg-slate-900/90 transition-colors duration-300"
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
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

          <motion.div variants={fadeInUp} className="relative">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-[#D4C37D]/20 via-[#F5E6A3]/20 to-[#D4C37D]/20 rounded-3xl border border-[#D4C37D]/30 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23D4C37D\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="bg-slate-900/50 border-slate-700/50 hover:bg-slate-900/70 transition-all duration-300 h-full relative overflow-hidden group hover:border-[#D4C37D]/50 cursor-pointer"
              >
                <div className="p-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center mb-4`}>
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
    </section>
  );
};
