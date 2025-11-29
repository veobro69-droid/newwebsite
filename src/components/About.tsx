import { motion } from 'framer-motion';

const stats = [
  { number: '500+', label: 'Businesses Served', emoji: '🏢', accent: 'from-[#e0f2fe] to-[#dbeafe]' },
  { number: '20+', label: 'Professional Services', emoji: '⭐', accent: 'from-[#fef3c7] to-[#fee2e2]' },
  { number: '₹100Cr+', label: 'Funds Facilitated', emoji: '💰', accent: 'from-[#dcfce7] to-[#f0fdf4]' },
  { number: '24/7', label: 'Expert Support', emoji: '👥', accent: 'from-[#ede9fe] to-[#e0e7ff]' },
];

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-white to-[#f5f8ff] py-24">
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-mask opacity-20"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col gap-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#EE4523]">About Us</p>
          <h2 className="font-heading text-3xl font-semibold text-[#0f172a] sm:text-4xl">
            Your trusted partner for end-to-end business consultancy
          </h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            className="space-y-6 text-lg leading-relaxed text-slate-700"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <p>
              At <span className="font-semibold text-[#03518F]">Business Nesta</span>, we believe
              every business deserves the right guidance and resources to grow with confidence. We
              are a trusted business consultancy dedicated to supporting both newly registered
              startups and established businesses.
            </p>
            <p>
              Our wide range of services covers every essential step in a business journey — from
              company registration, certifications, and licensing to securing funds, grants, and
              loans. Beyond compliance and finance, we empower businesses with digital marketing
              strategies and website development.
            </p>
            <p>
              What sets us apart is our{' '}
              <span className="font-semibold text-[#03518F]">end-to-end approach</span>. Whether
              you're just starting out or looking to expand, we act as your reliable partner.
            </p>

            <div className="rounded-3xl bg-gradient-to-r from-[#03518F] to-[#02397a] p-6 text-white shadow-xl">
              <p className="text-base font-semibold uppercase tracking-[0.3em] text-white/70">
                Our Mission
              </p>
              <p className="mt-3 text-lg font-medium">
                "Our mission is to make business success easier, faster, and sustainable for every
                entrepreneur."
              </p>
            </div>
          </motion.div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                className="card-hover overflow-hidden rounded-3xl border border-white/60 bg-white/90 p-6 text-center shadow-xl shadow-slate-200 backdrop-blur-lg"
                whileHover={{ y: -4 }}
                data-cursor="scale"
              >
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.accent}`}>
                  <span className="emoji-icon">{stat.emoji}</span>
                </div>
                <p className="font-heading mt-3 text-3xl font-semibold text-[#03518F]">{stat.number}</p>
                <p className="text-sm font-semibold text-slate-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
