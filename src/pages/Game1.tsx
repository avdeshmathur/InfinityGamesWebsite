import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaGooglePlay, FaAppStore, FaGlobe, FaDiscord, FaTwitter, FaLinkedin } from "react-icons/fa";
import { ArrowLeft } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

const Game1 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      {/* Back button */}
      <div className="fixed top-4 left-4 z-50">
        <Button
          variant="ghost"
          className="text-[#D4C37D] hover:text-[#F5E6A3] hover:bg-[#D4C37D]/10"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </div>
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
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

      {/* Bottom Panel */}
      <div className="bg-[#1a1a1a] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">About Us</h3>
              <p className="text-gray-400">
                Infinity Games Studio is dedicated to creating immersive gaming experiences that push the boundaries of creativity and innovation.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/games" className="text-gray-400 hover:text-white transition-colors">Games</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">Cookies</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
              <div className="flex space-x-4">
                <a
                  href="https://discord.gg/infinitygames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaDiscord className="text-2xl" />
                </a>
                <a
                  href="https://twitter.com/infinitygames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaTwitter className="text-2xl" />
                </a>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <FaLinkedin className="text-2xl" />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Infinity Games Studio. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game1; 