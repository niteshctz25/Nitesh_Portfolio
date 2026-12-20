import { motion } from 'framer-motion';

const HighlightCard = ({ icon: Icon, text, color, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      className="editorial-card px-4 py-3.5 flex items-center gap-3 cursor-default"
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${color}14` }}
      >
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <p className="text-xs sm:text-[13px] font-semibold text-[#0f172a] leading-snug">
        {text}
      </p>
    </motion.div>
  );
};

export default HighlightCard;
