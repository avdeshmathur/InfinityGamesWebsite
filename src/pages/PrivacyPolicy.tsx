import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Eye, Lock, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const sections = [
  {
    id: "information-collection",
    title: "Information We Collect",
    icon: Eye,
    content: [
      "Personal information you provide when creating an account or contacting us",
      "Game play data and statistics to improve our games and services",
      "Device information and technical data for performance optimization",
      "Communication preferences and support interactions",
    ],
  },
  {
    id: "information-use",
    title: "How We Use Your Information",
    icon: UserCheck,
    content: [
      "Provide and maintain our gaming services and support",
      "Improve game performance and develop new features",
      "Communicate with you about updates, events, and promotions",
      "Ensure security and prevent fraud or abuse",
    ],
  },
  {
    id: "data-protection",
    title: "Data Protection & Security",
    icon: Lock,
    content: [
      "We implement industry-standard security measures to protect your data",
      "Your personal information is encrypted both in transit and at rest",
      "We regularly audit our security practices and update protocols",
      "Access to your data is strictly limited to authorized personnel",
    ],
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    icon: Shield,
    content: [
      "Access, update, or delete your personal information at any time",
      "Opt-out of marketing communications while maintaining account access",
      "Request a copy of your data or account deletion",
      "Contact our privacy team with any questions or concerns",
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="py-8 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/">
            <Button
              variant="outline"
              className="mb-6 border-slate-600 text-gray-300 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Privacy{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Your privacy is important to us. This policy explains how we
              collect, use, and protect your information.
            </p>
            <p className="text-gray-400">Last updated: December 2024</p>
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
                  At Infinity Games Studio, we are committed to protecting your
                  privacy and ensuring transparency about how we handle your
                  personal information. This privacy policy outlines our
                  practices regarding the collection, use, and protection of
                  your data when you use our games and services.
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
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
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
                        <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Information */}
            <motion.div variants={staggerItem}>
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Questions About This Policy?
                </h3>
                <p className="text-gray-300 mb-6">
                  If you have any questions about this privacy policy or our
                  data practices, please don't hesitate to contact our privacy
                  team.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0">
                    Contact Privacy Team
                  </Button>
                  <Button
                    variant="outline"
                    className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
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
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Terms of Service
                  </a>
                  <a
                    href="#"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Cookie Policy
                  </a>
                  <a
                    href="#"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    End User License Agreement
                  </a>
                  <a
                    href="#"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Community Guidelines
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
