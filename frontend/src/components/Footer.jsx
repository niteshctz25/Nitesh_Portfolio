import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Instagram, Download, Mail, ArrowUpRight } from 'lucide-react';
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
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="w-full h-8 sm:h-10 md:h-12 block"
            aria-hidden="true"
          >
            <path
              d="M0,0 L1440,0 L1440,10 Q720,76 0,10 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 md:pt-12 pb-8">
          {/* Compact top row: monogram + headline + aligned CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/15"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#2563eb] flex items-center justify-center shrink-0 text-white text-lg sm:text-xl font-bold tracking-tight shadow-[0_10px_28px_-6px_rgba(37,99,235,0.55)]">
                NS
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08]">
                  Let&apos;s work together
                </h2>
                <div className="flex items-center gap-2 text-white/70 text-xs sm:text-sm mt-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for opportunities
                </div>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={() => setIsContactOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm transition-colors shadow-[0_14px_32px_-8px_rgba(37,99,235,0.55)] shrink-0"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </motion.div>

          {/* Middle row: action pills + Quick Links cleanly aligned */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-7 border-b border-white/15">
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white hover:bg-[#2563eb] hover:border-[#2563eb] transition-colors text-xs sm:text-sm font-medium break-all sm:break-normal"
              >
                <Mail className="w-4 h-4 shrink-0" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white hover:bg-white hover:text-[#0f172a] hover:border-white transition-colors text-xs sm:text-sm font-medium"
              >
                <Download className="w-4 h-4 shrink-0" />
                Download Resume
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
              <span className="font-mono-tech text-[11px] text-[#94a3b8] uppercase tracking-wider mr-1">
                Links
              </span>
              {quickLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/75 hover:text-[#60a5fa] transition-colors font-medium"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom metadata baseline */}
          <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75">
              <p className="font-medium text-white/90">
                © {currentYear} {personalInfo.name}. All rights reserved.
              </p>
              <span className="hidden sm:inline text-white/25">•</span>
              <p>Lucknow, India</p>
              <span className="hidden sm:inline text-white/25">•</span>
              <div className="inline-flex items-center gap-1.5">
                <span>Built with</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <span>and React</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <SocialLink key={social.name} social={social} />
              ))}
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
