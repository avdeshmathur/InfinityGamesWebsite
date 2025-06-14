import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, FileText, Clock, Globe, Key, Gamepad2, Scale, UserCheck, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { FaDiscord, FaTwitter, FaLinkedin } from "react-icons/fa";
import { Footer } from "@/components/Footer";

const sections = [
  {
    id: "definitions",
    title: "Definitions",
    icon: FileText,
    content: [
      "Services: The Site, downloadable games, in-game features, forums, APIs, social features, and any other products or services we offer.",
      "Content: All text, images, audio, video, code, game assets, user-generated content, and other materials you find on or submit to the Services.",
      "Account: Your registered user profile, including associated username, password, and email.",
      "Virtual Currency / Goods: Any in-game currency, items, skins, boosts, or other digital goods purchasable or earned in our games."
    ],
  },
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    icon: UserCheck,
    content: [
      "By accessing or using the Services, you acknowledge that you have read, understood, and agree to be bound by these Terms and all policies referenced herein.",
      "If you are accepting these Terms on behalf of an entity, you represent and warrant that you have authority to bind that entity to these Terms."
    ],
  },
  {
    id: "changes",
    title: "Changes to the Terms",
    icon: Clock,
    content: [
      "We may modify these Terms at any time. Revised Terms will be posted here with a new 'Last updated' date.",
      "If you have an Account, we may notify you via email or an in-app notice of material changes.",
      "Continued use of the Services after the effective date constitutes acceptance."
    ],
  },
  {
    id: "license",
    title: "License Grant & Restrictions",
    icon: Key,
    content: [
      "We grant you a limited, non-exclusive, non-transferable, revocable license to download, install, and play our games on compatible devices.",
      "You must not copy, modify, distribute, reverse-engineer, or create derivative works of our games.",
      "You must not use bots, hacks, cheats, or any unauthorized third-party software.",
      "You must not remove, obscure, or alter any copyright or proprietary notices."
    ],
  },
  {
    id: "account",
    title: "Account Registration & Security",
    icon: Lock,
    content: [
      "You must be at least 13 years old (or the legal age in your jurisdiction) to register an Account.",
      "You agree to provide accurate, current, and complete information and to keep your Account secure.",
      "You are solely responsible for all activity under your Account."
    ],
  },
  {
    id: "purchases",
    title: "Purchases, Virtual Currency & Refunds",
    icon: Scale,
    content: [
      "All purchases of Virtual Currency or Goods are final except where otherwise required by law.",
      "Virtual Currency has no cash value and cannot be redeemed for real-world money.",
      "Any promotional or bonus currency may expire or be revoked at our discretion.",
      "For inquiries, please contact support@infinitygamesstudio.in."
    ],
  },
  {
    id: "content",
    title: "User-Generated Content",
    icon: FileText,
    content: [
      "You retain ownership of content you submit (forum posts, screenshots, mods), but grant us a perpetual, worldwide, royalty-free, sublicensable license to use, modify, distribute, and display it.",
      "We reserve the right to remove, modify, or refuse to publish any UGC at our sole discretion."
    ],
  },
  {
    id: "conduct",
    title: "Community Code of Conduct",
    icon: Shield,
    content: [
      "Do not harass, defame, or threaten others.",
      "Do not post hate speech, obscene, or illegal content.",
      "Do not exploit or spam.",
      "Violation may result in warnings, temporary suspensions, or permanent bans."
    ],
  },
  {
    id: "ip",
    title: "Intellectual Property",
    icon: Key,
    content: [
      "All game code, artwork, audio, trademarks ('Infinity Games Studio' logo), trade names, and site content are our exclusive property or licensed to us.",
      "Unauthorized use of our IP is strictly prohibited."
    ],
  },
  {
    id: "contact",
    title: "Contact Information",
    icon: Mail,
    content: [
      "If you have questions or concerns about these Terms, please contact us at:",
      "Infinity Games Studio",
      "Email: contactinfinitygamesstudio@gmail.com",
      "Address: 123 Gaming Street, Gaming City, GC 12345"
    ],
  }
];

const TermsOfService = () => {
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Terms of{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Service
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              These Terms of Service govern your access to and use of Infinity Games Studio's website and services.
            </p>
            <p className="text-gray-400">Last updated: June 12, 2025</p>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {/* Introduction */}
            <motion.div variants={staggerItem} className="space-y-6">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Agreement to Terms
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  These Terms of Service ("Terms") govern your access to and use of the website at infinitygamesstudio.in (the "Site") and any related games, services, features, forums, APIs, downloads, or other content provided by Infinity Games Studio ("we," "us," or "our"). By visiting, accessing, or using any part of our Site or Services, you ("you," "User," or "Player") agree to be bound by these Terms and our Privacy Policy. If you do not agree, please do not use our Site or Services.
                </p>
              </div>
            </motion.div>

            {/* Terms Sections */}
            <motion.div variants={staggerContainer} className="space-y-8">
              {sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  variants={staggerItem}
                  className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#D4C37D] to-[#F5E6A3] rounded-lg flex items-center justify-center">
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {section.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <div className="w-2 h-2 bg-[#D4C37D] rounded-full mt-2 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Information */}
            <motion.div variants={staggerItem}>
              <div className="bg-gradient-to-r from-[#D4C37D]/10 to-[#F5E6A3]/10 border border-[#D4C37D]/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Questions About These Terms?
                </h3>
                <p className="text-gray-300 mb-6">
                  If you have any questions about these Terms of Service, please don't hesitate to contact our support team at contactinfinitygamesstudio@gmail.com
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                    Contact Support
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10"
                  >
                    Legal Inquiries
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={staggerItem}>
              <div className="bg-slate-800/30 border border-slate-700/30 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-4">
                  Related Policies
                </h4>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/privacy-policy"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/cookies"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    Cookie Policy
                  </Link>
                  <Link
                    to="/eula"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    End User License Agreement
                  </Link>
                  <Link
                    to="/community-guidelines"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    Community Guidelines
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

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

      {/* Add Footer at the bottom */}
      <Footer />
    </div>
  );
};

export default TermsOfService; 