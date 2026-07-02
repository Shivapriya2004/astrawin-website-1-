import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const MissionVision = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-8">
          <motion.div variants={fadeInUp} className="bg-white dark:bg-dark-cardLight p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400">{companyInfo.mission}</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="bg-white dark:bg-dark-cardLight p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400">{companyInfo.vision}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVision;