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

  return (
    <section id="roadmap" className="py-24 px-5 sm:px-8 bg-[#f8fafc] border-t border-[#e2e8f0] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label mb-4">04 — Journey</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#0f172a]">
            Experience Roadmap
          </h2>
        </motion.div>

        <div className="relative">
          {/* Hairline Vertical Timeline */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-[#cbd5e1] transform md:-translate-x-1/2" />

          <div className="space-y-10">
            {roadmapEvents.map((event, index) => {
              const Icon = iconMap[event.icon];
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={event.year}
                  className={`relative flex items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-5/12 ml-14 md:ml-0">
                    <motion.div
                      className="editorial-card p-6 md:p-7"
                      whileHover={{ y: -3 }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        {Icon && (
                          <div className="w-9 h-9 rounded-xl bg-[#2563eb]/10 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-[#2563eb]" />
                          </div>
                        )}
                        <span className="text-sm font-semibold text-[#2563eb] tabular-nums tracking-wide">
                          {event.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-medium text-[#0f172a] tracking-tight mb-2">
                        {event.title}
                      </h3>
                      <p className="text-[#475569] text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      className="w-3.5 h-3.5 rounded-full bg-[#2563eb] ring-4 ring-[#f8fafc] z-10"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 + 0.15 }}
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
