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
      iconShadow: '0 6px 14px -4px rgba(55, 48, 163, 0.25)'
    },
    'Web': {
      gradient: 'linear-gradient(145deg, #ecfdf5 0%, #d1fae5 100%)',
      border: '#a7f3d0',
      text: '#047857',
      iconShadow: '0 6px 14px -4px rgba(4, 120, 87, 0.25)'
    },
    'Backend/APIs': {
      gradient: 'linear-gradient(145deg, #f5f3ff 0%, #ede9fe 100%)',
      border: '#ddd6fe',
      text: '#6d28d9',
      iconShadow: '0 6px 14px -4px rgba(109, 40, 217, 0.25)'
    },
    'Auth': {
      gradient: 'linear-gradient(145deg, #fffbeb 0%, #fef3c7 100%)',
      border: '#fde68a',
      text: '#b45309',
      iconShadow: '0 6px 14px -4px rgba(180, 83, 9, 0.25)'
    },
    'Testing': {
      gradient: 'linear-gradient(145deg, #fff1f2 0%, #ffe4e6 100%)',
      border: '#fecdd3',
      text: '#be123c',
      iconShadow: '0 6px 14px -4px rgba(190, 18, 60, 0.25)'
    },
    'AI/LLM': {
      gradient: 'linear-gradient(145deg, #ecfeff 0%, #cffafe 100%)',
      border: '#a5f3fc',
      text: '#0e7490',
      iconShadow: '0 6px 14px -4px rgba(14, 116, 144, 0.25)'
    },
    'Cloud & DB': {
      gradient: 'linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 100%)',
      border: '#bae6fd',
      text: '#0369a1',
      iconShadow: '0 6px 14px -4px rgba(3, 105, 161, 0.25)'
    }
  };

  const statsData = [
    { label: 'Languages', count: technologies.filter(t => t.category === 'Languages').length },
    { label: 'Technologies', count: technologies.length },
    { label: 'Specialties', count: categories.length },
    { label: 'Years Exp.', count: '3+' }
  ];

  // Use a balanced 4 + 3 full-width bento frame when there are 7 categories so no slot sits empty
  const topRow = categories.slice(0, 4);
  const bottomRow = categories.slice(4);

  const renderCategoryCard = (category, index) => {
    const categoryTechs = technologies.filter(tech => tech.category === category);
    const Icon = categoryIcons[category] || Code;
    const theme = categoryThemes[category] || categoryThemes['Languages'];

    return (
      <motion.div
        key={category}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: index * 0.04 }}
        whileHover={{ y: -3 }}
        style={{
          background: theme.gradient,
          borderColor: theme.border
        }}
        className="h-full p-4 xl:p-5 rounded-2xl border flex flex-col justify-between gap-3.5 xl:gap-4 shadow-[0_3px_12px_-6px_rgba(15,23,42,0.08)] hover:shadow-[0_14px_28px_-12px_rgba(15,23,42,0.16)] transition-all duration-250"
      >
        {/* Header row: icon badge + title + count */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-white flex items-center justify-center shrink-0"
              style={{ boxShadow: theme.iconShadow }}
            >
              <Icon className="w-4 h-4 xl:w-5 xl:h-5" style={{ color: theme.text }} />
            </div>
            <h3 className="text-sm xl:text-[15px] font-bold text-[#0f172a] tracking-tight leading-tight">
              {category}
            </h3>
          </div>
          <span
            className="font-mono-tech text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/85 tabular-nums shrink-0"
            style={{ color: theme.text }}
          >
            {String(categoryTechs.length).padStart(2, '0')}
          </span>
        </div>

        {/* Grouped skill pills */}
        <div className="flex flex-wrap gap-2">
          {categoryTechs.map((tech) => (
            <span
              key={tech.name}
              className="px-2.5 py-1 rounded-lg bg-white/95 border border-white text-xs font-semibold shadow-[0_1px_3px_rgba(15,23,42,0.06)]"
              style={{ color: theme.text }}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <section id="technologies" className="py-16 md:py-20 px-5 sm:px-8 bg-gradient-to-b from-white via-[#f8fafc] to-white border-t border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="section-label mb-3">03 — Technologies &amp; Skills</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#0f172a]">
              Technical Stack
            </h2>
          </div>
          <p className="text-[#475569] text-sm md:text-base max-w-md">
            Core languages, testing tools, AI workflows, and cloud platforms grouped by domain.
          </p>
        </motion.div>

        {/* Framed container keeping all rows + stats tightly aligned */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topRow.map((category, index) => renderCategoryCard(category, index))}
          </div>

          {bottomRow.length > 0 && (
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${bottomRow.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-4`}>
              {bottomRow.map((category, index) => renderCategoryCard(category, topRow.length + index))}
            </div>
          )}

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
          >
            {statsData.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-gradient-to-br from-[#f8fafc] to-[#eff6ff] border border-[#dbeafe] px-5 py-4 flex items-center justify-between gap-3"
              >
                <span className="font-mono-tech text-[11px] font-medium text-[#0284c7] uppercase tracking-wider">
                  {stat.label}
                </span>
                <span className="text-2xl md:text-3xl font-bold text-[#0f172a] tabular-nums tracking-tight">
                  {stat.count}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
