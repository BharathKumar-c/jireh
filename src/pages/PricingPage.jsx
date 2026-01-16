import { motion } from 'framer-motion';
import { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const PricingPage = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Clinic',
      monthlyPrice: 299,
      yearlyPrice: 239,
      description: 'Essential management for private practices.',
      features: ['Patient Records', 'Billing Module', '1-5 Users', 'Basic Support'],
    },
    {
      name: 'Hospital',
      monthlyPrice: 999,
      yearlyPrice: 799,
      description: 'Advanced tools for growing medical centers.',
      features: ['All Clinic Features', 'Unlimited Users', 'Advanced Analytics', 'Priority Support', 'Custom Integrations'],
      popular: true,
    },
    {
      name: 'Enterprise',
      monthlyPrice: 2499,
      yearlyPrice: 1999,
      description: 'Complete solution for large healthcare networks.',
      features: ['All Hospital Features', 'Dedicated Support', 'Custom Development', 'SLA Guarantee', 'Training & Onboarding'],
    },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white overflow-x-hidden">
      <Navigation />

      <main className="flex flex-col items-center justify-center w-full pb-20">
        <section className="w-full max-w-7xl px-4 md:px-10 pt-16 pb-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-extrabold text-text-main dark:text-white mb-4 tracking-tight"
          >
            Flexible Plans for Every <br className="hidden md:block" /> Healthcare Provider
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary dark:text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Scalable solutions designed to streamline operations, whether you're a single clinic or a nationwide hospital network.
          </motion.p>
        </section>

        <section className="w-full max-w-7xl px-4 md:px-10 py-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-4 bg-white dark:bg-slate-800 p-2 pl-6 pr-2 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            <span className="text-sm font-bold text-text-main dark:text-white">Monthly</span>
            <label className="relative flex h-[32px] w-[56px] cursor-pointer items-center rounded-full border-none bg-slate-200 dark:bg-slate-600 p-1 has-[:checked]:bg-primary transition-colors">
              <input
                type="checkbox"
                checked={isYearly}
                onChange={(e) => setIsYearly(e.target.checked)}
                className="peer sr-only"
              />
              <div className="h-6 w-6 rounded-full bg-white shadow-sm transition-all peer-checked:translate-x-6" />
            </label>
            <span className="text-sm font-bold text-text-main dark:text-white flex items-center gap-2">
              Yearly
              <span className="hidden sm:inline-block bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </span>
          </motion.div>
        </section>

        <section className="w-full max-w-7xl px-4 md:px-10 py-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`flex flex-col gap-6 rounded-2xl border ${
                  plan.popular
                    ? 'border-2 border-primary bg-white dark:bg-slate-800 shadow-xl shadow-primary/10 z-10 transform md:-translate-y-2'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md'
                } p-8 transition-shadow`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    Most Popular
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">{plan.name}</h3>
                  <p className="text-sm text-text-secondary dark:text-slate-400 mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-text-main dark:text-white tracking-tight">
                      ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-base font-medium text-text-secondary dark:text-slate-400">/mo</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full h-12 rounded-xl text-sm font-bold transition-colors ${
                    plan.popular
                      ? 'bg-primary hover:bg-primary/90 text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-text-main dark:text-white'
                  }`}
                >
                  Start Free Trial
                </motion.button>
                <div className="space-y-4 pt-2">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 text-sm text-text-main dark:text-slate-200">
                      <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PricingPage;
