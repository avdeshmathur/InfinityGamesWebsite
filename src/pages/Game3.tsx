import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { BackToHomeButton } from "@/components/BackToHomeButton";

export default function Game3() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#D4C37D] to-slate-900">
      {/* Header */}
      <header className="py-8 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackToHomeButton />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Game{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Three
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the thrill of our third game.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-[#D4C37D]">
              Coming Soon
            </h1>
          </div>
        </motion.div>
      </div>

      {/* Footer (Copied from Game2) */}
      <Footer />
    </div>
  );
}
