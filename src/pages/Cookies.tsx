import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, FileText, Clock, Globe, Key, Cookie, Settings, UserCheck, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { FaDiscord, FaTwitter, FaLinkedin } from "react-icons/fa";

const sections = [
  {
    id: "what-are-cookies",
    title: "What Are Cookies",
    icon: Cookie,
    content: [
      "Cookies are small text files that are stored on your device when you visit our website.",
      "They help us provide you with a better experience by remembering your preferences and settings.",
      "We use both session cookies (temporary) and persistent cookies (longer-term)."
    ],
  },
  {
    id: "types-of-cookies",
    title: "Types of Cookies We Use",
    icon: Settings,
    content: [
      "Essential Cookies: Required for basic website functionality and security.",
      "Functional Cookies: Remember your preferences and settings.",
      "Analytics Cookies: Help us understand how visitors use our website.",
      "Marketing Cookies: Used to deliver relevant advertisements and track marketing campaign performance."
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Cookies",
    icon: FileText,
    content: [
      "To remember your preferences and settings.",
      "To analyze website traffic and user behavior.",
      "To improve our website's performance and user experience.",
      "To deliver personalized content and advertisements.",
      "To maintain security and prevent fraud."
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Cookies",
    icon: Globe,
    content: [
      "We use trusted third-party services that may set their own cookies:",
      "Google Analytics for website analytics",
      "Social media platforms for sharing features",
      "Advertising networks for relevant ads",
      "These third parties have their own privacy policies."
    ],
  },
  {
    id: "cookie-controls",
    title: "Cookie Controls",
    icon: Settings,
    content: [
      "You can control and manage cookies through your browser settings.",
      "You can delete cookies at any time through your browser.",
      "Disabling certain cookies may affect website functionality.",
      "We provide a cookie consent banner for managing preferences."
    ],
  },
  {
    id: "data-retention",
    title: "Cookie Retention",
    icon: Clock,
    content: [
      "Session cookies are deleted when you close your browser.",
      "Persistent cookies remain until they expire or are deleted.",
      "Analytics cookies typically last for 13 months.",
      "Marketing cookies may last up to 2 years."
    ],
  },
  {
    id: "your-rights",
    title: "Your Rights",
    icon: Shield,
    content: [
      "You have the right to accept or decline cookies.",
      "You can withdraw your consent at any time.",
      "You can request information about the cookies we use.",
      "You can request deletion of your cookie data."
    ],
  },
  {
    id: "updates",
    title: "Updates to Cookie Policy",
    icon: Clock,
    content: [
      "We may update this Cookie Policy from time to time.",
      "Changes will be posted on this page with a new 'Last updated' date.",
      "We encourage you to review this policy periodically.",
      "Continued use of our website after changes constitutes acceptance."
    ],
  },
  {
    id: "contact",
    title: "Contact Information",
    icon: Mail,
    content: [
      "If you have questions about our use of cookies, please contact us at:",
      "Infinity Games Studio",
      "123 Gaming Street",
      "Gaming City, GC 12345",
      "Email: contactinfinitygamesstudio@gmail.com"
    ],
  }
];

const Cookies = () => {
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
              Cookie{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Learn about how we use cookies and similar technologies to enhance your experience on our website.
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
                  Our Cookie Policy
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  This Cookie Policy explains how Infinity Games Studio ("we," "us," or "our") uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.
                </p>
              </div>
            </motion.div>

            {/* Cookie Sections */}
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
                  Questions About Cookies?
                </h3>
                <p className="text-gray-300 mb-6">
                  If you have any questions about our use of cookies or this Cookie Policy, please don't hesitate to contact our privacy team at privacy@infinitygamesstudio.in
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                    Contact Privacy Team
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10"
                  >
                    Cookie Settings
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
                    to="/terms-of-service"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    Terms of Service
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
    </div>
  );
};

export default Cookies; 