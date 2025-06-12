import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Eye, Lock, UserCheck, Mail, FileText, Clock, Globe, Key, Gamepad2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { FaDiscord, FaTwitter, FaLinkedin, FaArrowLeft } from "react-icons/fa";

const sections = [
  {
    id: "live-games",
    title: "Our Live Games",
    icon: Gamepad2,
    content: [
      "Currently, the following games are live and covered by this privacy policy:",
      "• Smash N Collect",
      "• Hop Jam"
    ],
  },
  {
    id: "data-controller",
    title: "Data Controller",
    icon: UserCheck,
    content: [
      "Infinity Games Studio is the data controller responsible for your personal data.",
      "Contact Us: contactinfinitygamesstudio@gmail.com"
    ],
  },
  {
    id: "information-collection",
    title: "Information We Collect",
    icon: Eye,
    content: [
      "Personal Identifiers (Advertising IDs, IP address, Device ID)",
      "Device Information (make, model, OS version, settings)",
      "Usage & Interaction Data (game activity, ad interactions, crash logs)",
      "Location Data (approximate location, time zone, language preferences)",
      "In-App Purchase Data (transaction details, payment history)",
      "Cookies and Tracking Technologies"
    ],
  },
  {
    id: "data-collection",
    title: "How We Collect Data",
    icon: FileText,
    content: [
      "Directly from You: When you interact with our Services",
      "Automatically: Via device sensors, SDKs, and tracking technologies",
      "From Third Parties: Through analytics, advertising, and payment processing partners"
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services & SDKs",
    icon: Globe,
    content: [
      "Analytics Providers: YSO Corp SDK, Tenjin, GameAnalytics",
      "Advertising Networks: AppLovin, AdColony, Chartboost, Facebook Ads, Google AdMob, Unity Ads, IronSource, and others",
      "Payment Processors: Google Play In-App Billing"
    ],
  },
  {
    id: "data-protection",
    title: "Data Protection & Security",
    icon: Lock,
    content: [
      "We implement reasonable technical and organizational measures to protect your data",
      "Data is encrypted and protected with access controls",
      "Regular security audits and updates",
      "No system is 100% secure, but we take reasonable precautions"
    ],
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    icon: Shield,
    content: [
      "Access your personal data",
      "Correct inaccurate data",
      "Request deletion of your data",
      "Restrict or object to processing",
      "Data portability",
      "Withdraw consent at any time"
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    icon: Clock,
    content: [
      "Personal data retained for up to 13 months after collection",
      "Longer retention for legal compliance or legitimate business needs",
      "Purchase-related data may be retained longer for accounting purposes",
      "Anonymized data may be kept indefinitely for statistical purposes"
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    icon: Mail,
    content: [
      "For questions, concerns, or requests regarding this Privacy Policy:",
      "Email: contactinfinitygamesstudio@gmail.com"
    ],
  }
];

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-[#D4C37D] to-slate-900">
      {/* Back button */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center text-white hover:text-[#D4C37D] transition-colors">
              <FaArrowLeft className="mr-2" />
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Header */}
      <header className="py-8 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Privacy{" "}
              <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Infinity Games Studio is committed to protecting your privacy. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-gray-400">Last updated: April 9, 2025</p>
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
                  Our Commitment to Privacy
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  Infinity Games Studio ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal data when you use our mobile games and related services (collectively, "Services"), including Smash N Collect and Hop Jam. By downloading, installing, or using our Services, you agree to the practices described in this Privacy Policy. If you do not agree, please do not use our Services.
                </p>
              </div>
            </motion.div>

            {/* Privacy Sections */}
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
                  Questions About This Policy?
                </h3>
                <p className="text-gray-300 mb-6">
                  If you have any questions about this privacy policy or our data practices, please don't hesitate to contact our privacy team at contactinfinitygamesstudio@gmail.com
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0">
                    Contact Privacy Team
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#D4C37D]/50 text-[#D4C37D] hover:bg-[#D4C37D]/10"
                  >
                    Data Request Form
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
                  <a
                    href="#"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    Terms of Service
                  </a>
                  <a
                    href="#"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    Cookie Policy
                  </a>
                  <a
                    href="#"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    End User License Agreement
                  </a>
                  <a
                    href="#"
                    className="text-[#D4C37D] hover:text-[#B8A65C] transition-colors"
                  >
                    Community Guidelines
                  </a>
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

export default PrivacyPolicy;
