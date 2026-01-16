import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const FeaturesPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const features = [
    {
      icon: 'account_circle',
      title: 'Patient Management',
      description:
        'Streamline registration, track patient history, and manage demographics effortlessly from a single dashboard.',
    },
    {
      icon: 'description',
      title: 'Electronic Medical Records',
      description:
        'Secure, accessible, and HIPAA-compliant EMR system designed for better care coordination and data accuracy.',
    },
    {
      icon: 'credit_card',
      title: 'Smart Billing',
      description:
        'Automated invoicing with seamless insurance integration to reduce errors and accelerate revenue cycles.',
    },
    {
      icon: 'calendar_month',
      title: 'Appointment Scheduling',
      description:
        'Reduce no-shows with automated SMS/Email reminders and an intelligent drag-and-drop scheduling calendar.',
    },
    {
      icon: 'videocam',
      title: 'Telehealth Integration',
      description:
        'Built-in high-definition video consultation tools allowing doctors to provide remote care securely.',
    },
    {
      icon: 'bar_chart',
      title: 'Analytics & Reporting',
      description:
        'Gain actionable data-driven insights to optimize hospital operations, staff allocation, and patient flow.',
    },
  ];

  const steps = [
    {
      icon: 'settings_account_box',
      title: 'Setup',
      step: 'Step 1',
      description: 'Create your secure clinic profile and import initial data effortlessly.',
      active: true,
    },
    {
      icon: 'tune',
      title: 'Customization',
      step: 'Step 2',
      description: 'Configure user roles, workflows, and permissions to match your needs.',
      active: false,
    },
    {
      icon: 'check_circle',
      title: 'Operations',
      step: 'Step 3',
      description: 'Go live! Migrate full data and start managing patients immediately.',
      active: false,
    },
    {
      icon: 'support_agent',
      title: 'Support',
      step: 'Step 4',
      description: 'We provide 24/7 dedicated assistance to ensure smooth operations.',
      active: false,
    },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-300">
      <Navigation />

      <main className="flex-1">
        <section className="py-16 sm:py-24 relative overflow-hidden" id="features">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-40 -left-20 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 flex flex-col items-center text-center"
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="mb-3 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary"
              >
                Core Features
              </motion.span>
              <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
                Powerful tools for modern healthcare
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
                Our platform integrates every aspect of hospital management into one seamless interface,
                designed for clarity and efficiency.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 cursor-pointer"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="flex size-12 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary"
                  >
                    <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-white dark:bg-slate-900" id="how-it-works">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 text-center"
            >
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                Streamlined Implementation
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                Get up and running in no time with our guided onboarding process.
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-0 top-8 hidden h-0.5 w-full -translate-y-1/2 bg-slate-200 dark:bg-slate-700 md:block lg:top-10" />

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8"
              >
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -10, scale: 1.05 }}
                    className="relative flex flex-col items-center text-center"
                  >
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`relative z-10 mb-6 flex size-16 items-center justify-center rounded-full border-4 border-white dark:border-slate-900 ${
                        step.active
                          ? 'bg-primary text-white shadow-lg'
                          : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-lg ring-1 ring-slate-200 dark:ring-slate-700'
                      } lg:size-20`}
                    >
                      <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                    </motion.div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{step.title}</h3>
                    <span
                      className={`mb-2 text-sm font-semibold uppercase ${
                        step.active ? 'text-primary' : 'text-slate-400'
                      }`}
                    >
                      {step.step}
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 flex flex-col items-center justify-center gap-6 rounded-3xl bg-slate-100 dark:bg-slate-800 p-10 text-center sm:p-16"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Ready to transform your healthcare facility?
              </h2>
              <div className="flex flex-col gap-4 sm:flex-row">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl bg-primary py-3 px-6 text-base font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-dark hover:shadow-primary/50"
                >
                  Start Free Trial
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 py-3 px-6 text-base font-bold text-slate-900 dark:text-white transition-all hover:bg-slate-50 dark:hover:bg-slate-600"
                >
                  Contact Sales
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturesPage;
