import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';

const CertificateCard = ({ cert, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      className="editorial-card p-6 h-full flex flex-col"
    >
      <div className="w-11 h-11 bg-[#eff6ff] rounded-xl flex items-center justify-center mb-4">
        <Award className="w-5 h-5 text-[#2563eb]" />
      </div>
      <h3 className="text-base font-semibold text-[#0f172a] leading-snug mb-3">
        {cert.name}
      </h3>
      <div className="mb-5 flex-1">
        <p className="text-sm text-[#475569] mb-0.5">{cert.issuer}</p>
        <p className="text-xs text-[#475569]/80 tabular-nums">{cert.date}</p>
      </div>
      <button
        onClick={() => {
          if (typeof cert.url === 'string' && cert.url.startsWith('https://')) {
            window.open(cert.url, '_blank', 'noopener,noreferrer');
          }
        }}
        className="w-full py-2.5 rounded-full border border-[#0f172a]/20 text-[#0f172a] hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        View Certificate
      </button>
    </motion.div>
  );
};

export default CertificateCard;
