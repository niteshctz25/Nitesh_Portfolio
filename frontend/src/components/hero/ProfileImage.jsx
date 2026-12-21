import { motion } from 'framer-motion';

const ProfileImage = ({ profileImage, name }) => {
  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-center justify-center"
    >
      {/* Subtle cobalt halo ring */}
      <div className="relative p-1.5 sm:p-2.5 rounded-full bg-gradient-to-br from-[#2563eb]/25 via-[#0284c7]/15 to-transparent">
        <div className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 xl:w-80 xl:h-80 rounded-full overflow-hidden ring-4 sm:ring-[6px] ring-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] bg-[#e2e8f0]">
          <img
            src={profileImage}
            alt={name}
            className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileImage;
