import { motion } from 'framer-motion';
import Hero from '../sections/Hero/Hero';
import CompanyIntro from '../sections/CompanyIntro/CompanyIntro';
import ServicesPreview from '../sections/ServicesPreview/ServicesPreview';
import WhyChooseUs from '../sections/WhyChooseUs/WhyChooseUs';
import TechnologyStack from '../sections/TechnologyStack/TechnologyStack';
import Statistics from '../sections/Statistics/Statistics';
import Testimonials from '../sections/Testimonials/Testimonials';
import CTA from '../sections/CTA/CTA';
import { staggerContainer } from '../utils/animations';

const Home = () => {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <Hero />
      <CompanyIntro />
      <ServicesPreview />
      <WhyChooseUs />
      <TechnologyStack />
      <Statistics />
      <Testimonials />
      <CTA />
    </motion.div>
  );
};

export default Home;