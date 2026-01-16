import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-white">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6">
            About JIREH Healthcare
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Empowering healthcare providers with next-generation management tools and digital transformation solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 mb-16"
        >
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              To revolutionize healthcare management through innovative technology solutions that improve patient care,
              streamline operations, and enhance the overall healthcare experience.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Vision</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              To be the leading provider of comprehensive healthcare management systems, trusted by healthcare
              facilities worldwide for excellence, reliability, and innovation.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary/10 rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Why Choose JIREH?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            With years of experience in healthcare technology, we understand the unique challenges faced by medical
            facilities. Our solutions are designed to address these challenges head-on, providing tools that are both
            powerful and intuitive.
          </p>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
