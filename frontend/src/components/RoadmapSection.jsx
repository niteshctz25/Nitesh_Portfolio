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
    <section id="roadmap" className="py-24 px-5 sm:px-8 bg-[#f3f4f5] border-t border-[#1b1c20]/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label mb-4">04 — Journey</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#1b1c20]">
            Experience Roadmap
          </h2>
        </motion.div>

        <div className="relative">
          {/* Hairline Vertical Timeline */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-[#1b1c20]/15 transform md:-translate-x-1/2" />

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
                          <div className="w-9 h-9 rounded-xl bg-[#4d55ea]/10 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-[#4d55ea]" />
                          </div>
                        )}
                        <span className="text-sm font-semibold text-[#4d55ea] tabular-nums tracking-wide">
                          {event.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-medium text-[#1b1c20] tracking-tight mb-2">
                        {event.title}
                      </h3>
                      <p className="text-[#5f636b] text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-5 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      className="w-3.5 h-3.5 rounded-full bg-[#4d55ea] ring-4 ring-[#f3f4f5] z-10"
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
