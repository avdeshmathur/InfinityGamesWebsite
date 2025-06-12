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
        >
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-white">
                Smash N Collect
              </h2>
              <p className="text-xl text-gray-300">
                Experience the thrill of destruction and collection in this action-packed game. Smash, collect, and upgrade your way to victory!
              </p>
              <div className="flex gap-4">
                <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                  Play Now
                </Button>
                <Button variant="outline" className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/game1.jpg"
                alt="Smash N Collect Gameplay"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Key Features
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4C37D] flex items-center justify-center mt-1">
                    <span className="text-slate-900 font-bold">✓</span>
                  </div>
                  <p className="text-gray-300">Dynamic destruction physics for satisfying gameplay</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4C37D] flex items-center justify-center mt-1">
                    <span className="text-slate-900 font-bold">✓</span>
                  </div>
                  <p className="text-gray-300">Multiple game modes and challenges</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4C37D] flex items-center justify-center mt-1">
                    <span className="text-slate-900 font-bold">✓</span>
                  </div>
                  <p className="text-gray-300">Progressive difficulty system</p>
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Gameplay
              </h2>
              <p className="text-gray-300">
                Master the art of destruction and collection. Each level presents unique challenges and opportunities to upgrade your abilities.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <h3 className="text-[#D4C37D] font-semibold mb-2">Levels</h3>
                  <p className="text-gray-300">50+ unique challenges</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <h3 className="text-[#D4C37D] font-semibold mb-2">Upgrades</h3>
                  <p className="text-gray-300">20+ power-ups</p>
                </div>
              </div>
            </div>
          </div>

          {/* Community Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Join the Community
              </h2>
              <p className="text-gray-300">
                Connect with fellow players, share strategies, and compete in global leaderboards. Be part of our growing community of Smash N Collect enthusiasts.
              </p>
              <div className="flex gap-4">
                <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                  Join Discord
                </Button>
                <Button variant="outline" className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10">
                  View Leaderboards
                </Button>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Available On
              </h2>
              <div className="flex gap-4">
                <Button variant="outline" className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10">
                  <FaGooglePlay className="mr-2" />
                  Google Play
                </Button>
                <Button variant="outline" className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10">
                  <FaAppStore className="mr-2" />
                  App Store
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Panel */}
      <div className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">About Us</h3>
              <p className="text-gray-400">
                Infinity Games Studio is dedicated to creating immersive gaming experiences that push the boundaries of creativity and innovation.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Home</Link></li>
                <li><Link to="/games" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Games</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-[#D4C37D] transition-colors">About</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/privacy-policy" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms-of-service" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Terms of Service</Link></li>
                <li><Link to="/cookies" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Cookies</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Connect With Us</h3>
              <div className="flex space-x-4">
                <a
                  href="https://discord.gg/infinitygames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#D4C37D] transition-colors"
                >
                  <FaDiscord className="text-2xl" />
                </a>
                <a
                  href="https://twitter.com/infinitygames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#D4C37D] transition-colors"
                >
                  <FaTwitter className="text-2xl" />
                </a>
                <button className="text-gray-400 hover:text-[#D4C37D] transition-colors">
                  <FaLinkedin className="text-2xl" />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Infinity Games Studio. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game1; 