import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-md hover:shadow-premium dark:shadow-premium-dark transition-all duration-300"
    >
      <div className="relative overflow-hidden h-48">
        <img src={project.image || '/placeholder.jpg'} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6">
        <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent-blue/10 text-accent-blue rounded-full mb-2">{project.category}</span>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{project.subtitle}</p>
        <p className="text-gray-500 dark:text-gray-500 text-sm line-clamp-2">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="px-2 py-1 bg-gray-100 dark:bg-dark-cardLight text-xs rounded-full text-gray-600 dark:text-gray-300">{tech}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;