import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaGooglePlay, FaAppStore, FaDiscord, FaTwitter } from "react-icons/fa";

export default function Game4() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-[#D4C37D]">Coming Soon</h1>
        </div>

        {/* Available On & Join Community */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Available On */}
          <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold mb-4 text-[#D4C37D]">Available On</h3>
            <div className="flex gap-4">
              <Button variant="outline" className="border-slate-700 text-black hover:border-[#D4C37D] hover:text-[#D4C37D] transition-colors">
                <FaGooglePlay className="mr-2" />
                Google Play
              </Button>
              <Button variant="outline" className="border-slate-700 text-black hover:border-[#D4C37D] hover:text-[#D4C37D] transition-colors">
                <FaAppStore className="mr-2" />
                App Store
              </Button>
            </div>
          </div>

          {/* Join Community */}
          <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold mb-4 text-[#D4C37D]">Join the Community</h3>
            <p className="text-slate-300 mb-4">
              Connect with other players, share strategies, and stay updated on the latest news and events.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" className="border-slate-700 text-black hover:border-[#D4C37D] hover:text-[#D4C37D] transition-colors">
                <FaDiscord className="mr-2" />
                Discord
              </Button>
              <Button variant="outline" className="border-slate-700 text-black hover:border-[#D4C37D] hover:text-[#D4C37D] transition-colors">
                <FaTwitter className="mr-2" />
                Twitter
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 