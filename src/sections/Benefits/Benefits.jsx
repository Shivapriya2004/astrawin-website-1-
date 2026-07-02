import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import { FaCheckCircle } from 'react-icons/fa';

const benefits = ['Scalable Solutions', 'Cost Effective', 'Expert Team', '24/7 Support', 'Agile Methodology'];

const Benefits = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Why Work With Us</motion.h2>
        <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
          {benefits.map((benefit, index) => (
            <motion.li key={index} variants={fadeInUp} custom={index} className="flex items-center space-x-4 bg-white dark:bg-dark-cardLight p-4 rounded-xl shadow-md">
              <FaCheckCircle className="text-accent-blue text-xl" />
              <span className="text-gray-700 dark:text-gray-300 text-lg">{benefit}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Benefits;