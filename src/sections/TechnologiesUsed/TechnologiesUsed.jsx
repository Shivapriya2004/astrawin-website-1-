import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const techs = ['React', 'Node.js', 'Python', 'AWS', 'IoT', 'AI/ML', 'Cybersecurity', 'Cloud', 'Docker', 'Kubernetes'];

const TechnologiesUsed = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Technologies We Use</motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap justify-center gap-4">
          {techs.map((tech, index) => (
            <motion.span key={tech} variants={fadeInUp} custom={index} className="px-6 py-3 bg-white dark:bg-dark-cardLight rounded-full shadow-md text-gray-800 dark:text-white font-medium">
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologiesUsed;