import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Phone,
  Twitter,
  Linkedin,
  Youtube,
  MessageCircle,
  Gamepad2,
  Send,
} from "lucide-react";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  hoverScale,
} from "@/lib/animations";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@infinitygames.studio",
    href: "mailto:hello@infinitygames.studio",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: null,
  },
];

const socialLinks = [
  { icon: Twitter, label: "Twitter", href: "#", color: "hover:text-blue-400" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "#",
    color: "hover:text-blue-600",
  },
  { icon: Youtube, label: "YouTube", href: "#", color: "hover:text-red-500" },
  {
    icon: MessageCircle,
    label: "Discord",
    href: "#",
    color: "hover:text-purple-400",
  },
];

const footerLinks = {
  Games: [
    "Cosmic Odyssey",
    "Shadow Realm",
    "Neon City Racers",
    "Mystic Legends",
  ],
  Company: ["About Us", "Team", "Careers", "Press Kit"],
  Support: ["Help Center", "Community", "Bug Reports", "Feature Requests"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "EULA"],
};

export const ContactSection = () => {
  return (
    <section className="bg-slate-900">
      {/* Contact Form Section */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-16"
          >
            {/* Section header */}
            <motion.div
              variants={staggerItem}
              className="text-center space-y-4"
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Get in{" "}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Touch
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Ready to collaborate, have questions, or just want to say hello?
                We'd love to hear from you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <motion.div variants={staggerItem} className="space-y-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white">Let's Talk</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Whether you're a potential partner, aspiring developer, or
                    passionate gamer, we're always excited to connect with
                    people who share our love for gaming.
                  </p>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={index}
                      variants={staggerItem}
                      className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">
                          {item.label}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-white hover:text-purple-400 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <div className="text-white">{item.value}</div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Social Links */}
                <motion.div variants={staggerItem} className="space-y-4">
                  <h4 className="text-lg font-semibold text-white">
                    Follow Us
                  </h4>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.href}
                        className={`w-12 h-12 bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-center text-gray-400 transition-colors ${social.color}`}
                        whileHover={hoverScale}
                        whileTap={{ scale: 0.95 }}
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div variants={staggerItem}>
                <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-300">
                            First Name
                          </label>
                          <Input
                            placeholder="Your first name"
                            className="bg-slate-900/50 border-slate-600 text-white placeholder:text-gray-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-300">
                            Last Name
                          </label>
                          <Input
                            placeholder="Your last name"
                            className="bg-slate-900/50 border-slate-600 text-white placeholder:text-gray-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">
                          Email
                        </label>
                        <Input
                          type="email"
                          placeholder="your.email@example.com"
                          className="bg-slate-900/50 border-slate-600 text-white placeholder:text-gray-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">
                          Subject
                        </label>
                        <Input
                          placeholder="What's this about?"
                          className="bg-slate-900/50 border-slate-600 text-white placeholder:text-gray-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">
                          Message
                        </label>
                        <Textarea
                          placeholder="Tell us more about your inquiry..."
                          rows={5}
                          className="bg-slate-900/50 border-slate-600 text-white placeholder:text-gray-500 resize-none"
                        />
                      </div>

                      <motion.div
                        whileHover={hoverScale}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </Button>
                      </motion.div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Logo and description */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Gamepad2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">
                  Infinity Games
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Creating immersive gaming experiences that push the boundaries
                of interactive entertainment since 2016.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 transition-colors ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Footer links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Infinity Games Studio. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};
