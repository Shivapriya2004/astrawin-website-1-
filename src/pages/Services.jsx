import { motion } from 'framer-motion';
import { staggerContainer } from '../utils/animations';
import ServicesList from '../sections/ServicesList/ServicesList';
import TechnologiesUsed from '../sections/TechnologiesUsed/TechnologiesUsed';
import Process from '../sections/Process/Process';
import Benefits from '../sections/Benefits/Benefits';

const Services = () => {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="pt-24 pb-16">
      <ServicesList />
      <TechnologiesUsed />
      <Process />
      <Benefits />
    </motion.div>
  );
};

export default Services;