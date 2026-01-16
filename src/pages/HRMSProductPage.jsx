import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const HRMSProductPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark font-display antialiased">
      <Navigation />

      <main className="max-w-[1280px] mx-auto px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-12 items-center"
        >
          <div className="flex-1">
            <h1 className="text-4xl md:text-6xl font-black text-[#111618] dark:text-white mb-6">
              Healthcare Human Resource Management System
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
              Streamline workforce management, scheduling, payroll, and compliance for healthcare facilities.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-lg font-bold"
              >
                Request HRMS Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold"
              >
                Learn More
              </motion.button>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full lg:w-1/2"
          >
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-blue-400/20 rounded-2xl p-8 relative overflow-hidden">
              <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-primary/10 dark:from-blue-900/20 dark:to-primary/5" />
                
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="grid grid-cols-2 gap-4 w-full">
                    {[
                      { icon: 'groups', label: 'Staff', value: '250+', color: 'text-blue-500', delay: 0 },
                      { icon: 'schedule', label: 'Schedules', value: 'Active', color: 'text-primary', delay: 0.2 },
                      { icon: 'payments', label: 'Payroll', value: 'Processed', color: 'text-green-500', delay: 0.4 },
                      { icon: 'assessment', label: 'Performance', value: '98%', color: 'text-purple-500', delay: 0.6 },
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
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="flex flex-col items-center justify-center p-6 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 dark:border-slate-600 hover:border-primary/50 transition-all cursor-pointer"
                      >
                        <motion.div
                          animate={{
                            y: [0, -5, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: item.delay,
                            ease: 'easeInOut',
                          }}
                          className={`mb-3 ${item.color}`}
                        >
                          <span className="material-symbols-outlined text-4xl">{item.icon}</span>
                        </motion.div>
                        <span className="text-2xl font-black text-slate-700 dark:text-slate-200 mb-1">
                          {item.value}
                        </span>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 text-center">
                          {item.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.1, 0.2, 0.1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-4 right-4 w-24 h-24 bg-blue-400/20 rounded-full blur-xl"
                />
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.15, 0.1],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                  className="absolute bottom-4 left-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default HRMSProductPage;
