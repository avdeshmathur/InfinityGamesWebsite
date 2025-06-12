import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, ArrowLeft } from "lucide-react";
import { staggerContainer, fadeIn, staggerItem } from "@/lib/animations";
import { Link } from "react-router-dom";

export default function Careers() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Back to Home Button */}
      <div className="fixed top-4 left-4 z-50">
        <Link to="/">
          <Button
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#D4C37D]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#F5E6A3]/10 rounded-full blur-3xl" />
        </div>

        <div className="container relative">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h1
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Join Our Team
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-lg text-gray-400 mb-8"
            >
              Be part of our journey in creating amazing gaming experiences
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Current Openings Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              variants={staggerItem}
              className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 md:p-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Current Openings
              </h2>
              <p className="text-gray-400 mb-8">
                We're always looking for talented individuals to join our team. While we don't have any current openings, we'd love to hear from you if you're passionate about game development.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0 px-8 py-3 font-semibold"
                  onClick={() => window.open('mailto:contactinfinitygamesstudio@gmail.com', '_blank')}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Send us your Resume
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="container">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-4xl mx-auto"
          >
            <motion.h2
              variants={fadeIn}
              className="text-3xl font-bold text-white text-center mb-12"
            >
              Why Join Infinity Games Studio?
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Creative Freedom",
                  description: "Express your creativity and bring your ideas to life in our games."
                },
                {
                  title: "Learning & Growth",
                  description: "Continuous learning opportunities and professional development."
                },
                {
                  title: "Collaborative Environment",
                  description: "Work with passionate individuals in a supportive team environment."
                },
                {
                  title: "Innovation",
                  description: "Be part of creating innovative gaming experiences that players love."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6"
                >
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
} 