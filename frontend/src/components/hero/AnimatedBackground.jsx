import { motion } from 'framer-motion';

const AnimatedBackground = ({ mousePosition }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Soft radial studio light inspired by reference */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, #ffffff 0%, #f1f3f5 55%, #e6e9ed 100%)'
        }}
      />

      {/* Subtle indigo ambient tint */}
      <motion.div
        className="absolute -top-24 right-[10%] w-[28rem] h-[28rem] rounded-full blur-3xl opacity-35"
        style={{ background: 'radial-gradient(circle, rgba(77,85,234,0.18), transparent 70%)' }}
        animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute -bottom-24 left-[8%] w-[26rem] h-[26rem] rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.16), transparent 70%)' }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle cursor glow */}
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl opacity-30 hidden md:block"
        style={{ background: 'radial-gradient(circle, rgba(77,85,234,0.14), transparent 70%)' }}
        animate={{
          x: mousePosition.x - 160,
          y: mousePosition.y - 160
        }}
        transition={{ type: 'spring', damping: 35, stiffness: 180 }}
      />
    </div>
  );
};

export default AnimatedBackground;
