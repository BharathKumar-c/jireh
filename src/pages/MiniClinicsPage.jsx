import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const MiniClinicsPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111816] dark:text-white transition-colors duration-300">
      <Navigation />

      <main className="flex-1">
        <section className="max-w-[1200px] mx-auto px-6 py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-12 lg:flex-row items-center"
          >
            <div className="flex flex-col gap-8 lg:w-1/2">
              <div className="flex flex-col gap-4 text-left">
                <span className="text-primary font-bold tracking-widest uppercase text-xs">
                  For Modern Practitioners
                </span>
                <h1 className="text-[#111816] dark:text-white text-5xl md:text-6xl font-black leading-[1.1] tracking-[-0.033em] font-display">
                  Streamlined Solutions for Small Clinics
                </h1>
                <p className="text-[#61897f] dark:text-[#a0c4bb] text-lg md:text-xl font-medium leading-relaxed max-w-[540px]">
                  All-in-one practice management designed to reduce paperwork and focus on patient care. Efficiency meets simplicity.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-primary text-[#111816] text-base font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
                >
                  Get Started for Clinics
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 border-2 border-[#dbe6e3] dark:border-[#1e3a34] text-[#111816] dark:text-white text-base font-bold hover:bg-white dark:hover:bg-white/5 transition-all"
                >
                  Book a Demo
                </motion.button>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full lg:w-1/2"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-green-400/20 rounded-2xl p-8 relative overflow-hidden">
                <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAWnm7t5W-W3Dx1FQFsW5Z7wXpqcYFCB5Qw43sT9N5feFrDwWK33goY8c8UgkNJsY4-2caC5w4xarf3F2bzYMp8N6__oVtBq_O5r17G3Ax_z2r74PaynPn-exRQ2B2E4IJRX63RcLRNpNMbJ1EBJovSx2hMZmFml3c2Lcuu8cFd4VZiL2gPNhZbQXDQ8_PlpnxrJijh-5EVfopyIGq5Bj-ooLabeHBuSQrleEdQvtmbHWA18ktZNBGjngGZ6tTszbaJnEc68ss-0xs")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      transform: 'scale(1.1)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent dark:from-slate-800/40" />
                  
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { icon: 'calendar_month', label: 'Appointments', delay: 0 },
                        { icon: 'folder_shared', label: 'Records', delay: 0.2 },
                        { icon: 'receipt_long', label: 'Billing', delay: 0.4 },
                        { icon: 'medication', label: 'Pharmacy', delay: 0.6 },
                        { icon: 'people', label: 'Patients', delay: 0.8 },
                        { icon: 'analytics', label: 'Reports', delay: 1 },
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: item.delay,
                            type: 'spring',
                            stiffness: 200,
                            damping: 15,
                          }}
                          whileHover={{ scale: 1.1, y: -5 }}
                          className="flex flex-col items-center justify-center p-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-lg shadow-lg border border-primary/30 hover:border-primary/60 transition-all cursor-pointer"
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
                            className="text-primary mb-1"
                          >
                            <span className="material-symbols-outlined text-xl">{item.icon}</span>
                          </motion.div>
                          <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-200 text-center leading-tight">
                            {item.label}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-4 right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
                  />
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 1,
                    }}
                    className="absolute bottom-4 left-4 w-24 h-24 bg-green-400/20 rounded-full blur-xl"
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

export default MiniClinicsPage;
