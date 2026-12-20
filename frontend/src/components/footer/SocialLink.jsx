import { motion } from 'framer-motion';

const SocialLink = ({ social }) => {
  const Icon = social.icon;

  return (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/75 ${social.color} transition-all duration-250`}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.94 }}
      title={social.name}
      aria-label={social.name}
    >
      <Icon className="w-4 h-4" />
    </motion.a>
  );
};

export default SocialLink;
