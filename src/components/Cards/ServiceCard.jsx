import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -10, boxShadow: '0 20px 60px -15px rgba(37,99,235,0.3)' }}
      className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-md hover:shadow-premium dark:shadow-premium-dark transition-all duration-300 border border-gray-100 dark:border-dark-cardLight"
    >
      <div className="text-4xl mb-4">{service.icon}</div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{service.title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
    </motion.div>
  );
};

export default ServiceCard;