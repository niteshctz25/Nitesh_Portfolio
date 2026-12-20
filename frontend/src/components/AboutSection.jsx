import { motion } from 'framer-motion';
import { Zap, Lock, Globe, Bot, Briefcase, MapPin, Mail } from 'lucide-react';
import HighlightCard from './about/HighlightCard';
import KeyFocusCard from './about/KeyFocusCard';
import CurrentWorkCard from './about/CurrentWorkCard';

const AboutSection = ({ personalInfo }) => {
  const highlights = [
    { icon: Zap, text: 'Driver & Connector Testing', color: '#4d55ea' },
    { icon: Lock, text: 'OAuth / JWT / SSO', color: '#0891b2' },
    { icon: Globe, text: 'REST & SOAP APIs', color: '#059669' },
    { icon: Bot, text: 'AI-Driven QA', color: '#7c3aed' }
  ];

  return (
    <section id="about" className="py-24 px-5 sm:px-8 bg-white border-t border-[#1b1c20]/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label mb-4">01 — About</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#1b1c20] max-w-3xl leading-[1.12]">
            Building reliable test automation and AI-powered QA workflows.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Bio Editorial Card */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="bg-[#f3f4f5] border border-[#1b1c20]/10 rounded-2xl p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-medium text-[#1b1c20] tracking-tight mb-3">
                {personalInfo.name}
              </h3>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-sm">
                <span className="inline-flex items-center gap-2 text-[#4d55ea] font-medium">
                  <Briefcase className="w-4 h-4" />
                  {personalInfo.role}
                </span>
                <span className="inline-flex items-center gap-2 text-[#5f636b]">
                  <MapPin className="w-4 h-4" />
                  {personalInfo.experience} experience
                </span>
              </div>

              <div className="h-px bg-[#1b1c20]/12 mb-6" />

              <p className="text-[#1b1c20]/85 text-base md:text-lg leading-relaxed mb-8">
                {personalInfo.bio}
              </p>

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#1b1c20] hover:text-[#4d55ea] transition-colors border-b border-[#1b1c20]/25 hover:border-[#4d55ea] pb-1"
              >
                <Mail className="w-4 h-4" />
                {personalInfo.email}
              </a>
            </div>
          </motion.div>

          {/* Right: Core Expertise, Focus & Current Work */}
          <motion.div
            className="lg:col-span-6 space-y-6"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div>
              <h4 className="text-xs font-medium uppercase tracking-widest text-[#5f636b] mb-4">
                Core Expertise
              </h4>
              <div className="grid grid-cols-2 gap-4">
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
