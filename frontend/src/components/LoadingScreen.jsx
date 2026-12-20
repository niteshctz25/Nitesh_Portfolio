import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 900;
    const interval = 20;
    const steps = duration / interval;
    const increment = 100 / steps;

    let currentProgress = 0;

    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 180);
      } else {
        setProgress(currentProgress);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#f4f5f7]"
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', opacity: 0.9 }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="text-center px-6">
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#4d55ea]" />
          <span className="text-3xl md:text-4xl font-medium tracking-tight text-[#1b1c20]">
            Nitesh Singh
          </span>
        </motion.div>

        <div className="w-56 h-[2px] bg-[#1b1c20]/10 rounded-full overflow-hidden mx-auto">
          <motion.div
            className="h-full bg-[#4d55ea]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.15 }}
          />
        </div>

        <p className="text-[#5f636b] text-xs font-medium mt-3 tabular-nums tracking-wider">
          {Math.round(progress)}%
        </p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
