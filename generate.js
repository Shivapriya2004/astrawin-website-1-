const fs = require('fs');
const path = require('path');

// -------- Define all file paths and content (as strings) --------
const files = {
  // Root files
  '.env.example': `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id`,
  '.gitignore': `node_modules\ndist\n.env\n.DS_Store`,
  'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ASTRAWIN INDIA PVT. LTD.</title>
    <meta name="description" content="ASTRAWIN INDIA PVT. LTD. - Innovating Today for a Smarter Tomorrow" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,
  'package.json': `{
  "name": "astrawin-corporate",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^11.0.3",
    "react": "^18.3.1",
    "react-countup": "^6.5.3",
    "react-dom": "^18.3.1",
    "react-icons": "^5.0.1",
    "react-router-dom": "^6.22.0",
    "swiper": "^11.0.7"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.0"
  }
}`,
  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,
  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { light: '#FFFFFF', gray: '#F8FAFC', beige: '#F5F5DC' },
        accent: { blue: '#2563EB', deepBlue: '#1D4ED8', cyan: '#06B6D4' },
        dark: { bg: '#020617', card: '#0F172A', cardLight: '#1E293B', text: '#F8FAFC' }
      },
      fontFamily: { inter: ['Inter', 'sans-serif'] },
      backgroundImage: {
        'glow-radial': 'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.15) 0%, transparent 70%)',
        'glow-beige': 'radial-gradient(circle at 80% 20%, rgba(245,245,220,0.08) 0%, transparent 60%)',
      },
      boxShadow: {
        'premium': '0 20px 60px -15px rgba(0,0,0,0.15)',
        'premium-dark': '0 20px 60px -15px rgba(0,0,0,0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}`,
  'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { open: true },
})`,
  'README.md': `# ASTRAWIN INDIA PVT. LTD. Corporate Website

Built with React 19, Vite, Tailwind CSS, Framer Motion, Swiper.js.

## Setup

1. Copy \`.env.example\` to \`.env\` and add your Formspree endpoint.
2. Run \`npm install\`
3. Run \`npm run dev\`

## Editable Content

All text and data in \`src/data/\`. Replace images in \`src/assets/images/\`.`,

  // ------------------------------------------------------------------
  // src/ files
  'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)`,

  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply font-inter antialiased transition-colors duration-300; }
  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { @apply bg-gray-100 dark:bg-dark-bg; }
  ::-webkit-scrollbar-thumb { @apply bg-accent-blue rounded-full; }
}`,

  'src/App.jsx': `import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Suspense, lazy } from 'react';
import Loader from './components/Loader/Loader';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import BackToTop from './components/BackToTop/BackToTop';
import Layout from './components/Layout/Layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <Layout>
        <Suspense fallback={<Loader />}>
          <AnimatedRoutes />
        </Suspense>
      </Layout>
      <BackToTop />
    </BrowserRouter>
  );
}

export default App;`,

  // ------------------------------------------------------------------
  // context
  'src/context/ThemeContext.jsx': `import { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);`,

  // ------------------------------------------------------------------
  // utils
  'src/utils/animations.js': `export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

export const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

export const heroTextReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 }
  })
};`,

  // ------------------------------------------------------------------
  // hooks (optional)
  'src/hooks/useScrollDirection.js': `import { useState, useEffect } from 'react';

export const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState('up');

  useEffect(() => {
    let lastScrollY = window.pageYOffset;
    const updateScrollDirection = () => {
      const scrollY = window.pageYOffset;
      const direction = scrollY > lastScrollY ? 'down' : 'up';
      if (direction !== scrollDirection && Math.abs(scrollY - lastScrollY) > 10) {
        setScrollDirection(direction);
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };
    window.addEventListener('scroll', updateScrollDirection);
    return () => window.removeEventListener('scroll', updateScrollDirection);
  }, [scrollDirection]);

  return scrollDirection;
};`,

  // ------------------------------------------------------------------
  // data
  'src/data/companyInfo.js': `const companyInfo = {
  name: 'ASTRAWIN INDIA PVT. LTD.',
  tagline: 'Innovating Today for a Smarter Tomorrow',
  secondaryTagline: 'Driven by Technology. Defined by Trust.',
  phone: '+91 7397729717',
  email: 'info@astrawinindia.com',
  address: '#232, 46th Street TVS Colony,\\nAnna Nagar West Extn,\\nNear Bharath Petroleum,\\nChennai – 600101,\\nTamil Nadu, India.',
  founded: '2020',
  description: 'Founded with a vision to empower enterprises through innovation, Astrawin India Pvt. Ltd. is a technology-driven company delivering next-generation IT solutions that combine intelligence, efficiency, and security. We specialize in creating integrated digital ecosystems through our expertise in Software Solutions, IoT Systems, Cybersecurity, Managed IT Services, Infrastructure Management, and Next-Generation Workspace Technologies — helping organizations accelerate transformation and achieve sustainable growth.',
  mission: 'To empower businesses with intelligent technology solutions that drive growth, efficiency, and security.',
  vision: 'To be a global leader in digital transformation, enabling a smarter and more connected world.',
  values: ['Innovation', 'Integrity', 'Customer-Centricity', 'Excellence'],
  timeline: [
    { year: '2020', event: 'Company founded with a focus on IT consulting.' },
    { year: '2021', event: 'Expanded into IoT and cybersecurity solutions.' },
    { year: '2022', event: 'Launched managed IT services division.' },
    { year: '2023', event: 'Partnered with leading OEMs for enterprise solutions.' },
    { year: '2024', event: 'Opened new office and expanded team.' },
  ]
};

export default companyInfo;`,

  'src/data/navigation.js': `export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];`,

  'src/data/services.js': `const services = [
  {
    id: 1,
    title: 'Software Solutions',
    description: 'Custom software development, enterprise applications, and digital platforms.',
    icon: '💻',
  },
  {
    id: 2,
    title: 'IoT Systems',
    description: 'Connected devices, sensor integration, and real-time data analytics.',
    icon: '📡',
  },
  {
    id: 3,
    title: 'Cybersecurity',
    description: 'Network security, threat prevention, and compliance management.',
    icon: '🔒',
  },
  {
    id: 4,
    title: 'Managed IT Services',
    description: 'End-to-end IT infrastructure management and support.',
    icon: '⚙️',
  },
  {
    id: 5,
    title: 'Infrastructure Management',
    description: 'Data centers, cloud solutions, and network optimization.',
    icon: '🏢',
  },
  {
    id: 6,
    title: 'Next-Gen Workspace',
    description: 'Modern workplace technologies including collaboration tools and AI.',
    icon: '🚀',
  },
];

export default services;`,

  'src/data/projects.js': `const projects = [
  {
    id: 1,
    title: 'QA NAVI',
    subtitle: 'Nissan QA NAVI',
    category: 'Industrial Automation',
    description: 'Real-time quality inspection and production monitoring.',
    outcome: 'Improved inspection accuracy, minimized production defects, and enhanced overall product quality.',
    technologies: ['Sensors', 'Vision Cameras', 'AI', 'Dashboards'],
    image: '/project1.jpg',
    screenshots: [],
  },
  {
    id: 2,
    title: 'QPulse',
    subtitle: 'Piolax QPulse Solution',
    category: 'AI & Quality',
    description: 'AI-driven quality control transformation.',
    outcome: 'Increased production efficiency, reduced errors, and improved product consistency.',
    technologies: ['AI', 'Machine Learning', 'Analytics'],
    image: '/project2.jpg',
  },
  {
    id: 3,
    title: 'Yamaha Motors Monitoring',
    subtitle: 'Real-time monitoring of welding operations',
    category: 'IoT & Monitoring',
    description: 'Monitoring system for welding processes, tracking performance and identifying inefficiencies.',
    outcome: 'Improved welding process reliability, reduced downtime, and optimized maintenance schedules.',
    technologies: ['IoT', 'Analytics', 'Predictive Maintenance'],
    image: '/project3.jpg',
  },
];

export default projects;`,

  'src/data/testimonials.js': `const testimonials = [
  {
    id: 1,
    name: 'Client Name 1',
    role: 'Company 1',
    quote: 'Astrawin delivered exceptional results, exceeding our expectations.',
    image: '/avatar1.jpg',
  },
  {
    id: 2,
    name: 'Client Name 2',
    role: 'Company 2',
    quote: 'Their expertise in IoT and cybersecurity transformed our operations.',
    image: '/avatar2.jpg',
  },
];

export default testimonials;`,

  'src/data/socialLinks.js': `import { FaFacebook, FaTwitter, FaLinkedin, FaYoutube } from 'react-icons/fa';

const socialLinks = [
  { name: 'Facebook', url: 'https://facebook.com', icon: <FaFacebook /> },
  { name: 'Twitter', url: 'https://twitter.com', icon: <FaTwitter /> },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: <FaLinkedin /> },
  { name: 'YouTube', url: 'https://youtube.com', icon: <FaYoutube /> },
];

export default socialLinks;`,

  // ------------------------------------------------------------------
  // components
  'src/components/Layout/Layout.jsx': `import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg transition-colors duration-300">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;`,

  'src/components/Navbar/Navbar.jsx': `import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { navigation } from '../../data/navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={\`fixed top-0 left-0 right-0 z-50 transition-all duration-300 \${scrolled ? 'bg-white/80 dark:bg-dark-bg/80 backdrop-blur-lg shadow-md' : 'bg-transparent'}\`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/vite.svg" alt="ASTRAWIN" className="h-8 w-8" />
            <span className="text-xl font-bold text-gray-800 dark:text-white">ASTRAWIN</span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  \`text-sm font-medium transition-colors duration-300 relative \${isActive ? 'text-accent-blue' : 'text-gray-600 dark:text-gray-300 hover:text-accent-blue dark:hover:text-accent-blue'}\`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-blue"
                        transition={{ type: 'spring', duration: 0.4 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <ThemeToggle />
          </div>
          <div className="flex items-center md:hidden space-x-4">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 dark:text-gray-300 focus:outline-none">
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-cardLight"
      >
        <div className="px-4 py-4 space-y-3">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                \`block py-2 px-3 rounded-lg text-base font-medium transition-colors \${isActive ? 'bg-accent-blue/10 text-accent-blue' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-cardLight'}\`
              }
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;`,

  'src/components/ThemeToggle/ThemeToggle.jsx': `import { useTheme } from '../../context/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-gray-200 dark:bg-dark-cardLight text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-dark-card transition-colors"
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      aria-label="Toggle theme"
    >
      {isDark ? <FaSun size={18} /> : <FaMoon size={18} />}
    </motion.button>
  );
};

export default ThemeToggle;`,

  'src/components/Footer/Footer.jsx': `import { Link } from 'react-router-dom';
import companyInfo from '../../data/companyInfo';
import { navigation } from '../../data/navigation';
import socialLinks from '../../data/socialLinks';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-dark-card border-t border-gray-200 dark:border-dark-cardLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{companyInfo.name}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{companyInfo.tagline}</p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-blue transition-colors text-2xl">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-600 dark:text-gray-400 hover:text-accent-blue transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>Phone: {companyInfo.phone}</li>
              <li>Email: {companyInfo.email}</li>
              <li className="whitespace-pre-line">{companyInfo.address}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Find Us</h4>
            <div className="bg-gray-200 dark:bg-dark-cardLight rounded-lg h-32 flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm">
              Google Maps
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-dark-cardLight mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; {currentYear} {companyInfo.name}. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;`,

  'src/components/Loader/Loader.jsx': `import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-dark-bg z-50">
      <motion.div
        className="w-16 h-16 border-4 border-accent-blue border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default Loader;`,

  'src/components/ScrollProgress/ScrollProgress.jsx': `import { useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-accent-blue origin-left z-50" style={{ transform: \`scaleX(\${scaleX.get()})\` }} />
  );
};

export default ScrollProgress;`,

  'src/components/BackToTop/BackToTop.jsx': `import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 p-3 rounded-full bg-accent-blue text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          whileHover={{ y: -4 }}
        >
          <FaArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;`,

  'src/components/Buttons/PrimaryButton.jsx': `import { motion } from 'framer-motion';

export const PrimaryButton = ({ children, onClick, className = '' }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(37,99,235,0.4)' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={\`relative overflow-hidden px-8 py-3 rounded-full bg-accent-blue text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group \${className}\`}
    >
      <span className="relative z-10 flex items-center justify-center">
        {children}
        <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-accent-blue to-accent-deepBlue opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={false}
      />
    </motion.button>
  );
};

export const SecondaryButton = ({ children, onClick, className = '' }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.15)' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={\`px-8 py-3 rounded-full border-2 border-accent-blue text-accent-blue dark:text-white font-semibold transition-all duration-300 hover:bg-accent-blue hover:text-white dark:hover:text-white \${className}\`}
    >
      {children}
    </motion.button>
  );
};`,

  'src/components/Cards/ServiceCard.jsx': `import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -10, boxShadow: '0 20px 60px -15px rgba(37,99,235,0.3)' }}
      className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-md hover:shadow-premium dark:shadow-premium-dark transition-all duration-300 border border-gray-100 dark:border-dark-cardLight"
    >
      <div className="text-4xl mb-4">{service.icon}</div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{service.title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
    </motion.div>
  );
};

export default ServiceCard;`,

  'src/components/Cards/ProjectCard.jsx': `import { motion } from 'framer-motion';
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

export default ProjectCard;`,

  // ------------------------------------------------------------------
  // pages
  'src/pages/Home.jsx': `import { motion } from 'framer-motion';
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

export default Home;`,

  'src/pages/About.jsx': `import { motion } from 'framer-motion';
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

export default About;`,

  'src/pages/Services.jsx': `import { motion } from 'framer-motion';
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

export default Services;`,

  'src/pages/Projects.jsx': `import { motion } from 'framer-motion';
import { staggerContainer } from '../utils/animations';
import ProjectGrid from '../sections/ProjectGrid/ProjectGrid';

const Projects = () => {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="pt-24 pb-16">
      <ProjectGrid />
    </motion.div>
  );
};

export default Projects;`,

  'src/pages/Contact.jsx': `import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import companyInfo from '../data/companyInfo';
import socialLinks from '../data/socialLinks';
import { fadeInUp, staggerContainer } from '../utils/animations';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.email.trim()) return 'Email is required';
    if (!/\\S+@\\S+\\.\\S+/.test(formData.email)) return 'Email is invalid';
    if (!formData.message.trim()) return 'Message is required';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setStatus({ loading: false, success: false, error: true, message: error });
      return;
    }

    setStatus({ loading: true, success: false, error: false, message: '' });

    try {
      const response = await fetch(import.meta.env.VITE_FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ loading: false, success: true, error: false, message: 'Your message has been sent successfully!' });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        const data = await response.json();
        setStatus({ loading: false, success: false, error: true, message: data.error || 'Something went wrong. Please try again.' });
      }
    } catch (err) {
      setStatus({ loading: false, success: false, error: true, message: 'Network error. Please check your connection.' });
    }
  };

  return (
    <motion.section variants={staggerContainer} initial="hidden" animate="visible" className="pt-24 pb-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white">Get in Touch</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear from you. Reach out and let's make something great together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div variants={fadeInUp} className="lg:col-span-1 space-y-6">
            <div className="bg-gray-50 dark:bg-dark-card p-6 rounded-2xl shadow-premium dark:shadow-premium-dark">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Contact Information</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <FaPhone className="text-accent-blue mt-1" />
                  <span className="text-gray-600 dark:text-gray-300">{companyInfo.phone}</span>
                </li>
                <li className="flex items-start space-x-3">
                  <FaEnvelope className="text-accent-blue mt-1" />
                  <span className="text-gray-600 dark:text-gray-300">{companyInfo.email}</span>
                </li>
                <li className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-accent-blue mt-1" />
                  <span className="text-gray-600 dark:text-gray-300 whitespace-pre-line">{companyInfo.address}</span>
                </li>
              </ul>
              <div className="mt-6 flex space-x-4">
                {socialLinks.map((social) => (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-blue transition-colors text-2xl">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            <div className="bg-gray-200 dark:bg-dark-cardLight rounded-2xl h-48 flex items-center justify-center text-gray-500 dark:text-gray-400">
              Google Maps
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <div className="bg-white dark:bg-dark-card p-6 md:p-8 rounded-2xl shadow-premium dark:shadow-premium-dark">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-dark-cardLight bg-white dark:bg-dark-bg text-gray-800 dark:text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address *</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-dark-cardLight bg-white dark:bg-dark-bg text-gray-800 dark:text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-colors" placeholder="you@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number (optional)</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-dark-cardLight bg-white dark:bg-dark-bg text-gray-800 dark:text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-colors" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message *</label>
                  <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-dark-cardLight bg-white dark:bg-dark-bg text-gray-800 dark:text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-colors resize-none" placeholder="Tell us about your project..." />
                </div>

                {status.error && <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-xl text-sm">{status.message}</div>}
                {status.success && <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-xl text-sm">{status.message}</div>}

                <button type="submit" disabled={status.loading} className="w-full py-4 px-6 bg-accent-blue text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center">
                  {status.loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : 'Send Message'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;`,

  // ------------------------------------------------------------------
  // sections
  'src/sections/Hero/Hero.jsx': `import { motion } from 'framer-motion';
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
            <img src="/vite.svg" alt="Hero" className="w-3/4 max-w-md animate-float" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;`,

  'src/sections/CompanyIntro/CompanyIntro.jsx': `import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const CompanyIntro = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">About Us</motion.h2>
        <motion.p variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed whitespace-pre-line">
          {companyInfo.description}
        </motion.p>
      </div>
    </section>
  );
};

export default CompanyIntro;`,

  'src/sections/ServicesPreview/ServicesPreview.jsx': `import { motion } from 'framer-motion';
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

export default ServicesPreview;`,

  'src/sections/WhyChooseUs/WhyChooseUs.jsx': `import { motion } from 'framer-motion';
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

export default WhyChooseUs;`,

  'src/sections/TechnologyStack/TechnologyStack.jsx': `import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const techs = ['React', 'Node.js', 'Python', 'AWS', 'IoT', 'AI/ML', 'Cybersecurity', 'Cloud'];

const TechnologyStack = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Technology Stack</motion.h2>
          <div className="flex flex-wrap justify-center gap-4">
            {techs.map((tech, index) => (
              <motion.span
                key={tech}
                variants={fadeInUp}
                custom={index}
                className="px-6 py-3 bg-white dark:bg-dark-cardLight rounded-full shadow-md text-gray-800 dark:text-white font-medium hover:shadow-lg hover:bg-accent-blue hover:text-white transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologyStack;`,

  'src/sections/Statistics/Statistics.jsx': `import { useEffect, useRef } from 'react';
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

export default Statistics;`,

  'src/sections/Testimonials/Testimonials.jsx': `import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import testimonials from '../../data/testimonials';

const Testimonials = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
          What Our Clients Say
        </motion.h2>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="bg-white dark:bg-dark-cardLight p-6 rounded-2xl shadow-md h-full flex flex-col">
                <p className="text-gray-600 dark:text-gray-300 italic flex-grow">"{testimonial.quote}"</p>
                <div className="flex items-center mt-4">
                  <img src={testimonial.image || '/avatar.jpg'} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;`,

  'src/sections/CTA/CTA.jsx': `import { motion } from 'framer-motion';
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

export default CTA;`,

  // About sections
  'src/sections/AboutSections/CompanyStory.jsx': `import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const CompanyStory = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-6">Our Story</motion.h2>
        <motion.p variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
          {companyInfo.description}
        </motion.p>
      </div>
    </section>
  );
};

export default CompanyStory;`,

  'src/sections/AboutSections/MissionVision.jsx': `import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const MissionVision = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-8">
          <motion.div variants={fadeInUp} className="bg-white dark:bg-dark-cardLight p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400">{companyInfo.mission}</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="bg-white dark:bg-dark-cardLight p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400">{companyInfo.vision}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVision;`,

  'src/sections/AboutSections/Values.jsx': `import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const Values = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Core Values</motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-6">
          {companyInfo.values.map((value, index) => (
            <motion.div key={index} variants={fadeInUp} custom={index} className="bg-gray-50 dark:bg-dark-card p-6 rounded-2xl text-center shadow-md">
              <div className="text-4xl mb-2">⭐</div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-white">{value}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Values;`,

  'src/sections/AboutSections/Timeline.jsx': `import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import companyInfo from '../../data/companyInfo';

const Timeline = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Journey</motion.h2>
        <div className="space-y-6">
          {companyInfo.timeline.map((item, index) => (
            <motion.div key={index} variants={fadeInUp} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row md:items-center bg-white dark:bg-dark-cardLight p-6 rounded-2xl shadow-md">
              <div className="md:w-1/4 text-accent-blue font-bold text-xl">{item.year}</div>
              <div className="md:w-3/4 text-gray-700 dark:text-gray-300">{item.event}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;`,

  // Services page sections
  'src/sections/ServicesList/ServicesList.jsx': `import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../utils/animations';
import services from '../../data/services';
import ServiceCard from '../../components/Cards/ServiceCard';

const ServicesList = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Services</motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesList;`,

  'src/sections/TechnologiesUsed/TechnologiesUsed.jsx': `import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const techs = ['React', 'Node.js', 'Python', 'AWS', 'IoT', 'AI/ML', 'Cybersecurity', 'Cloud', 'Docker', 'Kubernetes'];

const TechnologiesUsed = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Technologies We Use</motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap justify-center gap-4">
          {techs.map((tech, index) => (
            <motion.span key={tech} variants={fadeInUp} custom={index} className="px-6 py-3 bg-white dark:bg-dark-cardLight rounded-full shadow-md text-gray-800 dark:text-white font-medium">
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologiesUsed;`,

  'src/sections/Process/Process.jsx': `import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const steps = ['Discovery', 'Design', 'Development', 'Testing', 'Deployment', 'Support'];

const Process = () => {
  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Process</motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {steps.map((step, index) => (
            <motion.div key={index} variants={fadeInUp} custom={index} className="bg-gray-50 dark:bg-dark-card p-4 rounded-2xl text-center shadow-md">
              <div className="text-2xl font-bold text-accent-blue mb-2">{index + 1}</div>
              <h4 className="font-semibold text-gray-800 dark:text-white">{step}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;`,

  'src/sections/Benefits/Benefits.jsx': `import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import { FaCheckCircle } from 'react-icons/fa';

const benefits = ['Scalable Solutions', 'Cost Effective', 'Expert Team', '24/7 Support', 'Agile Methodology'];

const Benefits = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">Why Work With Us</motion.h2>
        <motion.ul variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
          {benefits.map((benefit, index) => (
            <motion.li key={index} variants={fadeInUp} custom={index} className="flex items-center space-x-4 bg-white dark:bg-dark-cardLight p-4 rounded-xl shadow-md">
              <FaCheckCircle className="text-accent-blue text-xl" />
              <span className="text-gray-700 dark:text-gray-300 text-lg">{benefit}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Benefits;`,

  // Projects page section
  'src/sections/ProjectGrid/ProjectGrid.jsx': `import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../utils/animations';
import projects from '../../data/projects';
import ProjectCard from '../../components/Cards/ProjectCard';

const categories = ['All', ...new Set(projects.map(p => p.category))];

const ProjectGrid = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filteredProjects = projects.filter(p => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.subtitle.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-8">Our Projects</motion.h2>

        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} className={\`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 \${filter === cat ? 'bg-accent-blue text-white' : 'bg-gray-200 dark:bg-dark-cardLight text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-card'}\`}>
                {cat}
              </button>
            ))}
          </div>
          <input type="text" placeholder="Search projects..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full md:w-64 px-4 py-2 rounded-full border border-gray-300 dark:border-dark-cardLight bg-white dark:bg-dark-bg text-gray-800 dark:text-white focus:ring-2 focus:ring-accent-blue focus:border-transparent" />
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
        {filteredProjects.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 mt-10">No projects found.</p>
        )}
      </div>
    </section>
  );
};

export default ProjectGrid;`,
};

// -------- Write all files --------
function writeFiles() {
  for (const [filePath, content] of Object.entries(files)) {
    const dir = path.dirname(filePath);
    // Create directories recursively
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, content);
    console.log(`✅ Created: ${filePath}`);
  }
}
// Run it
writeFiles();
console.log('🎉 All files created successfully!');
console.log('Now run: npm install');
console.log('Then: npm run dev');
