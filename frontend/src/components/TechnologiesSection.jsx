import { motion } from 'framer-motion';
import { Code, Database, Lock, TestTube, Brain, Globe, Cloud } from 'lucide-react';

const TechnologiesSection = ({ technologies }) => {
  const categories = [...new Set(technologies.map(tech => tech.category))];

  const categoryIcons = {
    'Languages': Code,
    'Web': Globe,
    'Backend/APIs': Database,
    'Auth': Lock,
    'Testing': TestTube,
    'AI/LLM': Brain,
    'Cloud & DB': Cloud
  };

  const categoryColors = {
    'Languages': { bg: '#eef0ff', text: '#4d55ea' },
    'Web': { bg: '#ecfdf5', text: '#059669' },
    'Backend/APIs': { bg: '#f5f3ff', text: '#7c3aed' },
    'Auth': { bg: '#fff7ed', text: '#d97706' },
    'Testing': { bg: '#fff1f2', text: '#e11d48' },
    'AI/LLM': { bg: '#ecfeff', text: '#0891b2' },
    'Cloud & DB': { bg: '#f0f9ff', text: '#0284c7' }
  };

  const statsData = [
    { label: 'Languages', count: technologies.filter(t => t.category === 'Languages').length },
    { label: 'Technologies', count: technologies.length },
    { label: 'Specialties', count: categories.length },
    { label: 'Years Exp.', count: '3+' }
  ];

  return (
    <section id="technologies" className="py-24 px-5 sm:px-8 bg-white border-t border-[#1b1c20]/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label mb-4">03 — Technologies & Skills</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#1b1c20] mb-3">
            Technical Stack
          </h2>
          <p className="text-[#5f636b] text-base max-w-2xl">
            Core languages, testing tools, AI workflows, and cloud platforms grouped by domain.
          </p>
        </motion.div>

        {/* One square box per category with all its skills grouped together */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((category, index) => {
            const categoryTechs = technologies.filter(tech => tech.category === category);
            const Icon = categoryIcons[category] || Code;
            const palette = categoryColors[category] || categoryColors['Languages'];

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="editorial-card sm:aspect-square p-6 flex flex-col items-center justify-center gap-4 text-center"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: palette.bg }}
                >
                  <Icon className="w-6 h-6" style={{ color: palette.text }} />
                </div>
                <h3 className="text-lg font-semibold text-[#1b1c20] tracking-tight">
                  {category}
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {categoryTechs.map((tech) => (
                    <span
                      key={tech.name}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: palette.bg,
                        color: palette.text
                      }}
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-14 pt-12 border-t border-[#1b1c20]/10 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {statsData.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <div className="text-4xl md:text-5xl font-medium text-[#1b1c20] tabular-nums tracking-tight mb-1">
                {stat.count}
              </div>
              <div className="text-xs font-medium text-[#5f636b] uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
