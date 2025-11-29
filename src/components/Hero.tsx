import { motion } from 'framer-motion';
import { ArrowRight, Users, Briefcase, TrendingUp, ShieldCheck } from 'lucide-react';

const highlights = [
  {
    number: '20+',
    title: 'Professional Services',
    description: 'Complete business solutions',
    icon: Briefcase,
    accent: 'from-[#03518F] to-[#0b4b89]',
  },
  {
    number: '100%',
    title: 'End-to-End Support',
    description: 'Startup to scale-up',
    icon: TrendingUp,
    accent: 'from-[#EE4523] to-[#f97316]',
  },
  {
    number: '24/7',
    title: 'Expert Availability',
    description: 'Always by your side',
    icon: Users,
    accent: 'from-[#0ea5e9] to-[#2563eb]',
  },
];

const floatingBadges = [
  'Company registration support',
  'Funding & loan consultancy',
  'Digital growth for businesses',
];

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-50 lg:block">
        <div className="grid-mask absolute inset-0"></div>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-8">
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-[#03518F]/20 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#03518F]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ShieldCheck className="h-4 w-4 text-[#EE4523]" />
            Business Consultancy
          </motion.span>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            <h1 className="font-heading text-4xl font-semibold text-[#0f172a] sm:text-5xl lg:text-6xl">
              Business Nesta <span className="text-gradient">LLP</span>
            </h1>
            <p className="font-heading text-xl font-medium italic text-slate-600">
              "from startup to Scale up…"
            </p>
            <p className="text-lg text-slate-700">
              From company registration to funding and digital growth, we help entrepreneurs move
              from vision to success with end-to-end business consultancy.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4 pt-2 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#03518F] via-[#0b4b89] to-[#02397a] px-8 py-4 text-sm font-semibold text-white shadow-2xl shadow-[#03518F]/40"
              data-cursor="scale"
            >
              <span className="relative z-10 flex items-center gap-3">
                Talk to a Business Expert
                <ArrowRight size={18} />
              </span>
              <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-100" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="rounded-full border border-[#03518F]/30 bg-white px-8 py-4 text-sm font-semibold text-[#03518F] shadow-xl shadow-slate-200 transition hover:border-[#03518F] hover:shadow-2xl"
              data-cursor="scale"
            >
              View Our Services
            </button>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            {floatingBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[#fbd5d5] blur-3xl" />
          <div className="absolute -bottom-8 right-4 h-32 w-32 rounded-full bg-[#c1d9ff] blur-3xl" />

          <div className="relative space-y-4 rounded-[32px] border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
            <div className="grid gap-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    className="group flex items-start gap-4 rounded-2xl border border-[#03518F]/10 bg-white/90 p-5 shadow-lg transition hover:-translate-y-1 hover:border-[#03518F]/30"
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    data-cursor="scale"
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-lg`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-heading text-3xl font-semibold text-[#03518F]">{item.number}</p>
                      <p className="text-base font-semibold text-slate-900">{item.title}</p>
                      <p className="text-sm text-slate-500">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              className="rounded-2xl border border-dashed border-[#EE4523]/40 bg-[#fff5f2] p-6 text-[#7a2417]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-[#EE4523]">
                Trusted support
              </p>
              <p className="mt-2 text-lg font-semibold text-[#7a2417]">
                From startup to scale up — Business Nesta stays by your side at every milestone.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col items-center gap-3 rounded-2xl border border-[#03518F]/10 bg-white/95 p-6 text-center shadow-lg shadow-slate-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="relative flex items-center justify-center rounded-3xl border border-[#e2e8f0] bg-white p-4">
                <span className="absolute inset-0 rounded-3xl bg-[#03518F]/5 blur-2xl" aria-hidden="true" />
                <img
                  src="/logo.jpg"
                  alt="Business Nesta logo"
                  className="relative z-10 h-28 w-28 object-contain"
                  loading="lazy"
                />
              </div>
              <p className="font-heading text-lg font-semibold tracking-[0.2em] text-[#0f172a]">B NESTA</p>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Business Consultancy</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
