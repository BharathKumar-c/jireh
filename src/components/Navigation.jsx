import {motion, AnimatePresence} from 'framer-motion';
import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const navigate = useNavigate();

  const products = [
    {name: 'HMS', path: '/hms', icon: 'local_hospital'},
    {name: 'EMR', path: '/emr', icon: 'description'},
    {name: 'Mini Clinics', path: '/mini-clinics', icon: 'medical_services'},
    {name: 'HRMS', path: '/hrms', icon: 'groups'},
    {name: 'Token/Queue Management', path: '/token-system', icon: 'queue'},
    {name: 'CMS', path: '/cms', icon: 'content_copy'},
    {name: 'CRM', path: '/crm', icon: 'contacts'},
  ];

  const handleRequestDemo = () => {
    navigate('/request-demo');
  };

  return (
    <motion.header
      initial={{y: -100}}
      animate={{y: 0}}
      transition={{duration: 0.5}}
      className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/">
            <motion.div
              whileHover={{scale: 1.05}}
              className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">
                  medical_services
                </span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                JIREH
              </span>
            </motion.div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <div
              className="relative"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}>
              <motion.button
                whileHover={{y: -2}}
                className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-primary transition-colors dark:text-slate-300">
                Products
                <motion.span
                  animate={{rotate: isProductsOpen ? 180 : 0}}
                  transition={{duration: 0.2}}
                  className="material-symbols-outlined text-lg">
                  expand_more
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {isProductsOpen && (
                  <motion.div
                    initial={{opacity: 0, y: -10}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -10}}
                    transition={{duration: 0.2}}
                    className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="py-2">
                      {products.map((product, index) => (
                        <Link key={product.path} to={product.path}>
                          <motion.div
                            initial={{opacity: 0, x: -10}}
                            animate={{opacity: 1, x: 0}}
                            transition={{delay: index * 0.05}}
                            whileHover={{
                              x: 4,
                              backgroundColor: 'rgba(19, 182, 236, 0.1)',
                            }}
                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-primary transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-xl text-primary">
                              {product.icon}
                            </span>
                            <span>{product.name}</span>
                          </motion.div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div whileHover={{y: -2}}>
              <Link
                to="/solutions"
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors dark:text-slate-300">
                Solutions
              </Link>
            </motion.div>

            <motion.div whileHover={{y: -2}}>
              <Link
                to="/features"
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors dark:text-slate-300">
                Features
              </Link>
            </motion.div>

            <motion.div whileHover={{y: -2}}>
              <Link
                to="/pricing"
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors dark:text-slate-300">
                Pricing
              </Link>
            </motion.div>

            <motion.div whileHover={{y: -2}}>
              <Link
                to="/about"
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors dark:text-slate-300">
                About Us
              </Link>
            </motion.div>

            <motion.div whileHover={{y: -2}}>
              <Link
                to="/contact"
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors dark:text-slate-300">
                Contact
              </Link>
            </motion.div>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <motion.button
              whileHover={{scale: 1.05}}
              whileTap={{scale: 0.95}}
              onClick={handleRequestDemo}
              className="bg-primary hover:bg-primary-dark text-white text-sm font-bold py-2.5 px-5 rounded-lg transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40">
              Request Demo
            </motion.button>
          </div>

          <div className="md:hidden">
            <motion.button
              whileTap={{scale: 0.9}}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-500 hover:text-slate-700 dark:text-slate-400">
              <span className="material-symbols-outlined text-3xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-background-dark overflow-hidden">
            <div className="px-4 py-4 space-y-2">
              <div className="mb-4">
                <button
                  onClick={() => setIsProductsOpen(!isProductsOpen)}
                  className="flex items-center justify-between w-full text-sm font-semibold text-slate-600 dark:text-slate-300 py-2">
                  Products
                  <motion.span
                    animate={{rotate: isProductsOpen ? 180 : 0}}
                    className="material-symbols-outlined">
                    expand_more
                  </motion.span>
                </button>
                <AnimatePresence>
                  {isProductsOpen && (
                    <motion.div
                      initial={{height: 0, opacity: 0}}
                      animate={{height: 'auto', opacity: 1}}
                      exit={{height: 0, opacity: 0}}
                      className="overflow-hidden">
                      <div className="pl-4 space-y-2 mt-2">
                        {products.map((product) => (
                          <Link
                            key={product.path}
                            to={product.path}
                            onClick={() => {
                              setIsMenuOpen(false);
                              setIsProductsOpen(false);
                            }}
                            className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-primary py-2">
                            <span className="material-symbols-outlined text-lg">
                              {product.icon}
                            </span>
                            {product.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/solutions"
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-semibold text-slate-600 dark:text-slate-300 py-2">
                Solutions
              </Link>
              <Link
                to="/features"
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-semibold text-slate-600 dark:text-slate-300 py-2">
                Features
              </Link>
              <Link
                to="/pricing"
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-semibold text-slate-600 dark:text-slate-300 py-2">
                Pricing
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-semibold text-slate-600 dark:text-slate-300 py-2">
                About Us
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-semibold text-slate-600 dark:text-slate-300 py-2">
                Contact
              </Link>
              <motion.button
                whileTap={{scale: 0.95}}
                onClick={() => {
                  handleRequestDemo();
                  setIsMenuOpen(false);
                }}
                className="w-full bg-primary hover:bg-primary-dark text-white text-sm font-bold py-2.5 px-5 rounded-lg mt-4">
                Request Demo
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navigation;
