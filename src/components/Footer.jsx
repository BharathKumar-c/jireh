import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerLinks = {
    platform: [
      { label: 'HMS Features', path: '/hms' },
      { label: 'Telemedicine', path: '/features' },
      { label: 'Integrations', path: '/features' },
    ],
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Careers', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
    legal: [
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms of Service', path: '/terms' },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <footer className="bg-[#f6f8f8] dark:bg-gray-900 border-t border-[#e5e8eb] dark:border-gray-800 py-12 px-10 lg:px-40">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between gap-10"
      >
        <motion.div variants={itemVariants} className="flex flex-col gap-4">
          <Link to="/">
            <div className="flex items-center gap-2 text-[#111618] dark:text-white cursor-pointer">
              <span className="material-symbols-outlined !text-[28px] text-primary">
                local_hospital
              </span>
              <h2 className="text-xl font-bold">JIREH Healthcare</h2>
            </div>
          </Link>
          <p className="text-[#607781] dark:text-gray-400 max-w-xs text-sm">
            Empowering healthcare providers with next-generation management tools.
          </p>
          <div className="flex flex-col gap-2 mt-4">
            <a
              href="mailto:contact@jirehllp.com"
              className="text-sm text-[#607781] dark:text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">email</span>
              contact@jirehllp.com
            </a>
            <a
              href="tel:+918610130371"
              className="text-sm text-[#607781] dark:text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">phone</span>
              +91 86101 30371
            </a>
          </div>
        </motion.div>

        <div className="flex gap-16 flex-wrap">
          <motion.div variants={itemVariants} className="flex flex-col gap-3">
            <h4 className="font-bold text-[#111618] dark:text-white">Platform</h4>
            {footerLinks.platform.map((link) => (
              <motion.div key={link.label} whileHover={{ x: 4 }}>
                <Link
                  to={link.path}
                  className="text-sm text-[#607781] dark:text-gray-400 hover:text-primary transition-colors block"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col gap-3">
            <h4 className="font-bold text-[#111618] dark:text-white">Company</h4>
            {footerLinks.company.map((link) => (
              <motion.div key={link.label} whileHover={{ x: 4 }}>
                <Link
                  to={link.path}
                  className="text-sm text-[#607781] dark:text-gray-400 hover:text-primary transition-colors block"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col gap-3">
            <h4 className="font-bold text-[#111618] dark:text-white">Legal</h4>
            {footerLinks.legal.map((link) => (
              <motion.div key={link.label} whileHover={{ x: 4 }}>
                <Link
                  to={link.path}
                  className="text-sm text-[#607781] dark:text-gray-400 hover:text-primary transition-colors block"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-[1200px] mx-auto mt-10 pt-6 border-t border-[#dbe3e6] dark:border-gray-800 text-center md:text-left">
        <p className="text-xs text-[#607781] dark:text-gray-500">
          © 2026 JIREH Healthcare Systems. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
