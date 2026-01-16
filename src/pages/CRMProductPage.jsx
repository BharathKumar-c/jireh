import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const CRMProductPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111618] dark:text-white transition-colors duration-300">
      <Navigation />

      <main className="max-w-[1200px] mx-auto px-6 md:px-20 lg:px-10">
        <section className="py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-10 lg:flex-row items-center"
          >
            <div className="flex flex-col gap-8 flex-1">
              <div className="flex flex-col gap-4 text-left">
                <h1 className="text-[#111618] dark:text-white text-4xl md:text-6xl font-black leading-tight">
                  Customer Relationship Management
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  Nurture patient relationships, manage communications, and enhance engagement with our comprehensive CRM solution.
                </p>
              </div>
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white px-8 py-4 rounded-xl font-bold"
                >
                  Get Started
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-primary text-primary px-8 py-4 rounded-xl font-bold"
                >
                  Learn More
                </motion.button>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full lg:w-1/2"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-purple-400/20 rounded-2xl p-8 relative overflow-hidden">
                <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-primary/10 dark:from-purple-900/20 dark:to-primary/5" />
                  
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="w-full space-y-4">
                      {[
                        { icon: 'person', label: 'Patient Engagement', value: '95%', color: 'text-purple-500', delay: 0 },
                        { icon: 'chat', label: 'Communications', value: '1.2K', color: 'text-primary', delay: 0.2 },
                        { icon: 'favorite', label: 'Satisfaction', value: '4.9★', color: 'text-pink-500', delay: 0.4 },
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: item.delay,
                            type: 'spring',
                            stiffness: 200,
                          }}
                          whileHover={{ scale: 1.02, x: 5 }}
                          className="flex items-center gap-4 p-5 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 dark:border-slate-600 hover:border-purple-400/50 transition-all cursor-pointer"
                        >
                          <motion.div
                            animate={{
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: item.delay,
                              ease: 'easeInOut',
                            }}
                            className={`p-3 rounded-lg ${item.color} ${
                              item.color.includes('purple')
                                ? 'bg-purple-100 dark:bg-purple-900/30'
                                : item.color.includes('primary')
                                ? 'bg-primary/10 dark:bg-primary/20'
                                : 'bg-pink-100 dark:bg-pink-900/30'
                            }`}
                          >
                            <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                          </motion.div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                              {item.label}
                            </p>
                            <p className="text-2xl font-black text-slate-700 dark:text-slate-200">
                              {item.value}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute bottom-4 right-4 w-28 h-28 bg-purple-400/20 rounded-full blur-2xl"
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

export default CRMProductPage;
