import { motion } from 'framer-motion';
import { Github, Star, ArrowUpRight } from 'lucide-react';

const ProjectsSection = ({ projects }) => {
  const languageColors = {
    Python: '#4d55ea',
    JavaScript: '#d97706',
    Java: '#059669',
    HTML: '#e11d48',
    'C++': '#7c3aed'
  };

  return (
    <section id="projects" className="py-24 px-5 sm:px-8 bg-[#f3f4f5] border-t border-[#1b1c20]/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-label mb-4">02 — Selected Work</span>
            <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#1b1c20]">
              Projects
            </h2>
          </div>
          <p className="text-[#5f636b] text-sm md:text-base max-w-md">
            Automation hubs, AI-powered dashboards, and developer tools built and maintained on GitHub.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => {
            const dotColor = languageColors[project.language] || '#4d55ea';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="editorial-card p-7 md:p-8 flex flex-col h-full group"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight text-[#1b1c20] group-hover:text-[#4d55ea] transition-colors mb-2">
                      {project.name}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-[#5f636b] font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: dotColor }}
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
                    className="w-10 h-10 rounded-full border border-[#1b1c20]/15 flex items-center justify-center text-[#1b1c20] hover:bg-[#1b1c20] hover:text-white hover:border-[#1b1c20] transition-colors shrink-0"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-[#5f636b] text-sm md:text-[15px] leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#f3f4f5] text-[#1b1c20] text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-[#1b1c20]/10 text-sm font-medium text-[#1b1c20] group-hover:text-[#4d55ea] transition-colors"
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
