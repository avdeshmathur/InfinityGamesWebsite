import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaGooglePlay, FaAppStore, FaGlobe } from "react-icons/fa";

const Game1 = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Smash N Collect
          </h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-800 rounded-lg p-8 mb-8 shadow-xl"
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
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2"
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
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">Features</h2>
              <ul className="space-y-2">
                <li>• Dynamic physics-based gameplay</li>
                <li>• Beautiful locations to explore</li>
                <li>• Countless puzzles to solve</li>
                <li>• Thrilling events and challenges</li>
                <li>• Powerful combo system</li>
                <li>• Colorful and engaging visuals</li>
              </ul>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">Gameplay</h2>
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