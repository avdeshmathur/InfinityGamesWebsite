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
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Visionaries
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The creative minds behind our innovative gaming experiences.
            </p>
          </motion.div>

          {/* Team grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Avdesh Mathur */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-bold text-white">Avdesh Mathur</h3>
                <p className="text-[#D4C37D]">Founder & CEO</p>
                <p className="text-gray-400 text-sm">
                  The visionary architect driving our boundless creativity.
                </p>
              </div>
            </motion.div>

            {/* Krishna Mathur */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-bold text-white">Krishna Mathur</h3>
                <p className="text-[#D4C37D]">CFO</p>
                <p className="text-gray-400 text-sm">
                  The strategic mind ensuring sustainable growth and impact.
                </p>
              </div>
            </motion.div>

            {/* Nitesh Mathur */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-bold text-white">Nitesh Mathur</h3>
                <p className="text-[#D4C37D]">COO</p>
                <p className="text-gray-400 text-sm">
                  The efficiency expert delivering world-class execution.
                </p>
              </div>
            </motion.div>

            {/* Emily Park */}
            <motion.div
              variants={staggerItem}
              className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-[#D4C37D]/30 transition-all duration-300"
            >
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-bold text-white">Emily Park</h3>
                <p className="text-[#D4C37D]">Lead Game Designer</p>
                <p className="text-gray-400 text-sm">
                  The gameplay guru crafting every moment with precision.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Join our team section */}
          <motion.div
            variants={staggerItem}
            className="text-center pt-12"
          >
            <p className="text-gray-300 mb-4">
              Want to join our league of innovators?
            </p>
            <p className="text-[#D4C37D]">
              Send your story and portfolio to jobs@infinitygamesstudio.in
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
