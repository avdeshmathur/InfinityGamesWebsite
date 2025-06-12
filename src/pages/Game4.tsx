import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaGooglePlay, FaAppStore, FaDiscord, FaTwitter, FaLinkedin, FaArrowLeft } from "react-icons/fa";
import { ArrowLeft } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

const Game4 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#D4C37D] to-slate-900">
      {/* Header */}
      <header className="py-8 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </header>
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-slate-800/50 rounded-xl p-8 shadow-xl border border-slate-700/50">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-white">
                  Game 4
                </h2>
                <p className="text-xl text-gray-300">
                  Experience the next level of mobile gaming with our upcoming title. Stay tuned for an innovative gameplay experience that will redefine your expectations.
                </p>
                <div className="flex gap-4">
                  <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                    Coming Soon
                  </Button>
                  <Button variant="outline" className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-8 shadow-xl border border-slate-700/50">
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src="/game4.jpg"
                  alt="Game 4 Preview"
                  className="rounded-lg shadow-2xl w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Gameplay Section */}
          <div className="bg-slate-800/50 rounded-xl p-8 shadow-xl border border-slate-700/50 mb-8">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Gameplay
              </h2>
              <p className="text-gray-300">
                Get ready for an immersive gaming experience that combines innovative mechanics with stunning visuals. Stay tuned for more details about the gameplay.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <h3 className="text-[#D4C37D] font-semibold mb-2">Release</h3>
                  <p className="text-gray-300">Coming 2024</p>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <h3 className="text-[#D4C37D] font-semibold mb-2">Platforms</h3>
                  <p className="text-gray-300">iOS & Android</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features Section */}
          <div className="bg-slate-800/50 rounded-xl p-8 shadow-xl border border-slate-700/50 mb-8">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Key Features
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4C37D] flex items-center justify-center mt-1">
                    <span className="text-slate-900 font-bold">✓</span>
                  </div>
                  <p className="text-gray-300">Innovative gameplay mechanics</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4C37D] flex items-center justify-center mt-1">
                    <span className="text-slate-900 font-bold">✓</span>
                  </div>
                  <p className="text-gray-300">Stunning visual effects</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4C37D] flex items-center justify-center mt-1">
                    <span className="text-slate-900 font-bold">✓</span>
                  </div>
                  <p className="text-gray-300">Engaging multiplayer modes</p>
                </li>
              </ul>
            </div>
          </div>

          {/* Available On Section */}
          <div className="bg-slate-800/50 rounded-xl p-8 mb-8 shadow-xl border border-slate-700/50">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Available On
              </h2>
              <div className="flex gap-4">
                <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                  <FaGooglePlay className="mr-2" />
                  Google Play
                </Button>
                <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                  <FaAppStore className="mr-2" />
                  App Store
                </Button>
              </div>
            </div>
          </div>

          {/* Join Community Section */}
          <div className="bg-slate-800/50 rounded-xl p-8 mb-8 shadow-xl border border-slate-700/50">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">
                Join the Community
              </h2>
              <p className="text-gray-300">
                Connect with other players, share your achievements, and stay updated with the latest news and updates.
              </p>
              <div className="flex gap-4">
                <Button variant="outline" className="border-slate-700 text-white hover:border-[#D4C37D] hover:text-[#D4C37D] transition-colors">
                  <FaDiscord className="mr-2" />
                  Discord
                </Button>
                <Button variant="outline" className="border-slate-700 text-white hover:border-[#D4C37D] hover:text-[#D4C37D] transition-colors">
                  <FaTwitter className="mr-2" />
                  Twitter
                </Button>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://discord.gg/infinitygames"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-[#D4C37D] hover:bg-[#D4C37D]/90 rounded-lg transition-colors"
            >
              Join the Community
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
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
                <li><Link to="/#hero" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Home</Link></li>
                <li><Link to="/#games" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Games</Link></li>
                <li><Link to="/#about" className="text-gray-400 hover:text-[#D4C37D] transition-colors">About</Link></li>
                <li><Link to="/#contact" className="text-gray-400 hover:text-[#D4C37D] transition-colors">Contact</Link></li>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game4; 