import { motion } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { Briefcase, Clock, Zap, MapPin, ArrowDown, CheckCircle2, Cpu } from 'lucide-react';
import AnimatedBackground from './hero/AnimatedBackground';
import ProfileImage from './hero/ProfileImage';
import ContactModal from './ContactModal';

const HeroSection = ({ personalInfo }) => {
  const [text, setText] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isContactOpen, setIsContactOpen] = useState(false);
  const fullText = `Hi, I'm ${personalInfo.name}`;

  useEffect(() => {
    let index = 0;
    let timeout;

    const typeText = () => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
        timeout = setTimeout(typeText, 65);
      }
    };

    typeText();
    return () => clearTimeout(timeout);
  }, [fullText]);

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

  const chips = [
    { icon: Clock, text: `${personalInfo.experience} Experience` },
    { icon: Briefcase, text: 'QA-1 @ CData' },
    { icon: Zap, text: 'Driver Testing' },
    { icon: MapPin, text: 'Lucknow, India' }
  ];

  return (
    <section
      className="min-h-[100svh] flex items-center relative overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-20 px-4 sm:px-8 border-b border-[#e2e8f0]"
      onMouseMove={handleMouseMove}
    >
      <AnimatedBackground mousePosition={mousePosition} />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          {/* Left: Identity & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-mono-tech text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#0284c7] mb-2.5 sm:mb-4"
            >
              {personalInfo.role}
            </motion.p>

            <motion.h1
              className="text-[2rem] sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.1] text-[#0f172a] mb-3 sm:mb-4 min-h-[1.15em]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              {text}
              <motion.span
                className="inline-block w-[3px] h-[0.85em] bg-[#2563eb] ml-1 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </motion.h1>

            <motion.p
              className="text-base sm:text-xl font-medium text-[#334155] mb-3 sm:mb-5 tracking-tight"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
            >
              Engineering reliability, speed &amp; intelligent test automation
            </motion.p>

            <motion.p
              className="text-sm sm:text-[17px] text-[#475569] max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.45 }}
            >
              {personalInfo.bio}
            </motion.p>

            {/* Real metric & role chips: clean 2x2 grid on mobile, inline flex on desktop */}
            <motion.div
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 mb-6 sm:mb-9 max-w-sm sm:max-w-none mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.45 }}
            >
              {chips.map(({ icon: Icon, text: chipText }) => (
                <span
                  key={chipText}
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-lg bg-white border border-[#e2e8f0] text-[#0f172a] text-[11px] sm:text-xs font-medium shadow-[0_1px_2px_rgba(15,23,42,0.03)] whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5 text-[#2563eb] shrink-0" />
                  <span className="truncate">{chipText}</span>
                </span>
              ))}
            </motion.div>

            {/* Action buttons: stacked full-width on mobile */}
            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-3.5 max-w-sm sm:max-w-none mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.45 }}
            >
              <motion.button
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm sm:text-base transition-colors shadow-[0_12px_28px_-10px_rgba(37,99,235,0.5)]"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Projects
                <ArrowDown className="w-4 h-4" />
              </motion.button>
              <motion.button
                onClick={() => setIsContactOpen(true)}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-[#0f172a] text-[#0f172a] hover:text-white border border-[#cbd5e1] hover:border-[#0f172a] font-medium text-sm sm:text-base transition-colors"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Get in touch
              </motion.button>
            </motion.div>
          </div>

          {/* Right: Portrait with subtle real-project highlight cards */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <div className="relative">
              <ProfileImage profileImage={personalInfo.profileImage} name={personalInfo.name} />

              {/* Real project card 1: cdata-qa-mcp */}
              <motion.div
                initial={{ opacity: 0, x: -18, y: 8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="hidden sm:flex items-center gap-2.5 bg-white border border-[#e2e8f0] rounded-xl px-3.5 py-2 xl:px-4 xl:py-2.5 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.14)] absolute -left-2 bottom-4 xl:-left-8 xl:bottom-8"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <div className="text-left leading-tight">
                  <p className="font-mono-tech text-[11px] font-medium text-[#0f172a] whitespace-nowrap">cdata-qa-mcp</p>
                  <p className="text-[10px] text-[#64748b] whitespace-nowrap">MCP &amp; QA Hub</p>
                </div>
              </motion.div>

              {/* Real project card 2: StockAgent */}
              <motion.div
                initial={{ opacity: 0, x: 18, y: -8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.65, duration: 0.5 }}
                className="hidden sm:flex items-center gap-2.5 bg-white border border-[#e2e8f0] rounded-xl px-3.5 py-2 xl:px-4 xl:py-2.5 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.14)] absolute -right-2 top-4 xl:-right-6 xl:top-8"
              >
                <div className="w-7 h-7 rounded-lg bg-[#eff6ff] flex items-center justify-center shrink-0">
                  <Cpu className="w-4 h-4 text-[#2563eb]" />
                </div>
                <div className="text-left leading-tight">
                  <p className="font-mono-tech text-[11px] font-medium text-[#0f172a] whitespace-nowrap">StockAgent</p>
                  <p className="text-[10px] text-[#64748b] whitespace-nowrap">Python · Gemini AI</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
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
