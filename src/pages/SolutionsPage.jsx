import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const SolutionsPage = () => {
  const solutions = [
    { name: 'Multi-Specialty Hospitals', icon: 'local_hospital', description: 'Comprehensive solutions for large healthcare facilities' },
    { name: 'Specialty Clinics', icon: 'medical_services', description: 'Tailored for specialized medical practices' },
    { name: 'Mini Clinics', icon: 'healing', description: 'Streamlined management for small practices' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111618] dark:text-white transition-colors duration-300">
      <Navigation />

      <main className="flex-1">
        <div className="px-6 md:px-10 lg:px-40 py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-[1080px] mx-auto"
          >
            <div className="relative overflow-hidden rounded-3xl bg-background-dark shadow-2xl">
              <div className="absolute inset-0 opacity-40 bg-gradient-to-br from-primary/40 to-background-dark" />
              <div className="relative flex flex-col items-center justify-center text-center p-8 md:p-20 min-h-[500px] z-10">
                <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md px-4 py-1.5 rounded-full mb-6 border border-primary/30">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span className="text-primary text-xs font-bold uppercase tracking-widest">Advanced SaaS Infrastructure</span>
                </div>
                <h1 className="text-white text-4xl md:text-6xl font-black leading-[1.1] tracking-tight max-w-[800px]">
                  Tailored Solutions for Every <span className="text-primary">Healthcare Provider</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl font-medium mt-6 max-w-[650px]">
                  Optimizing workflows and patient care through specialized digital infrastructure. Built for the modern age of medicine.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="px-6 md:px-10 lg:px-40 py-4">
            <div className="max-w-[1080px] mx-auto text-center md:text-left">
              <h2 className="text-[#111618] dark:text-white text-3xl font-extrabold leading-tight tracking-tight">
                Choose Your Provider Type
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
                Select the environment that best describes your healthcare facility.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-6 md:px-10 lg:px-40 py-8"
          >
            <div className="max-w-[1080px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {solutions.map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="text-primary mb-4">
                    <span className="material-symbols-outlined text-4xl">{solution.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#111618] dark:text-white mb-2">{solution.name}</h3>
                  <p className="text-slate-600 dark:text-slate-300">{solution.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SolutionsPage;
