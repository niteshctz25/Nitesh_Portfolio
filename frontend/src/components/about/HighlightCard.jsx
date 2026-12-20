import { motion } from 'framer-motion';

const HighlightCard = ({ icon: Icon, text, color, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      className="editorial-card p-5 cursor-default"
    >
      <div
        className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center"
        style={{ backgroundColor: `${color}14` }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <p className="text-sm font-medium text-[#1b1c20]">
        {text}
      </p>
    </motion.div>
  );
};

export default HighlightCard;
