import { motion } from 'framer-motion';
import { heroTextReveal, slideInLeft, slideInRight } from '../../utils/animations';
import { PrimaryButton } from '../../components/Buttons/PrimaryButton';
import companyInfo from '../../data/companyInfo';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-white via-primary-beige/20 to-white dark:from-dark-bg dark:via-dark-bg dark:to-dark-bg">
      <div className="absolute inset-0 bg-glow-radial opacity-40 dark:opacity-60 pointer-events-none"></div>
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-beige/20 dark:bg-accent-blue/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div>
            <motion.p custom={1} variants={heroTextReveal} initial="hidden" animate="visible" className="text-accent-blue font-semibold text-sm uppercase tracking-wider">Welcome to</motion.p>
            <motion.h1 custom={2} variants={heroTextReveal} initial="hidden" animate="visible" className="text-4xl md:text-6xl font-extrabold text-gray-800 dark:text-white leading-tight">
              {companyInfo.name}
            </motion.h1>
            <motion.p custom={3} variants={heroTextReveal} initial="hidden" animate="visible" className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mt-4">{companyInfo.tagline}</motion.p>
            <motion.p custom={4} variants={heroTextReveal} initial="hidden" animate="visible" className="text-gray-600 dark:text-gray-400 mt-2">{companyInfo.secondaryTagline}</motion.p>
            <motion.div custom={5} variants={heroTextReveal} initial="hidden" animate="visible" className="mt-8 flex flex-wrap gap-4">
              <PrimaryButton>Get Started</PrimaryButton>
              <PrimaryButton className="bg-transparent border border-accent-blue text-accent-blue hover:bg-accent-blue hover:text-white">Learn More</PrimaryButton>
            </motion.div>
          </motion.div>
          <motion.div variants={slideInRight} initial="hidden" animate="visible" className="flex justify-center">
            <img src="https://cdn.pixabay.com/photo/2024/01/29/22/47/ai-generated-8540915_1280.jpg" alt="Hero" className="w-3/4 max-w-md animate-float" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;