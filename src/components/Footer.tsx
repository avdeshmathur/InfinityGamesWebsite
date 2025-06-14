import { motion } from "framer-motion";
import { Twitter, Linkedin, Youtube, MessageCircle } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { staggerContainer, staggerItem } from "@/lib/animations";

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
    { name: "Help Center", href: "https://discord.com/channels/1381878410690691103/1382587897684689010", isExternal: true },
    { name: "Community", href: "https://discord.gg/CdEQ6gpmrA", isExternal: true },
    { name: "Bug Reports", href: "https://discord.com/channels/1381878410690691103/1381880142086803466", isExternal: true },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy-policy", isExternal: true },
    { name: "Terms of Service", href: "/terms-of-service", isExternal: true },
    { name: "Cookie Policy", href: "/cookies", isExternal: true },
  ],
};

const socialLinks = [
  { 
    icon: Twitter, 
    label: "Twitter", 
    href: "https://x.com/Devs_InfinityGS", 
    color: "hover:text-blue-400" 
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

export const Footer = () => {
  return (
    <footer className="border-t border-slate-900 relative z-10 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo and description */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#D4C37D] to-[#F5E6A3] rounded-lg flex items-center justify-center">
                <img src="/logo.png" alt="Infinity Games Logo" className="w-8 h-8" />
              </div>
              <span className="text-xl font-bold text-white">
                Infinity Games
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Creating immersive gaming experiences since 2025.
            </p>
          </div>

          {/* Footer links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-3">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#D4C37D] transition-colors text-sm"
                      target={link.isExternal ? "_blank" : undefined}
                      rel={link.isExternal ? "noopener noreferrer" : undefined}
                      onClick={(e) => {
                        if (link.isScroll) {
                          e.preventDefault();
                          const element = document.getElementById(link.href.substring(1));
                          if (element) {
                            const headerOffset = 100;
                            const elementPosition = element.getBoundingClientRect().top;
                            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                            window.scrollTo({
                              top: Math.max(0, offsetPosition),
                              behavior: "smooth"
                            });
                          }
                        }
                      }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-slate-900 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Infinity Games Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}; 