import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const Values = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Core Values</motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-6">
          {companyInfo.values.map((value, index) => (
            <motion.div key={index} variants={fadeInUp} custom={index} className="bg-gray-50 dark:bg-dark-card p-6 rounded-2xl text-center shadow-md">
              <div className="text-4xl mb-2">⭐</div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-white">{value}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Values;