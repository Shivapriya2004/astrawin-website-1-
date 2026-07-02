import { motion } from 'framer-motion';

export const PrimaryButton = ({ children, onClick, className = '' }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(37,99,235,0.4)' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative overflow-hidden px-8 py-3 rounded-full bg-accent-blue text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center">
        {children}
        <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-accent-blue to-accent-deepBlue opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={false}
      />
    </motion.button>
  );
};

export const SecondaryButton = ({ children, onClick, className = '' }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.15)' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-8 py-3 rounded-full border-2 border-accent-blue text-accent-blue dark:text-white font-semibold transition-all duration-300 hover:bg-accent-blue hover:text-white dark:hover:text-white ${className}`}
    >
      {children}
    </motion.button>
  );
};