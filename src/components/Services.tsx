import { motion } from 'framer-motion';

const services = [
  { emoji: '⭐', name: 'Startup India Certificates', description: 'Government recognition & benefits' },
  { emoji: '💰', name: 'Seed Funding Consultancy', description: 'Secure initial capital' },
  { emoji: '📊', name: 'Tax Exemption', description: 'Navigate tax benefits' },
  { emoji: '✅', name: 'ISO Certificate', description: 'International quality standards' },
  { emoji: '🌍', name: 'IEC Certificate', description: 'Import-export code' },
  { emoji: '🏪', name: 'MSME Certificate', description: 'Micro & small enterprise' },
  { emoji: '🎁', name: 'Grant Funds', description: 'Non-repayable government grants' },
  { emoji: '🏦', name: 'Business Loan', description: 'Expansion financing' },
  { emoji: '🎯', name: 'Project Loan', description: 'Project-specific funding' },
  { emoji: '🛡️', name: 'CGTMSE', description: 'Collateral-free loans' },
  { emoji: '📚', name: 'CGSS', description: 'Service sector support' },
  { emoji: '👨‍💼', name: 'Mudra Loan', description: 'Micro enterprise funding' },
  { emoji: '🌾', name: 'Agricultural Loan', description: 'Agriculture financing' },
  { emoji: '🍽️', name: 'FSSAI', description: 'Food business licensing' },
  { emoji: '📱', name: 'Digital Marketing', description: 'Online growth strategies' },
  { emoji: '💻', name: 'Website Development', description: 'Professional web solutions' },
  { emoji: '🎨', name: 'Logo Design', description: 'Brand identity creation' },
  { emoji: '™️', name: 'Trademark', description: 'Intellectual property protection' },
  { emoji: '🤖', name: 'AI Solutions', description: 'Business automation' },
  { emoji: '💬', name: 'WhatsApp Blue Tick', description: 'Business verification' },
];

const Services = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#EE4523]">Services</p>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#0f172a] sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Comprehensive solutions for every stage of your business
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.03,
              },
            },
          }}
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              className="card-hover rounded-3xl border border-white/60 bg-gradient-to-b from-white to-[#f3f6ff] p-6 shadow-xl shadow-slate-200"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ rotateX: 2, rotateY: -2 }}
              data-cursor="scale"
            >
              <div className="emoji-icon">{service.emoji}</div>
              <h3 className="font-heading mt-4 text-base font-semibold text-[#03518F]">{service.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
          <motion.button
            onClick={() => scrollToSection('contact')}
            whileHover={{ y: -2, scale: 1.01 }}
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#03518F] via-[#0b4b89] to-[#02397a] px-8 py-4 text-sm font-semibold text-white shadow-2xl shadow-[#03518F]/30"
            data-cursor="scale"
          >
            <span className="relative z-10">Get Service Consultation</span>
            <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-100" />
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            className="rounded-full border border-[#03518F]/40 bg-white px-8 py-4 text-sm font-semibold text-[#03518F] shadow-xl shadow-slate-200 transition hover:border-[#03518F]"
            data-cursor="scale"
          >
            Download Company Profile
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Services;
