import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const Timeline = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Journey</motion.h2>
        <div className="space-y-6">
          {companyInfo.timeline.map((item, index) => (
            <motion.div key={index} variants={fadeInUp} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row md:items-center bg-white dark:bg-dark-cardLight p-6 rounded-2xl shadow-md">
              <div className="md:w-1/4 text-accent-blue font-bold text-xl">{item.year}</div>
              <div className="md:w-3/4 text-gray-700 dark:text-gray-300">{item.event}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;