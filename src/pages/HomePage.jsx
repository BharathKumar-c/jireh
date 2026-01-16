import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const HomePage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const marqueeVariants = {
    animate: {
      x: [0, -50],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: 'loop',
          duration: 25,
          ease: 'linear',
        },
      },
    },
  };

  const trustLogos = [
    { icon: 'local_hospital', name: 'City Hospital' },
    { icon: 'cardiology', name: 'MedLife' },
    { icon: 'emergency', name: 'Apex Clinic' },
    { icon: 'vaccines', name: 'Global Health' },
    { icon: 'monitor_heart', name: 'CarePlus' },
    { icon: 'genetics', name: 'GeneSys' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main font-display antialiased overflow-x-hidden">
      <Navigation />

      <main className="relative pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background-light dark:bg-background-dark">
          <div className="absolute inset-0 bg-grid-pattern h-[800px]"></div>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
            className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-3xl"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mb-8">
            <motion.span
              variants={floatingVariants}
              animate="animate"
              className="flex h-2 w-2 rounded-full bg-primary"
            />
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              New EMR Features V2.0
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]"
          >
            Digital Transformation <br className="hidden md:block" />
            for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400">
              Modern Healthcare
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed"
          >
            The all-in-one platform to streamline hospital operations, enhance patient experiences, and secure
            medical records with enterprise-grade precision.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/request-demo')}
              className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white text-base font-bold py-4 px-8 rounded-xl transition-all shadow-xl shadow-primary/20 hover:shadow-primary/30 flex items-center justify-center gap-2"
            >
              Request Demo
              <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/features')}
              className="w-full sm:w-auto bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-700 text-base font-bold py-4 px-8 rounded-xl transition-all"
            >
              Explore Products
            </motion.button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-16 lg:mt-24 relative max-w-5xl mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 shadow-2xl shadow-slate-200/50 dark:shadow-black/50"
            >
              <div className="aspect-[16/9] w-full bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden relative">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-90"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC7GosJ-XRNsaP7_iK5HMKxh7g3KVZlz2kUNrleNgSx-xoWGwsPNciQKXQUhsHR9929s_HM1Obpe9ciJWoAKKiJiHGQWNwK8H7GT0XkjpajJy_Nog7O010xpQPldTZCCJz1qKxisEQvVb-gFCpgdRm2VS-IR5YFugVAeA4sCyHUQjtMt-XDOR4WfztpJniw2jwV2L_z9R8ebDtP2nP3c35FdrfxOo8wuR65iwiggkbGzQxMSVpJ1GRvUdUQggQmfAzibojVoYXd_Fg")',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent dark:from-slate-900/50" />

                <motion.div
                  variants={floatingVariants}
                  animate="animate"
                  style={{ animationDelay: '1s' }}
                  className="absolute top-1/4 left-1/4 bg-white/90 dark:bg-slate-800/90 backdrop-blur p-4 rounded-lg shadow-lg border border-white/20 max-w-xs"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Patient Satisfaction</div>
                      <div className="text-lg font-bold text-slate-800 dark:text-white">98.5%</div>
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '98%' }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-green-500"
                    />
                  </div>
                </motion.div>

                <motion.div
                  variants={floatingVariants}
                  animate="animate"
                  style={{ animationDelay: '0.5s' }}
                  className="absolute bottom-1/4 right-1/4 bg-white/90 dark:bg-slate-800/90 backdrop-blur p-4 rounded-lg shadow-lg border border-white/20 max-w-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full text-primary">
                      <span className="material-symbols-outlined text-sm">monitor_heart</span>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">System Status</div>
                      <div className="text-sm font-bold text-slate-800 dark:text-white">
                        All Systems Operational
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-teal-400 rounded-2xl blur opacity-20 -z-10" />
          </motion.div>
        </motion.div>
      </main>

      <section className="py-10 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-8"
          >
            Trusted by leading healthcare institutions
          </motion.p>
          <div className="relative w-full overflow-hidden no-scrollbar">
            <motion.div
              variants={marqueeVariants}
              animate="animate"
              className="flex items-center gap-16 w-max"
            >
              {[...trustLogos, ...trustLogos].map((logo, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1, opacity: 1 }}
                  className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                >
                  <span className="material-symbols-outlined text-4xl text-slate-700 dark:text-slate-300">
                    {logo.icon}
                  </span>
                  <span className="text-xl font-bold text-slate-700 dark:text-slate-300">{logo.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
