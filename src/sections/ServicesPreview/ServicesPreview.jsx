import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../utils/animations';
import services from '../../data/services';
import ServiceCard from '../../components/Cards/ServiceCard';
import { PrimaryButton } from '../../components/Buttons/PrimaryButton';
import { Link } from 'react-router-dom';

const ServicesPreview = () => {
  const previewServices = services.slice(0, 3);

  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Services</motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {previewServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <motion.div variants={fadeInUp} className="text-center mt-10">
            <Link to="/services">
              <PrimaryButton>View All Services</PrimaryButton>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;