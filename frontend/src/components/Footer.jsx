import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Instagram, Download, Mail, ArrowDownLeft } from 'lucide-react';
import SocialLink from './footer/SocialLink';
import ContactModal from './ContactModal';

const Footer = ({ personalInfo }) => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: personalInfo.github,
      color: 'hover:text-white hover:border-white/40'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: personalInfo.linkedin,
      color: 'hover:text-[#60a5fa] hover:border-[#60a5fa]/60'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: personalInfo.instagram,
      color: 'hover:text-pink-400 hover:border-pink-400/60'
    },
    {
      name: 'Email',
      icon: Mail,
      url: `mailto:${personalInfo.email}`,
      color: 'hover:text-emerald-400 hover:border-emerald-400/60'
    }
  ];

  const quickLinks = ['About', 'Projects', 'Technologies', 'Roadmap', 'Certificates'];
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="relative bg-[#0f172a] text-white overflow-hidden">
        {/* Smooth curved transition from white canvas into slate-navy footer */}
        <div className="w-full overflow-hidden leading-none bg-[#0f172a]">
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-14 md:h-16 block"
            aria-hidden="true"
          >
            <path
              d="M0,0 L1440,0 L1440,12 Q720,96 0,12 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 md:pt-20 pb-10">
          {/* Headline with monogram badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div className="flex items-start sm:items-center gap-4 sm:gap-6">
              <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#2563eb] flex items-center justify-center shrink-0 text-white text-xl sm:text-2xl font-medium tracking-tight">
                NS
              </div>
              <div>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-medium tracking-[-0.035em] leading-[1.04]">
                  Let&apos;s work
                  <br />
                  together
                </h2>
                <div className="flex items-center gap-2 text-white/70 text-sm mt-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for opportunities
                </div>
              </div>
            </div>
            <ArrowDownLeft className="hidden md:block w-8 h-8 text-white/60 mb-3" />
          </motion.div>

          {/* Horizontal rule with overlapping circular Get in Touch CTA */}
          <div className="relative flex items-center my-10">
            <div className="w-full h-px bg-white/15" />
            <motion.button
              type="button"
              onClick={() => setIsContactOpen(true)}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.96 }}
              className="absolute right-4 sm:right-12 md:right-20 w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm sm:text-base transition-colors shadow-[0_20px_50px_-10px_rgba(37,99,235,0.55)] flex items-center justify-center text-center px-4"
            >
              Get in touch
            </motion.button>
          </div>

          {/* Ghost pill action buttons + Quick Links */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pt-12 pb-14">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 text-white hover:bg-[#2563eb] hover:border-[#2563eb] transition-colors text-sm font-medium"
              >
                <Mail className="w-4 h-4" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0f172a] hover:border-white transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>

            <div>
              <p className="text-[#94a3b8] uppercase tracking-wider text-xs mb-3 md:text-right">
                Quick Links
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {quickLinks.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-white/75 hover:text-[#60a5fa] transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom baseline metadata */}
          <div className="pt-8 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs">
              <div>
                <p className="text-[#94a3b8] uppercase tracking-wider mb-1">Edition</p>
                <p className="text-white/90 font-medium">
                  © {currentYear} {personalInfo.name}. All rights reserved.
                </p>
              </div>
              <div>
                <p className="text-[#94a3b8] uppercase tracking-wider mb-1">Location</p>
                <p className="text-white/90 font-medium">Lucknow, India</p>
              </div>
              <div className="flex items-center gap-1.5 text-white/75 pt-3 md:pt-4">
                <span>Built with</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <span>and React</span>
              </div>
            </div>

            <div>
              <p className="text-[#94a3b8] uppercase tracking-wider text-xs mb-2 md:text-right">
                Socials
              </p>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <SocialLink key={social.name} social={social} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        personalInfo={personalInfo}
      />
    </>
  );
};

export default Footer;
