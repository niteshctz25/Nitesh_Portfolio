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

  const categoryThemes = {
    'Languages': {
      gradient: 'linear-gradient(145deg, #eef2ff 0%, #e0e7ff 100%)',
      border: '#c7d2fe',
      text: '#3730a3',
      iconBg: '#ffffff',
      iconShadow: '0 8px 20px -6px rgba(55, 48, 163, 0.28)'
    },
    'Web': {
      gradient: 'linear-gradient(145deg, #ecfdf5 0%, #d1fae5 100%)',
      border: '#a7f3d0',
      text: '#047857',
      iconBg: '#ffffff',
      iconShadow: '0 8px 20px -6px rgba(4, 120, 87, 0.28)'
    },
    'Backend/APIs': {
      gradient: 'linear-gradient(145deg, #f5f3ff 0%, #ede9fe 100%)',
      border: '#ddd6fe',
      text: '#6d28d9',
      iconBg: '#ffffff',
      iconShadow: '0 8px 20px -6px rgba(109, 40, 217, 0.28)'
    },
    'Auth': {
      gradient: 'linear-gradient(145deg, #fffbeb 0%, #fef3c7 100%)',
      border: '#fde68a',
      text: '#b45309',
      iconBg: '#ffffff',
      iconShadow: '0 8px 20px -6px rgba(180, 83, 9, 0.28)'
    },
    'Testing': {
      gradient: 'linear-gradient(145deg, #fff1f2 0%, #ffe4e6 100%)',
      border: '#fecdd3',
      text: '#be123c',
      iconBg: '#ffffff',
      iconShadow: '0 8px 20px -6px rgba(190, 18, 60, 0.28)'
    },
    'AI/LLM': {
      gradient: 'linear-gradient(145deg, #ecfeff 0%, #cffafe 100%)',
      border: '#a5f3fc',
      text: '#0e7490',
      iconBg: '#ffffff',
      iconShadow: '0 8px 20px -6px rgba(14, 116, 144, 0.28)'
    },
    'Cloud & DB': {
      gradient: 'linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 100%)',
      border: '#bae6fd',
      text: '#0369a1',
      iconBg: '#ffffff',
      iconShadow: '0 8px 20px -6px rgba(3, 105, 161, 0.28)'
    }
  };

  const statsData = [
    { label: 'Languages', count: technologies.filter(t => t.category === 'Languages').length },
    { label: 'Technologies', count: technologies.length },
    { label: 'Specialties', count: categories.length },
    { label: 'Years Exp.', count: '3+' }
  ];

  return (
    <section id="technologies" className="py-24 px-5 sm:px-8 bg-gradient-to-b from-white via-[#f8fafc] to-white border-t border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label mb-4">03 — Technologies &amp; Skills</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#0f172a] mb-3">
            Technical Stack
          </h2>
          <p className="text-[#475569] text-base max-w-2xl">
            Core languages, testing tools, AI workflows, and cloud platforms grouped by domain.
          </p>
        </motion.div>

        {/* One soft-tinted square box per category with all its skills grouped together */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((category, index) => {
            const categoryTechs = technologies.filter(tech => tech.category === category);
            const Icon = categoryIcons[category] || Code;
            const theme = categoryThemes[category] || categoryThemes['Languages'];

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.015 }}
                style={{
                  background: theme.gradient,
                  borderColor: theme.border
                }}
                className="relative sm:aspect-square p-6 rounded-2xl border flex flex-col items-center justify-center gap-4 text-center shadow-[0_4px_16px_-6px_rgba(15,23,42,0.08)] hover:shadow-[0_20px_38px_-14px_rgba(15,23,42,0.16)] transition-all duration-300"
              >
                <span
                  className="absolute top-4 right-4 font-mono-tech text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/80 tabular-nums"
                  style={{ color: theme.text }}
                >
                  {String(categoryTechs.length).padStart(2, '0')}
                </span>

                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    backgroundColor: theme.iconBg,
                    boxShadow: theme.iconShadow
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: theme.text }} />
                </div>

                <h3 className="text-lg font-bold text-[#0f172a] tracking-tight">
                  {category}
                </h3>

                <div className="flex flex-wrap justify-center gap-2">
                  {categoryTechs.map((tech) => (
                    <span
                      key={tech.name}
                      className="px-3 py-1.5 rounded-lg bg-white/95 border border-white text-xs font-semibold shadow-[0_1px_4px_rgba(15,23,42,0.06)]"
                      style={{ color: theme.text }}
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
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {statsData.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-gradient-to-br from-[#f8fafc] to-[#eff6ff] border border-[#dbeafe] p-6 text-center md:text-left"
            >
              <div className="text-4xl md:text-5xl font-bold text-[#0f172a] tabular-nums tracking-tight mb-1">
                {stat.count}
              </div>
              <div className="font-mono-tech text-[11px] font-medium text-[#0284c7] uppercase tracking-widest">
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
