import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const CMSProductPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111618] dark:text-white antialiased">
      <Navigation />

      <main className="max-w-[1280px] mx-auto overflow-x-hidden">
        <section className="px-6 md:px-10 lg:px-40 py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row gap-12 items-center"
          >
            <div className="flex-1">
              <h1 className="text-4xl md:text-6xl font-black text-[#111618] dark:text-white mb-6">
                Healthcare Content Management System
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
                Manage and organize healthcare content, documents, and resources with ease.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-lg font-bold"
              >
                Request CMS Demo
              </motion.button>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full lg:w-1/2"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-indigo-400/20 rounded-2xl p-8 relative overflow-hidden">
                <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-primary/10 dark:from-indigo-900/20 dark:to-primary/5" />
                  
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="grid grid-cols-3 gap-3 w-full">
                      {[
                        { icon: 'description', label: 'Documents', delay: 0 },
                        { icon: 'folder', label: 'Files', delay: 0.15 },
                        { icon: 'image', label: 'Media', delay: 0.3 },
                        { icon: 'video_library', label: 'Videos', delay: 0.45 },
                        { icon: 'article', label: 'Articles', delay: 0.6 },
                        { icon: 'storage', label: 'Storage', delay: 0.75 },
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: item.delay,
                            type: 'spring',
                            stiffness: 200,
                          }}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="flex flex-col items-center justify-center p-4 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-lg shadow-md border border-slate-200 dark:border-slate-600 hover:border-indigo-400/50 transition-all cursor-pointer"
                        >
                          <motion.div
                            animate={{
                              y: [0, -3, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: item.delay,
                              ease: 'easeInOut',
                            }}
                            className="text-indigo-500 mb-2"
                          >
                            <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                          </motion.div>
                          <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 text-center leading-tight">
                            {item.label}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{
                      rotate: [0, 90, 0],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-1/4 right-1/4 w-20 h-20 bg-indigo-400/20 rounded-full blur-xl"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CMSProductPage;
