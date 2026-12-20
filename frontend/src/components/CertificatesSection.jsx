import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Award, BookOpen, Briefcase, ArrowUpRight } from 'lucide-react';

const CertificatesSection = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'seminars',
      title: 'Seminar Certificates',
      description: 'Technical seminars and workshops attended',
      icon: BookOpen,
      bg: '#eef0ff',
      color: '#4d55ea',
      count: '6',
      path: '/certificates/seminars'
    },
    {
      id: 'internships',
      title: 'Internship Certificates',
      description: 'Professional internship completion certificates',
      icon: Briefcase,
      bg: '#f5f3ff',
      color: '#7c3aed',
      count: '6',
      path: '/certificates/internships'
    },
    {
      id: 'courses',
      title: 'Courses & Training',
      description: 'Online courses and training programs',
      icon: Award,
      bg: '#ecfdf5',
      color: '#059669',
      count: '10',
      path: '/certificates/courses'
    }
  ];

  return (
    <section id="certificates" className="py-24 px-5 sm:px-8 bg-white border-t border-[#1b1c20]/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label mb-4">05 — Certificates</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-[#1b1c20] mb-3">
            Credentials & Learning
          </h2>
          <p className="text-[#5f636b] text-base max-w-2xl">
            Verified seminars, internships, and technical training programs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => navigate(category.path)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="editorial-card p-7 text-left flex flex-col h-full group w-full"
              >
                <div className="flex items-center justify-between mb-6 w-full">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: category.bg }}
                  >
                    <Icon className="w-5 h-5" style={{ color: category.color }} />
                  </div>
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full tabular-nums"
                    style={{
                      backgroundColor: category.bg,
                      color: category.color
                    }}
                  >
                    {category.count}
                  </span>
                </div>

                <h3 className="text-xl font-medium text-[#1b1c20] tracking-tight mb-2 group-hover:text-[#4d55ea] transition-colors">
                  {category.title}
                </h3>
                <p className="text-[#5f636b] text-sm leading-relaxed flex-1 mb-5">
                  {category.description}
                </p>

                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b1c20] group-hover:text-[#4d55ea] transition-colors">
                  View collection
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
