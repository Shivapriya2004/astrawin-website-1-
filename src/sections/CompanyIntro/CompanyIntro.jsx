import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const CompanyIntro = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">About Us</motion.h2>
        <motion.p variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed whitespace-pre-line">
          {companyInfo.description}
        </motion.p>
      </div>
    </section>
  );
};

export default CompanyIntro;