import { motion } from 'framer-motion';
import { staggerContainer } from '../utils/animations';
import ProjectGrid from '../sections/ProjectGrid/ProjectGrid';

const Projects = () => {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="pt-24 pb-16">
      <ProjectGrid />
    </motion.div>
  );
};

export default Projects;