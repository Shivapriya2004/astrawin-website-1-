import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import { PrimaryButton } from '../../components/Buttons/PrimaryButton';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="py-16 bg-accent-blue dark:bg-accent-blue transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Transform Your Business?
        </motion.h2>
        <motion.p variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-white/80 text-lg mb-8">
          Let's discuss how we can help you achieve your goals with innovative IT solutions.
        </motion.p>
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Link to="/contact">
            <PrimaryButton className="bg-white text-accent-blue hover:bg-gray-100">Contact Us Today</PrimaryButton>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;