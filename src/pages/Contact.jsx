import { useState } from 'react';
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
    if (!/\S+@\S+\.\S+/.test(formData.email)) return 'Email is invalid';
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
                    <social.icon />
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

export default Contact;