import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Game4() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-[#D4C37D]">Coming Soon</h1>
        </div>

        {/* About Us & Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* About Us */}
          <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold mb-4 text-[#D4C37D]">About Us</h3>
            <p className="text-slate-300">
              Infinity Games Studio is dedicated to creating immersive gaming experiences that push the boundaries of creativity and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold mb-4 text-[#D4C37D]">Quick Links</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <ul className="space-y-2">
                  <li>
                    <Link to="/" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/games" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      Games
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2">
                  <li>
                    <Link to="/legal" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      Legal
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link to="/cookies" className="text-slate-300 hover:text-[#D4C37D] transition-colors">
                      Cookies
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 