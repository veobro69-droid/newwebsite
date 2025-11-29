import { motion } from 'framer-motion';

const cards = [
  {
    title: 'Our Mission',
    emoji: '🎯',
    description:
      'To empower startups and businesses with the right guidance, resources, and strategies by providing end-to-end consultancy services. We simplify business processes, reduce challenges, and create opportunities that help entrepreneurs focus on growing their business.',
    gradient: 'from-[#03518F] to-[#02397a]',
  },
  {
    title: 'Our Vision',
    emoji: '🔭',
    description:
      'To become the leading business consultancy in India, recognized for trust, innovation, and results. We envision a future where every entrepreneur has access to the right tools and support to turn ideas into successful enterprises.',
    gradient: 'from-[#EE4523] to-[#d63d1f]',
  },
];

const MissionVision = () => {
  return (
    <section id="mission-vision" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#EE4523]">
            Alignment
          </p>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#0f172a] sm:text-4xl">
            Mission & Vision
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className={`relative overflow-hidden rounded-3xl border border-white/30 bg-gradient-to-br ${card.gradient} p-10 text-white shadow-2xl`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              data-cursor="scale"
            >
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-10" />
              <div className="relative z-10 space-y-5">
                <div className="emoji-icon">{card.emoji}</div>
                <h3 className="text-2xl font-bold">{card.title}</h3>
                <p className="text-base leading-relaxed text-white/90">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
