import { useEffect, useRef } from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const stats = [
  { label: 'Projects Delivered', value: 120, suffix: '+' },
  { label: 'Happy Clients', value: 80, suffix: '+' },
  { label: 'Years of Experience', value: 5, suffix: '+' },
  { label: 'Team Members', value: 30, suffix: '+' },
];

const Statistics = () => {
  const ref = useRef(null);

  return (
    <section ref={ref} className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div key={index} variants={fadeInUp} custom={index} className="text-center">
                <div className="text-4xl md:text-5xl font-extrabold text-accent-blue">
                  <CountUp start={0} end={stat.value} duration={2.5} />
                  {stat.suffix}
                </div>
                <div className="text-gray-600 dark:text-gray-400 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Statistics;