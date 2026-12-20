import { motion } from 'framer-motion';
import { Github, Star, ArrowUpRight } from 'lucide-react';

const ProjectsSection = ({ projects }) => {
  const cardThemes = [
    {
      gradient: 'linear-gradient(145deg, #eff6ff 0%, #ffffff 70%)',
      border: '#bfdbfe',
      accent: '#1d4ed8',
      dot: '#2563eb',
      tagBg: '#ffffff'
    },
    {
      gradient: 'linear-gradient(145deg, #ecfdf5 0%, #ffffff 70%)',
      border: '#a7f3d0',
      accent: '#047857',
      dot: '#059669',
      tagBg: '#ffffff'
    },
    {
      gradient: 'linear-gradient(145deg, #eef2ff 0%, #ffffff 70%)',
      border: '#c7d2fe',
      accent: '#4338ca',
      dot: '#4f46e5',
      tagBg: '#ffffff'
    },
    {
      gradient: 'linear-gradient(145deg, #fff1f2 0%, #ffffff 70%)',
      border: '#fecdd3',
      accent: '#be123c',
      dot: '#e11d48',
      tagBg: '#ffffff'
    },
    {
      gradient: 'linear-gradient(145deg, #fffbeb 0%, #ffffff 70%)',
      border: '#fde68a',
      accent: '#b45309',
      dot: '#d97706',
      tagBg: '#ffffff'
    },
    {
      gradient: 'linear-gradient(145deg, #ecfeff 0%, #ffffff 70%)',
      border: '#a5f3fc',
      accent: '#0e7490',
      dot: '#0891b2',
      tagBg: '#ffffff'
    }
  ];

  return (
    <section
      id="projects"
      className="py-16 md:py-20 px-5 sm:px-8 border-t border-[#e2e8f0]"
      style={{
        background: 'linear-gradient(180deg, #f1f5f9 0%, #f8fafc 55%, #eff6ff 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-label mb-3">02 — Selected Work</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#0f172a]">
              Projects
            </h2>
          </div>
          <p className="text-[#475569] text-sm md:text-base max-w-md">
            Automation hubs, AI-powered dashboards, and developer tools built and maintained on GitHub.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, index) => {
            const theme = cardThemes[index % cardThemes.length];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                style={{
                  background: theme.gradient,
                  borderColor: theme.border
                }}
                className="p-5 md:p-6 rounded-2xl border shadow-[0_4px_16px_-8px_rgba(15,23,42,0.08)] hover:shadow-[0_18px_36px_-14px_rgba(15,23,42,0.16)] transition-all duration-300 flex flex-col h-full group"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span
                      className="font-mono-tech text-[11px] font-medium block mb-1.5"
                      style={{ color: theme.accent }}
                    >
                      PROJECT {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight text-[#0f172a] group-hover:text-[#2563eb] transition-colors mb-2">
                      {project.name}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-[#475569] font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: theme.dot }}
                        />
                        {project.language}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                        {project.stars}
                      </span>
                    </div>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} on GitHub`}
                    className="w-10 h-10 rounded-xl bg-white border border-[#cbd5e1] flex items-center justify-center text-[#0f172a] hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] shadow-sm transition-colors shrink-0"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-[#334155] text-sm md:text-[15px] leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-semibold border border-[#e2e8f0] shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                      style={{
                        backgroundColor: theme.tagBg,
                        color: theme.accent
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-[#0f172a]/10 text-sm font-semibold transition-colors"
                  style={{ color: theme.accent }}
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
