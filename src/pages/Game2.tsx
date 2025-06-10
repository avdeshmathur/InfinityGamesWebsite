import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaGooglePlay, FaAppStore } from "react-icons/fa";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Game2 = () => {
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
            Hop Jam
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
                src="/HopJamGif.gif"
                alt="Hop Jam Gameplay"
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
              Hop Jam is an exciting rhythm-based platformer that combines music and gameplay in a unique way. 
              Jump, hop, and jam to the beat as you navigate through vibrant levels filled with musical challenges. 
              Time your moves perfectly with the rhythm to create amazing combos and unlock special moves. 
              With its catchy soundtrack and addictive gameplay, Hop Jam offers an immersive experience that will keep you 
              coming back for more!
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
                onClick={() => window.open("https://play.google.com/store/apps/details?id=com.infinitygames.hopjam", "_blank")}
              >
                <FaGooglePlay className="text-xl" />
                Play Store
              </Button>
              
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
                onClick={() => window.open("https://apps.apple.com/app/hop-jam/id1234567890", "_blank")}
              >
                <FaAppStore className="text-xl" />
                App Store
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
                <li>• Rhythm-based gameplay mechanics</li>
                <li>• Catchy original soundtrack</li>
                <li>• Multiple game modes</li>
                <li>• Special power-ups and abilities</li>
                <li>• Global leaderboards</li>
                <li>• Daily challenges</li>
              </ul>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700/50">
              <h2 className="text-2xl font-bold mb-4 text-[#D4C37D]">Gameplay</h2>
              <ul className="space-y-2">
                <li>• Time your jumps with the beat</li>
                <li>• Create musical combos</li>
                <li>• Unlock new songs and levels</li>
                <li>• Master different game modes</li>
                <li>• Compete with friends</li>
                <li>• Collect musical power-ups</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Game2; 