import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaGooglePlay, FaAppStore, FaGlobe } from "react-icons/fa";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Game1 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Button
              variant="ghost"
              className="text-[#D4C37D] hover:text-[#F5E6A3] hover:bg-[#D4C37D]/10"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </motion.div>

          <h1 className="text-5xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3]">
            Smash N Collect
          </h1>
          
          {/* Game Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8 relative group"
          >
            <div className="relative overflow-hidden rounded-xl border border-slate-700/50">
              <motion.img
                src="/SmashNCollectGif.gif"
                alt="Smash N Collect Gameplay"
                className="w-full h-auto object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              {/* Glow effect on hover */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 rounded-lg p-8 mb-8 shadow-xl border border-slate-700/50"
          >
            <p className="text-xl mb-6 leading-relaxed">
              Smash N Collect is a lively arcade game where your mission is to destroy and collect colourful items. 
              Tap on two or more connected identical objects to smash them and trigger powerful combos. 
              Enjoy the dynamic physics that adds excitement to every move. As you progress, explore beautiful locations, 
              solve countless puzzles, and participate in thrilling events. This simple yet captivating adventure offers 
              endless fun and hours of joyful gameplay!
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
                onClick={() => window.open("https://play.google.com/store/apps/details?id=com.infinitygames.smashncollect", "_blank")}
              >
                <FaGooglePlay className="text-xl" />
                Play Store
              </Button>
              
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
                onClick={() => window.open("https://apps.apple.com/app/smash-n-collect/id1234567890", "_blank")}
              >
                <FaAppStore className="text-xl" />
                App Store
              </Button>
              
              <Button
                className="bg-[#D4C37D] hover:bg-[#F5E6A3] text-slate-900 px-6 py-3 rounded-lg flex items-center gap-2"
                onClick={() => window.open("https://www.crazygames.com/game/smash-n-collect-kfn", "_blank")}
              >
                <FaGlobe className="text-xl" />
                Play on CrazyGames
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700/50">
              <h2 className="text-2xl font-bold mb-4 text-[#D4C37D]">Features</h2>
              <ul className="space-y-2">
                <li>• Dynamic physics-based gameplay</li>
                <li>• Beautiful locations to explore</li>
                <li>• Countless puzzles to solve</li>
                <li>• Thrilling events and challenges</li>
                <li>• Powerful combo system</li>
                <li>• Colorful and engaging visuals</li>
              </ul>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700/50">
              <h2 className="text-2xl font-bold mb-4 text-[#D4C37D]">Gameplay</h2>
              <ul className="space-y-2">
                <li>• Match and smash identical objects</li>
                <li>• Create powerful combos</li>
                <li>• Progress through multiple levels</li>
                <li>• Unlock new locations and challenges</li>
                <li>• Compete in special events</li>
                <li>• Master the physics mechanics</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Game1; 