import { motion } from 'framer-motion';

const AnimatedBackground = ({ mousePosition }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Crisp ice-blue radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 72% 40%, #dbeafe 0%, #f1f5f9 36%, #f8fafc 72%, #ffffff 100%)'
        }}
      />

      {/* Soft cobalt ambient glow */}
      <motion.div
        className="absolute -top-20 right-[8%] w-[30rem] h-[30rem] rounded-full blur-3xl opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)' }}
        animate={{ x: [0, -24, 0], y: [0, 18, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Soft sky ambient glow */}
      <motion.div
        className="absolute -bottom-24 left-[4%] w-[26rem] h-[26rem] rounded-full blur-3xl opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(2,132,199,0.15), transparent 70%)' }}
        animate={{ x: [0, 26, 0], y: [0, -18, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle cursor glow */}
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl opacity-25 hidden md:block"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.16), transparent 70%)' }}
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
