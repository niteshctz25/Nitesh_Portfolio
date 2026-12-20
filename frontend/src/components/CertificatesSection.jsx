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
      gradient: 'linear-gradient(145deg, #eff6ff 0%, #ffffff 78%)',
      border: '#bfdbfe',
      color: '#1d4ed8',
      count: '06',
      path: '/certificates/seminars'
    },
    {
      id: 'internships',
      title: 'Internship Certificates',
      description: 'Professional internship completion certificates',
      icon: Briefcase,
      gradient: 'linear-gradient(145deg, #f5f3ff 0%, #ffffff 78%)',
      border: '#ddd6fe',
      color: '#6d28d9',
      count: '06',
      path: '/certificates/internships'
    },
    {
      id: 'courses',
      title: 'Courses & Training',
      description: 'Online courses and training programs',
      icon: Award,
      gradient: 'linear-gradient(145deg, #ecfdf5 0%, #ffffff 78%)',
      border: '#a7f3d0',
      color: '#047857',
      count: '10',
      path: '/certificates/courses'
    }
  ];

  return (
    <section id="certificates" className="py-16 md:py-20 px-5 sm:px-8 bg-white border-t border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="section-label mb-3">05 — Certificates</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#0f172a]">
              Credentials &amp; Learning
            </h2>
          </div>
          <p className="text-[#475569] text-sm md:text-base max-w-md">
            Verified seminars, internships, and technical training programs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => navigate(category.path)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -3 }}
                style={{
                  background: category.gradient,
                  borderColor: category.border
                }}
                className="p-5 md:p-6 rounded-2xl border text-left flex flex-col h-full group w-full shadow-[0_3px_12px_-6px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_32px_-14px_rgba(15,23,42,0.16)] transition-all duration-250"
              >
                <div className="flex items-center justify-between gap-3 mb-4 w-full">
                  <div
                    className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm"
                    style={{ border: `1px solid ${category.border}` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: category.color }} />
                  </div>
                  <span
                    className="font-mono-tech text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/90 tabular-nums"
                    style={{
                      border: `1px solid ${category.border}`,
                      color: category.color
                    }}
                  >
                    {category.count}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0f172a] tracking-tight mb-1.5 group-hover:text-[#2563eb] transition-colors">
                  {category.title}
                </h3>
                <p className="text-[#475569] text-[13px] leading-relaxed flex-1 mb-4">
                  {category.description}
                </p>

                <div className="pt-3 border-t border-[#0f172a]/10 w-full flex items-center justify-between text-xs font-semibold" style={{ color: category.color }}>
                  <span>View collection</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
