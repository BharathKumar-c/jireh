import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const TermsPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-white">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
            Terms of Service
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-slate dark:prose-invert max-w-none space-y-6"
        >
          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Agreement to Terms</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              By accessing or using JIREH Healthcare Systems' services, you agree to be bound by these Terms of
              Service. If you disagree with any part of these terms, you may not access our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Use License</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Permission is granted to temporarily access our healthcare management platform for personal or commercial
              use. This license does not include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
              <li>Modifying or copying the materials</li>
              <li>Using the materials for any commercial purpose without authorization</li>
              <li>Removing any copyright or proprietary notations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Service Availability</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We strive to provide continuous service availability but do not guarantee uninterrupted access. We reserve
              the right to modify, suspend, or discontinue any part of our services at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">User Responsibilities</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Users are responsible for maintaining the confidentiality of their account credentials and for all
              activities that occur under their account. Users must comply with all applicable healthcare regulations,
              including HIPAA.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Limitation of Liability</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              JIREH Healthcare Systems shall not be liable for any indirect, incidental, special, or consequential
              damages resulting from the use or inability to use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Contact Information</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              For questions about these Terms of Service, please contact us at{' '}
              <a
                href="mailto:contact@jirehllp.com"
                className="text-primary hover:underline"
              >
                contact@jirehllp.com
              </a>
              .
            </p>
          </section>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsPage;
