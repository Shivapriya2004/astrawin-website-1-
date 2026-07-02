import { motion } from 'framer-motion';
import { staggerContainer } from '../utils/animations';
import CompanyStory from '../sections/AboutSections/CompanyStory';
import MissionVision from '../sections/AboutSections/MissionVision';
import Values from '../sections/AboutSections/Values';
import Timeline from '../sections/AboutSections/Timeline';

const About = () => {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="pt-24 pb-16">
      <CompanyStory />
      <MissionVision />
      <Values />
      <Timeline />
    </motion.div>
  );
};

export default About;