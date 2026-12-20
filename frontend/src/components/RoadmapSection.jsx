import { motion } from 'framer-motion';
import { Rocket, Code, Brain, Briefcase, Sparkles } from 'lucide-react';

const RoadmapSection = ({ roadmapEvents }) => {
  const iconMap = {
    rocket: Rocket,
    code: Code,
    brain: Brain,
    briefcase: Briefcase,
    sparkles: Sparkles
  };

  const stepThemes = [
    { bg: '#eef2ff', border: '#c7d2fe', text: '#3730a3' },
    { bg: '#ecfdf5', border: '#a7f3d0', text: '#047857' },
    { bg: '#f5f3ff', border: '#ddd6fe', text: '#6d28d9' },
    { bg: '#f0f9ff', border: '#bae6fd', text: '#0369a1' },
    { bg: '#ecfeff', border: '#a5f3fc', text: '#0e7490' }
  ];

  return (
    <section id="roadmap" className="py-16 md:py-20 px-5 sm:px-8 bg-[#f8fafc] border-t border-[#e2e8f0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="section-label mb-3">04 — Journey</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#0f172a]">
              Experience Roadmap
            </h2>
          </div>
          <p className="text-[#475569] text-sm md:text-base max-w-md">
            Key milestones from programming fundamentals to AI-driven QA automation.
          </p>
        </motion.div>

        <div className="relative">
          {/* Hairline Vertical Timeline */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-[#cbd5e1] md:-translate-x-1/2" />

          <div className="space-y-4 md:space-y-5">
            {roadmapEvents.map((event, index) => {
              const Icon = iconMap[event.icon];
              const isEven = index % 2 === 0;
              const theme = stepThemes[index % stepThemes.length];

              return (
                <motion.div
                  key={event.year}
                  className={`relative flex items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  {/* Compact Content Card */}
                  <div className="w-full md:w-[calc(50%-2rem)] pl-11 md:pl-0">
                    <motion.div
                      whileHover={{ y: -2 }}
                      style={{
                        background: `linear-gradient(145deg, ${theme.bg} 0%, #ffffff 78%)`,
                        borderColor: theme.border
                      }}
                      className="p-5 rounded-2xl border shadow-[0_3px_12px_-6px_rgba(15,23,42,0.08)] hover:shadow-[0_14px_28px_-12px_rgba(15,23,42,0.14)] transition-all duration-250"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {Icon && (
                            <div
                              className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm"
                              style={{ border: `1px solid ${theme.border}` }}
                            >
                              <Icon className="w-4 h-4" style={{ color: theme.text }} />
                            </div>
                          )}
                          <h3 className="text-[15px] sm:text-base font-bold text-[#0f172a] tracking-tight">
                            {event.title}
                          </h3>
                        </div>
                        <span
                          className="font-mono-tech text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/90 tabular-nums shrink-0"
                          style={{ color: theme.text, border: `1px solid ${theme.border}` }}
                        >
                          {event.year}
                        </span>
                      </div>
                      <p className="text-[#475569] text-[13px] leading-relaxed sm:pl-10">
                        {event.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      className="w-3 h-3 rounded-full ring-4 ring-[#f8fafc] z-10"
                      style={{ backgroundColor: theme.text }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 + 0.1 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
