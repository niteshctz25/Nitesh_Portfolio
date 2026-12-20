import { motion } from 'framer-motion';
import { Zap, Lock, Globe, Bot, Briefcase, Clock, Mail } from 'lucide-react';
import HighlightCard from './about/HighlightCard';
import KeyFocusCard from './about/KeyFocusCard';
import CurrentWorkCard from './about/CurrentWorkCard';

const AboutSection = ({ personalInfo }) => {
  const highlights = [
    { icon: Zap, text: 'Driver & Connector Testing', color: '#2563eb' },
    { icon: Lock, text: 'OAuth / JWT / SSO', color: '#0891b2' },
    { icon: Globe, text: 'REST & SOAP APIs', color: '#059669' },
    { icon: Bot, text: 'AI-Driven QA', color: '#7c3aed' }
  ];

  return (
    <section id="about" className="py-16 md:py-20 px-5 sm:px-8 bg-white border-t border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="section-label mb-3">01 — About</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#0f172a] leading-[1.12]">
              About Me
            </h2>
          </div>
          <p className="text-[#475569] text-sm md:text-base max-w-md">
            Building reliable test automation and AI-powered QA workflows.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Balanced Bio Card aligned top-to-bottom with right column */}
          <motion.div
            className="lg:col-span-6 flex"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#f8fafc] to-[#eff6ff] border border-[#dbeafe] rounded-2xl p-6 md:p-7 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.08)]">
              <div>
                <h3 className="text-2xl font-bold text-[#0f172a] tracking-tight mb-2.5">
                  {personalInfo.name}
                </h3>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5 text-sm">
                  <span className="inline-flex items-center gap-2 text-[#2563eb] font-semibold">
                    <Briefcase className="w-4 h-4" />
                    {personalInfo.role}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#475569] font-medium">
                    <Clock className="w-4 h-4" />
                    {personalInfo.experience} experience
                  </span>
                </div>

                <div className="h-px bg-[#dbeafe] mb-5" />

                <p className="text-[#334155] text-[15px] leading-relaxed">
                  {personalInfo.bio}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[#dbeafe]">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] hover:text-[#2563eb] transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-white border border-[#dbeafe] flex items-center justify-center shadow-sm">
                    <Mail className="w-4 h-4 text-[#2563eb]" />
                  </span>
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Core Expertise, Focus & Current Work */}
          <motion.div
            className="lg:col-span-6 flex flex-col justify-between gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h4 className="font-mono-tech text-[11px] font-medium uppercase tracking-widest text-[#475569] mb-2.5">
                Core Expertise
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {highlights.map((item, index) => (
                  <HighlightCard key={item.text} {...item} index={index} />
                ))}
              </div>
            </div>

            <KeyFocusCard />
            <CurrentWorkCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
