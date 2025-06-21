import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Mail,
  MapPin,
  Phone,
  Twitter,
  Linkedin,
  Youtube,
  MessageCircle,
  Gamepad2,
  ExternalLink,
  Infinity,
  MessageSquare,
  MessageSquareMore,
} from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  hoverScale,
} from "@/lib/animations";
import { Variants } from "framer-motion";
import { Footer } from "@/components/Footer";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contactinfinitygames\nstudio@gmail.com",
    href: "mailto:contactinfinitygamesstudio@gmail.com",
  },
  {
    icon: FaDiscord,
    label: "Discord",
    value: "Become Member",
    href: "https://discord.gg/CdEQ6gpmrA",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Rajasthan, India",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://x.com/Devs_InfinityGS",
    color: "hover:text-blue-400",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "#",
    color: "hover:text-blue-600",
  },
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCDgRriSefSmgnAUJSHvMfFw",
    color: "hover:text-red-500",
  },
  {
    icon: MessageCircle,
    label: "Discord",
    href: "https://discord.com/channels/1381878410690691103/1381879878256955392",
    color: "hover:text-[#D4C37D]",
  },
];

const footerLinks = {
  Games: [
    { name: "Smash N Collect", href: "/games/smash-n-collect" },
    { name: "Hop Jam", href: "/games/hop-jam" },
    { name: "Game 3", href: "/games/game3" },
    { name: "Game 4", href: "/games/game4" },
  ],
  Company: [
    { name: "About Us", href: "#about", isScroll: true },
    { name: "Team", href: "#team", isScroll: true },
    { name: "Careers", href: "/careers", isExternal: true },
    { name: "Press Kit", href: "#" },
  ],
  Support: [
    {
      name: "Help Center",
      href: "https://discord.com/channels/1381878410690691103/1382587897684689010",
      isExternal: true,
    },
    {
      name: "Community",
      href: "https://discord.gg/CdEQ6gpmrA",
      isExternal: true,
    },
    {
      name: "Bug Reports",
      href: "https://discord.com/channels/1381878410690691103/1381880142086803466",
      isExternal: true,
    },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy-policy", isExternal: true },
    { name: "Terms of Service", href: "/terms-of-service", isExternal: true },
    { name: "Cookie Policy", href: "/cookies", isExternal: true },
  ],
};

export const ContactSection = () => {
  return (
    <section
      id="contact"
      className="bg-slate-900 relative scroll-mt-16 mt-8 shadow-2xl"
    >
      {/* Cool corner overlap effect */}
      <div
        className="absolute -top-8 left-0 right-0 h-16 bg-slate-900"
        style={{
          clipPath: "polygon(0 100%, 15% 0%, 85% 0%, 100% 100%)",
        }}
      />
      {/* Infinity pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-[#D4C37D] text-8xl">∞</div>
        <div className="absolute bottom-20 right-20 text-[#D4C37D] text-6xl rotate-45">
          ∞
        </div>
        <div className="absolute top-1/2 left-1/2 text-[#D4C37D] text-9xl transform -translate-x-1/2 -translate-y-1/2 rotate-12">
          ∞
        </div>
      </div>

      {/* Contact Information Section */}
      <div className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {/* Section header */}
            <motion.div
              variants={staggerItem}
              className="text-center space-y-4"
            >
              <h2 className="text-5xl sm:text-6xl font-bold text-white">
                Get in{" "}
                <span className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] bg-clip-text text-transparent">
                  Touch
                </span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
                Ready to collaborate, have questions, or just want to say hello?
                We'd love to hear from you.
              </p>
            </motion.div>

            {/* Contact cards */}
            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            >
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <Card
                    className="bg-slate-800/50 border-slate-700/50 hover:bg-slate-800/70 transition-all duration-300 h-full hover:border-[#D4C37D]/30 cursor-pointer relative overflow-hidden group"
                    onClick={() =>
                      item.href &&
                      window.open(item.href, "_blank", "noopener,noreferrer")
                    }
                  >
                    {/* Glow effect on hover */}
                    <motion.div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                    {/* Floating particles effect */}
                    <motion.div
                      className="absolute top-2 right-2 w-2 h-2 bg-[#D4C37D]/50 rounded-full opacity-0 group-hover:opacity-100"
                      animate={{
                        y: [0, -20, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    />
                    <CardContent className="p-8 text-center space-y-4 relative z-10">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-[#D4C37D] to-[#F5E6A3] rounded-xl flex items-center justify-center mx-auto"
                        whileHover={{ rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <item.icon className="w-8 h-8 text-slate-900" />
                      </motion.div>
                      <div>
                        <div className="text-lg font-semibold text-white mb-2">
                          {item.label}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-300 hover:text-[#D4C37D] transition-colors whitespace-pre-line"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <div className="text-gray-300">{item.value}</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={staggerItem}
              className="text-center space-y-6"
            >
              <h3 className="text-2xl font-bold text-white">
                Follow Our Journey
              </h3>
              <div className="flex justify-center gap-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-14 h-14 bg-slate-800/50 border border-slate-700/50 rounded-xl flex items-center justify-center text-gray-400 transition-colors ${social.color} hover:border-[#D4C37D]/30 relative overflow-hidden group`}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    {/* Glow effect on hover */}
                    <motion.div className="absolute inset-0 bg-gradient-to-br from-[#D4C37D]/5 to-[#F5E6A3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                    {/* Floating particles effect */}
                    <motion.div
                      className="absolute top-1 right-1 w-1 h-1 bg-[#D4C37D]/50 rounded-full opacity-0 group-hover:opacity-100"
                      animate={{
                        y: [0, -10, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    />
                    <social.icon className="w-6 h-6 relative z-10" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={staggerItem} className="text-center">
              <motion.div whileHover={hoverScale} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#D4C37D] to-[#F5E6A3] hover:from-[#B8A65C] hover:to-[#D4C37D] text-slate-900 border-0 px-8 py-3 font-semibold"
                  onClick={() =>
                    window.open(
                      "mailto:contactinfinitygamesstudio@gmail.com",
                      "_blank",
                    )
                  }
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Send us a Message
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Use the Footer component */}
      <Footer />
    </section>
  );
};
