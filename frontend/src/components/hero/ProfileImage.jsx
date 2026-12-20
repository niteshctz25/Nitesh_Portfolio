import { motion } from 'framer-motion';

const ProfileImage = ({ profileImage, name }) => {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 flex justify-center"
    >
      <motion.div
        whileHover={{ scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        className="relative"
      >
        <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden ring-4 ring-white shadow-[0_20px_50px_-15px_rgba(27,28,32,0.22)] bg-[#e6e9ed]">
          <img
            src={profileImage}
            alt={name}
            className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
          />
        </div>
        <span
          className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-white"
          title="Available for opportunities"
        />
      </motion.div>
    </motion.div>
  );
};

export default ProfileImage;
