import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const HMSProductPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const features = [
    {
      icon: 'clinical_notes',
      title: 'OPD & IPD',
      description:
        'Seamless patient tracking from initial appointment booking to discharge summaries and follow-ups.',
    },
    {
      icon: 'receipt_long',
      title: 'Smart Billing',
      description:
        'Automated invoicing, payment tracking, and integrated insurance claims processing to reduce leakage.',
    },
    {
      icon: 'vaccines',
      title: 'Pharmacy',
      description:
        'Real-time inventory tracking, expiry alerts, and direct e-prescription integration for faster dispensing.',
    },
    {
      icon: 'bed',
      title: 'Bed Management',
      description:
        'Live visualization of bed occupancy, housekeeping status, and smart ward allocation.',
    },
  ];

  const personas = [
    {
      icon: 'admin_panel_settings',
      title: 'Administrators',
      description: 'Gain bird\'s-eye visibility over revenue, operational bottlenecks, and staff performance.',
      color: 'blue',
    },
    {
      icon: 'stethoscope',
      title: 'Doctors & Nurses',
      description: 'Access patient history in seconds, prescribe digitally, and spend more time on care.',
      color: 'green',
    },
    {
      icon: 'support_agent',
      title: 'Front Desk',
      description: 'Manage queues efficiently, process fast check-ins, and handle billing without errors.',
      color: 'purple',
    },
  ];

  const benefits = [
    {
      icon: 'lock_person',
      title: 'Bank-Grade Security',
      description:
        'Your patient data is encrypted and backed up daily. Full role-based access control keeps sensitive info safe.',
    },
    {
      icon: 'hub',
      title: 'Seamless Interoperability',
      description:
        'Connects effortlessly with existing LIS, PACS, and accounting software via our robust API.',
    },
    {
      icon: 'insights',
      title: 'Actionable Analytics',
      description:
        'Turn raw data into decisions. Visualize occupancy trends, revenue sources, and inventory needs instantly.',
    },
  ];

  const trustPartners = [
    { icon: 'cardiology', name: 'CardioHealth' },
    { icon: 'neurology', name: 'NeuroCare' },
    { icon: 'pediatrics', name: 'PediGroup' },
    { icon: 'orthopedics', name: 'OrthoSys' },
  ];

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-[#111618] dark:text-white overflow-x-hidden">
      <Navigation />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-5"
      >
        <div className="flex flex-col max-w-[1200px] flex-1">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-10 px-4 py-10 lg:flex-row items-center"
          >
            <div className="flex flex-col gap-6 lg:w-1/2 justify-center">
              <motion.div variants={itemVariants} className="flex flex-col gap-4 text-left">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary w-fit"
                >
                  <span className="material-symbols-outlined !text-sm">verified</span>
                  <span>#1 Rated Hospital Management System</span>
                </motion.div>
                <h1 className="text-[#111618] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl lg:text-6xl">
                  Complete Hospital Orchestration: From Admission to Discharge
                </h1>
                <h2 className="text-[#607781] dark:text-gray-300 text-lg font-normal leading-normal max-w-[600px]">
                  Streamline operations, reduce errors, and improve patient outcomes with the JIREH HMS. A
                  unified platform for modern healthcare facilities.
                </h2>
              </motion.div>
              <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex min-w-[140px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
                >
                  <span className="truncate">Request HMS Demo</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex min-w-[140px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-white dark:bg-gray-800 border border-[#dbe3e6] dark:border-gray-700 text-[#111618] dark:text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="truncate">View Features</span>
                </motion.button>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-4 text-sm text-[#607781] dark:text-gray-400 mt-2"
              >
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined !text-[18px] text-primary">check_circle</span>
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined !text-[18px] text-primary">check_circle</span>
                  <span>24/7 Support</span>
                </div>
              </motion.div>
            </div>
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-2xl shadow-2xl border border-[#e5e8eb] dark:border-gray-700 overflow-hidden relative">
                <div
                  className="absolute inset-0 bg-cover bg-center rounded-2xl"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDd2Cb5C2ajVSstBOqEQ1eTlEw5bmefKLh9DGppb1DERLL9KPGa5BX4v86BaJCI9NozE8eG11ZTgFIw1JQpZTR1BGMadGXvjS8B7AQZ6fWCPRaUpDfe2UToRePxKbxazqVbRW2-as6U1XY5CbMw6K7UEe8pV8tR_KP1upjeodwnBp8T-qiKi35InMrSsvhzQAR7ph_Di0_04YYVg2lWa7EzywsBgEk1ALlCcUWRxkXv7uCexrZpAAN8kWYlWdBFiXtRUKm1WKWeRag")',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl overflow-hidden" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full border-y border-[#e5e8eb] dark:border-gray-800 bg-white dark:bg-background-dark py-8"
      >
        <div className="px-4 md:px-10 lg:px-40 flex justify-center">
          <div className="max-w-[1200px] w-full flex flex-col md:flex-row items-center justify-between gap-8 opacity-70">
            <p className="text-sm font-bold text-gray-400 whitespace-nowrap">TRUSTED BY 500+ CLINICS</p>
            <div className="flex flex-wrap justify-center md:justify-end gap-8 md:gap-12 grayscale">
              {trustPartners.map((partner, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1, grayscale: 0, opacity: 1 }}
                  className="flex items-center gap-2 text-xl font-bold text-gray-400"
                >
                  <span className="material-symbols-outlined">{partner.icon}</span>
                  {partner.name}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <section className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-16 bg-[#f6f8f8] dark:bg-[#101d22]">
        <div className="flex flex-col max-w-[1200px] flex-1 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center gap-4"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Key Modules</h2>
            <h1 className="text-[#111618] dark:text-white text-3xl md:text-4xl font-black leading-tight max-w-[720px]">
              Everything You Need to Run a Modern Hospital
            </h1>
            <p className="text-[#607781] dark:text-gray-300 text-base md:text-lg font-normal leading-normal max-w-[720px]">
              Our HMS covers every aspect of hospital administration, ensuring seamless workflows across
              departments and superior patient care.
            </p>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="flex flex-col gap-4 rounded-2xl border border-[#dbe3e6] dark:border-gray-700 bg-white dark:bg-gray-800 p-6 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined text-[28px]">{feature.icon}</span>
                </motion.div>
                <div className="flex flex-col gap-2">
                  <h2 className="text-[#111618] dark:text-white text-lg font-bold leading-tight">
                    {feature.title}
                  </h2>
                  <p className="text-[#607781] dark:text-gray-400 text-sm font-normal leading-normal">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-20 bg-white dark:bg-background-dark">
        <div className="flex flex-col max-w-[1200px] flex-1">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-[#111618] dark:text-white text-3xl md:text-4xl font-black leading-tight">
                Built for the Entire Healthcare Ecosystem
              </h2>
              <p className="text-[#607781] dark:text-gray-300 text-lg">
                JIREH HMS unifies your staff on a single platform, giving each role the specific tools they
                need to succeed without the clutter.
              </p>
              <div className="flex flex-col gap-4 mt-4">
                {personas.map((persona, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 8, scale: 1.02 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-[#f6f8f8] dark:bg-gray-800/50 hover:bg-[#f0f3f4] dark:hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <div
                      className={`size-10 rounded-full flex items-center justify-center shrink-0 ${
                        persona.color === 'blue'
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
                          : persona.color === 'green'
                          ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300'
                          : 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300'
                      }`}
                    >
                      <span className="material-symbols-outlined">{persona.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#111618] dark:text-white">{persona.title}</h3>
                      <p className="text-sm text-[#607781] dark:text-gray-400">{persona.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative h-full min-h-[400px] w-full"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 right-0 w-3/4 h-3/4 bg-gray-200 dark:bg-gray-700 rounded-2xl z-0 transform translate-x-4 -translate-y-4"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative z-10 w-full h-full bg-cover bg-center rounded-2xl shadow-2xl"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCjR_PvB3lVKVM6GcW0LrWepF2Zwzash31Mn2BPonp6rYUa1Vi8-rvRI7HrlFNk7fzrU0susxxgYTSwELMcLXnEBLTkP2TWjzJ2VVsGSQ2H1Yc95FrLqMEdJSKgrQQsz8LFGY1tW89RQP9AqOps9PS7ccrC5tkybsftXqlZfZTjeCbfjCALuKw4MXLhKaG1Mcs10IErFOUT7xVuJ47kOxacAy_s3ZEa9Bcyd64SR5UL4rWwyF-aA3RbbaVyxoSXdFQb4XhO6B5M8kw")',
                  minHeight: '400px',
                }}
              />
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-8 -left-6 z-20 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 flex items-center gap-3"
              >
                <div className="bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 p-2 rounded-lg">
                  <span className="material-symbols-outlined">trending_up</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase">Efficiency</p>
                  <p className="text-sm font-bold text-[#111618] dark:text-white">30% Faster Discharge</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-20 bg-[#f6f8f8] dark:bg-[#101d22]">
        <div className="flex flex-col max-w-[1200px] flex-1 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-[#111618] dark:text-white text-3xl font-bold mb-4">
              Why Top Hospitals Choose JIREH
            </h2>
            <p className="text-[#607781] dark:text-gray-300 max-w-2xl mx-auto">
              Focus on patient care while we handle the complexity of your infrastructure.
            </p>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl text-center shadow-sm transition-transform duration-300 cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="bg-primary/10 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <span className="material-symbols-outlined text-3xl">{benefit.icon}</span>
                </motion.div>
                <h3 className="text-xl font-bold text-[#111618] dark:text-white mb-3">{benefit.title}</h3>
                <p className="text-[#607781] dark:text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-24 bg-white dark:bg-background-dark"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="w-full max-w-[1200px] rounded-3xl bg-primary relative overflow-hidden flex flex-col items-center justify-center text-center p-10 md:p-20 text-white"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
            className="absolute bottom-0 right-0 w-80 h-80 bg-black opacity-10 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"
          />
          <h2 className="relative z-10 text-3xl md:text-5xl font-black tracking-tight mb-6">
            Ready to Modernize Your Hospital?
          </h2>
          <p className="relative z-10 text-white/90 text-lg md:text-xl max-w-2xl mb-10">
            Join hundreds of healthcare facilities that have reduced operational costs and improved patient
            satisfaction with JIREH HMS.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-white text-primary text-lg font-bold hover:bg-gray-100 transition-colors shadow-xl"
            >
              Request HMS Demo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-transparent border-2 border-white text-white text-lg font-bold hover:bg-white/10 transition-colors"
            >
              Contact Sales
            </motion.button>
          </div>
        </motion.div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default HMSProductPage;
