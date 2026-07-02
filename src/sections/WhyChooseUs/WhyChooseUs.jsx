import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import { FaRocket, FaShieldAlt, FaUsers, FaGlobe } from 'react-icons/fa';

const reasons = [
  { icon: <FaRocket />, title: 'Innovation First', description: 'We embrace cutting-edge technologies to solve complex problems.' },
  { icon: <FaShieldAlt />, title: 'Security Focused', description: 'Your data and systems are protected with enterprise-grade security.' },
  { icon: <FaUsers />, title: 'Client-Centric', description: 'We build lasting relationships by understanding your unique needs.' },
  { icon: <FaGlobe />, title: 'Global Reach', description: 'Serving clients across industries with a global perspective.' },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Why Choose Us</motion.h2>
          <div className="grid md:grid-cols-4 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
                className="bg-gray-50 dark:bg-dark-card p-6 rounded-2xl shadow-md hover:shadow-premium dark:shadow-premium-dark transition-all duration-300 text-center group"
                whileHover={{ y: -8 }}
              >
                <div className="text-4xl text-accent-blue mb-4 group-hover:scale-110 transition-transform">{reason.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{reason.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;