import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const PrivacyPage = () => {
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
            Privacy Policy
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
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Introduction</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              JIREH Healthcare Systems ("we," "our," or "us") is committed to protecting your privacy. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your information when you use our healthcare
              management platform and services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Information We Collect</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
              <li>Personal identification information (name, email address, phone number)</li>
              <li>Healthcare facility information</li>
              <li>Payment and billing information</li>
              <li>Usage data and analytics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">How We Use Your Information</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We use the collected information to provide, maintain, and improve our services, process transactions,
              send notifications, and comply with legal obligations. We implement industry-standard security measures to
              protect your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Data Security</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We employ HIPAA-compliant security measures to protect your information. However, no method of transmission
              over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Contact Us</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at{' '}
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

export default PrivacyPage;
