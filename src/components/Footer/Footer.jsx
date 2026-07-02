import { Link } from 'react-router-dom';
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
                  <social.icon />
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

export default Footer;