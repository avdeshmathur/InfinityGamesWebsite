import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaDiscord, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

const Careers = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Hero Section */}
      <div className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] to-[#0A0A0A] z-10" />
        <div className="absolute inset-0 bg-[url('/images/careers-bg.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative z-20 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Careers at Infinity Games Studio
          </motion.h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          {/* No Open Positions Section */}
          <section className="text-center">
            <h2 className="text-3xl font-bold mb-6">No Open Positions Right Now</h2>
            <p className="text-gray-300 text-lg">
              Thank you for your interest in joining the Infinity Games Studio team! At the moment, we don't have any roles open—but we're always looking for passionate, creative folks to help us build unforgettable gaming experiences.
            </p>
          </section>

          {/* Why Work With Us Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8">Why Work With Us?</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
                <p className="text-gray-300">
                  We craft immersive games that blend hand-painted art with dynamic systems—transporting players to mythic worlds. If you love games that tell powerful stories and push technical boundaries, you'll fit right in.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4">Studio Culture</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#1a1a1a] p-6 rounded-lg">
                    <h4 className="text-xl font-semibold mb-2">Collaborative Spirit</h4>
                    <p className="text-gray-300">We believe the best ideas come from open, cross-discipline teamwork: artists, designers, and engineers sit side by side.</p>
                  </div>
                  <div className="bg-[#1a1a1a] p-6 rounded-lg">
                    <h4 className="text-xl font-semibold mb-2">Continuous Learning</h4>
                    <p className="text-gray-300">Monthly "deep-dive" workshops let anyone teach a new tool, technique, or design philosophy.</p>
                  </div>
                  <div className="bg-[#1a1a1a] p-6 rounded-lg">
                    <h4 className="text-xl font-semibold mb-2">Work-Life Balance</h4>
                    <p className="text-gray-300">Flexible hours and remote-friendly policies keep our creative engines fueled without burnout.</p>
                  </div>
                  <div className="bg-[#1a1a1a] p-6 rounded-lg">
                    <h4 className="text-xl font-semibold mb-2">Player-First Mindset</h4>
                    <p className="text-gray-300">Every feature starts with "How will this delight, surprise, or challenge our players?"</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What We Value Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8">What We Value</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Creativity & Curiosity</h3>
                <p className="text-gray-300">Whether you're a UI designer dreaming up new HUD layouts or a coder prototyping a novel AI system, we want your bold ideas.</p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Ownership & Initiative</h3>
                <p className="text-gray-300">We hire self-starters who see a problem and dive in to solve it.</p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Respect & Humility</h3>
                <p className="text-gray-300">Great games come from respectful debate and the humility to admit when you're wrong.</p>
              </div>
            </div>
          </section>

          {/* How to Connect Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8">How to Connect</h2>
            <p className="text-gray-300 mb-6">
              Even if there's no role right now, we'd love to hear from you! Submit your résumé, portfolio, or a brief note about what drives you—and we'll keep you in mind as soon as positions open.
            </p>
            <div className="bg-[#1a1a1a] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Send your speculative application to:</h3>
              <p className="text-gray-300 mb-4">contactinfinitygamesstudio@gmail.com</p>
              <h4 className="text-lg font-semibold mb-2">Please include:</h4>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Your name and contact info</li>
                <li>A 1-paragraph "why I'm excited about Infinity Games Studio"</li>
                <li>Relevant work samples or links (ArtStation, GitHub, published games, writing samples)</li>
              </ul>
            </div>
          </section>

          {/* Perks & Benefits Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8">Perks & Benefits</h2>
            <p className="text-gray-300 mb-6">When we do hire, here's what you can expect:</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Competitive Compensation</h3>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Flexible Remote/Office Hybrid Options</h3>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Health & Wellness Stipends</h3>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Game Night & Community Events</h3>
                <p className="text-gray-300">(playtests, jams, developer talks)</p>
              </div>
            </div>
          </section>

          {/* Stay in Touch Section */}
          <section>
            <h2 className="text-3xl font-bold mb-8">Stay in Touch</h2>
            <p className="text-gray-300 mb-6">
              Follow us on social channels for updates on new roles, game launches, and behind-the-scenes peeks:
            </p>
            <div className="flex justify-center gap-6">
              <a
                href="https://discord.gg/infinitygames"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#5865F2] hover:bg-[#4752C4] text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
              >
                <FaDiscord className="text-xl" />
                Join Discord
              </a>
              <a
                href="https://twitter.com/infinitygames"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
              >
                <FaTwitter className="text-xl" />
                Follow on Twitter
              </a>
              <button
                className="bg-[#0077B5] hover:bg-[#006399] text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
              >
                <FaLinkedin className="text-xl" />
                LinkedIn
              </button>
            </div>
          </section>

          {/* Closing Message */}
          <section className="text-center">
            <p className="text-gray-300 text-lg">
              Thank you for considering Infinity Games Studio. We look forward to building the future of gaming—together!
            </p>
          </section>
        </motion.div>
      </div>

      {/* Bottom Panel */}
      <div className="bg-[#1a1a1a] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">About Us</h3>
              <p className="text-gray-400">
                Infinity Games Studio is dedicated to creating immersive gaming experiences that push the boundaries of creativity and innovation.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/games" className="text-gray-400 hover:text-white transition-colors">Games</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">Cookies</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
              <div className="flex space-x-4">
                <a
                  href="https://discord.gg/infinitygames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaDiscord className="text-2xl" />
                </a>
                <a
                  href="https://twitter.com/infinitygames"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaTwitter className="text-2xl" />
                </a>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <FaLinkedin className="text-2xl" />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Infinity Games Studio. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers; 