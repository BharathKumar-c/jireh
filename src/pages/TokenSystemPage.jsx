import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const TokenSystemPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111618] dark:text-white transition-colors duration-300">
      <Navigation />

      <main className="max-w-[1280px] mx-auto px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full w-fit">
              <span className="material-symbols-outlined text-sm">bolt</span>
              <span className="text-xs font-bold uppercase tracking-wider">New Release v4.0</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight text-[#111618] dark:text-white">
              Token & Queue Management System
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Efficient patient queue management with digital tokens, real-time updates, and seamless clinic flow optimization.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-xl font-bold"
              >
                Book a Demo
              </motion.button>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative group"
          >
            <motion.div
              animate={{
                scale: [1, 1.02, 1],
                opacity: [0.1, 0.15, 0.1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl"
            />
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-cyan-400/20 rounded-2xl p-8 relative">
              <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl relative overflow-hidden border border-[#dbe3e6] dark:border-white/10">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD5n796SIbzzrjyyjCo0ios6w6ZFxARqQH7rQz6z9lQvjAPzJsOeK2XjKorBDn-jhWozR2E8m_Hgl1psMNXGZ5yJZtTx_2iieAuttg2fuByP-buYpuwNKot3DBNGFSz5j2GawdFMmABpG_KVObHvg7X33e9p1OJ5yvQcR3R7xjLNyVQiEb92ALsHexJ6EiDkHbvu4p7s0w7wehgpYiwgbKTvtV5JSv6XatAkc90hGknR8QNGZsb0bPhyEHzxjnBbMZyLXpha4YJqCc")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: 'scale(1.05)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent dark:from-slate-800/30" />
                
                <div className="absolute top-4 left-4 right-4 flex gap-2">
                  {[
                    { number: 'A42', status: 'current', delay: 0 },
                    { number: 'A43', status: 'waiting', delay: 0.2 },
                    { number: 'A44', status: 'waiting', delay: 0.4 },
                  ].map((token, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: token.delay,
                        type: 'spring',
                        stiffness: 200,
                      }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className={`flex-1 p-3 rounded-lg backdrop-blur-md shadow-lg border ${
                        token.status === 'current'
                          ? 'bg-green-500/90 text-white border-green-400'
                          : 'bg-white/90 dark:bg-slate-700/90 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold">Token</span>
                        <motion.span
                          animate={
                            token.status === 'current'
                              ? {
                                  scale: [1, 1.1, 1],
                                }
                              : {}
                          }
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="text-lg font-black"
                        >
                          {token.number}
                        </motion.span>
                      </div>
                      {token.status === 'current' && (
                        <motion.div
                          animate={{
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="text-[10px] mt-1"
                        >
                          Now Serving
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Queue Status
                      </span>
                      <span className="text-xs font-bold text-primary">12 Patients</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '65%' }}
                          transition={{ duration: 1, delay: 0.8 }}
                          className="h-full bg-gradient-to-r from-primary to-cyan-400 rounded-full"
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">65%</span>
                    </div>
                  </motion.div>
                </div>
                
                <motion.div
                  animate={{
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-1/2 right-8 w-16 h-16 bg-primary/20 rounded-full blur-xl"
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

export default TokenSystemPage;
