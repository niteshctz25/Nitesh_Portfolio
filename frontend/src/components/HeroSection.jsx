import { motion } from 'framer-motion';
import { useState, useCallback } from 'react';
import { Code, Database, Zap, Globe, ArrowDownRight } from 'lucide-react';
import AnimatedBackground from './hero/AnimatedBackground';
import ProfileImage from './hero/ProfileImage';
import StatCard from './hero/StatCard';
import ContactModal from './ContactModal';

const HeroSection = ({ personalInfo }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const stats = [
    { icon: Code, label: 'Experience', value: personalInfo.experience },
    { icon: Database, label: 'Role', value: 'QA Engineer' },
    { icon: Zap, label: 'Focus', value: 'Driver & AI QA' }
  ];

  return (
    <section
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-20 px-5 sm:px-8"
      onMouseMove={handleMouseMove}
    >
      <AnimatedBackground mousePosition={mousePosition} />

      {/* Reference-inspired docked location hanger pill (desktop) */}
      <motion.div
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex items-center gap-4 bg-[#17181c] text-white pl-7 pr-3 py-3 rounded-r-full absolute left-0 top-[44%] z-20 shadow-[0_14px_34px_-10px_rgba(23,24,28,0.35)]"
      >
        <div className="text-left leading-tight">
          <p className="text-[11px] text-white/65">Located in</p>
          <p className="text-sm font-medium">Lucknow, India</p>
        </div>
        <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
          <Globe className="w-5 h-5 text-white globe-spin" />
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
        <ProfileImage profileImage={personalInfo.profileImage} name={personalInfo.name} />

        {/* Mobile location badge */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="inline-flex lg:hidden items-center gap-2 bg-[#17181c] text-white px-4 py-1.5 rounded-full text-xs font-medium mb-6"
        >
          <Globe className="w-3.5 h-3.5 globe-spin" />
          <span>Lucknow, India</span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-medium tracking-[-0.035em] leading-[1.06] text-[#1b1c20] mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.55 }}
        >
          Hi, I&apos;m {personalInfo.name}
        </motion.h1>

        <motion.div
          className="inline-flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-medium text-[#4d55ea] mb-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.5 }}
        >
          <ArrowDownRight className="w-5 h-5" />
          <span>{personalInfo.role}</span>
        </motion.div>

        <motion.p
          className="text-base sm:text-lg text-[#5f636b] max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.5 }}
        >
          {personalInfo.bio}
        </motion.p>

        {/* Action buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.5 }}
        >
          <motion.button
            onClick={scrollToProjects}
            className="px-7 py-3.5 rounded-full bg-[#4d55ea] hover:bg-[#363dbd] text-white font-medium text-sm sm:text-base transition-colors shadow-[0_12px_28px_-10px_rgba(77,85,234,0.55)]"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Projects
          </motion.button>
          <motion.button
            onClick={() => setIsContactOpen(true)}
            className="px-7 py-3.5 rounded-full bg-white hover:bg-[#1b1c20] text-[#1b1c20] hover:text-white border border-[#1b1c20]/20 font-medium text-sm sm:text-base transition-colors"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Get in touch
          </motion.button>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.5 }}
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        personalInfo={personalInfo}
      />
    </section>
  );
};

export default HeroSection;
