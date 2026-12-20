import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value }) => {
  return (
    <motion.div
      className="bg-white border border-[#1b1c20]/10 rounded-2xl px-6 py-5 text-left shadow-[0_2px_10px_rgba(27,28,32,0.03)] hover:border-[#4d55ea]/35 hover:shadow-[0_14px_32px_-12px_rgba(27,28,32,0.12)] transition-all duration-300"
      whileHover={{ y: -4 }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-xl bg-[#4d55ea]/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-[#4d55ea]" />
        </div>
        <p className="text-xs font-medium text-[#5f636b] uppercase tracking-wider">
          {label}
        </p>
      </div>
      <p className="text-xl font-semibold text-[#1b1c20] tabular-nums tracking-tight">
        {value}
      </p>
    </motion.div>
  );
};

export default StatCard;
