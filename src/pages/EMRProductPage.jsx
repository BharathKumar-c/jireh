import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const EMRProductPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111618] dark:text-gray-100 font-display transition-colors duration-300">
      <Navigation />

      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-background-dark [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#e0f2f1_100%)] dark:[background:radial-gradient(125%_125%_at_50%_10%,#101d22_40%,#0f3036_100%)]" />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full w-fit">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span className="text-xs font-bold text-primary uppercase">HIPAA Compliant</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-[#111618] dark:text-white leading-tight">
                Electronic Medical Records
                <span className="block text-primary">Made Simple</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Secure, accessible, and HIPAA-compliant EMR system designed for better care coordination and data accuracy.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary hover:bg-cyan-500 text-white px-8 py-4 rounded-lg font-bold shadow-lg"
                >
                  Request EMR Demo
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold hover:bg-primary/10"
                >
                  View Features
                </motion.button>
              </div>
            </motion.div>
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-teal-400/20 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-200 to-primary rounded-[2rem] blur-3xl opacity-20 dark:opacity-10 transform rotate-6 scale-90" />
                <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl relative overflow-hidden">
                  <div className="h-8 bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-900 h-[calc(100%-2rem)] w-full relative overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB7YImmBrDv4nMh4ZXq-nzbogjuhKlOsOiTKJTiewvwq4VkAaIUwgJ-MW2rKXRbSAVb1ecXkGpRQBF8STBvYcQmNZHyUA4aFIPd_H2KvfEadI-pRO-AuDPCvofLCI-8OHM9oM6b-KHoIA9vF_OB_SjqEtgE5KtSSIaIdb38p9eGRrgEREp13jTCJZhYo_hM6d_12c5zYUFZRA3cfkQdDIoWz-fd6m5GwfxQScp9W7zk_jXEFV6H49EWH2CC3DZyEEoqg-OJ0sGEg_I")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        transform: 'scale(1.05)',
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent dark:from-slate-800/30" />
                    
                    <motion.div
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md shadow-xl p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center gap-4"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400"
                      >
                        <span className="material-symbols-outlined">check_circle</span>
                      </motion.div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">System Optimal</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">All patient records synced securely</p>
                      </div>
                    </motion.div>
                    
                    <div className="absolute top-4 right-4 flex gap-2">
                      {[
                        { icon: 'description', color: 'text-blue-500', delay: 0 },
                        { icon: 'folder_shared', color: 'text-teal-500', delay: 0.3 },
                        { icon: 'lock', color: 'text-green-500', delay: 0.6 },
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
                          whileHover={{ scale: 1.2, rotate: 5 }}
                          className={`w-10 h-10 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-lg ${item.color}`}
                        >
                          <span className="material-symbols-outlined text-lg">{item.icon}</span>
                        </motion.div>
                      ))}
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
                      className="absolute top-1/4 left-1/4 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default EMRProductPage;
