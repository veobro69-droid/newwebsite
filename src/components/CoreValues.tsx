import { motion } from 'framer-motion';

const values = [
  { emoji: '🛡️', title: 'Trust & Integrity', description: 'Transparent and dependable at every step' },
  { emoji: '🎯', title: 'Client Success First', description: 'Your growth is our priority' },
  { emoji: '💡', title: 'Innovation & Excellence', description: 'Creative solutions for modern challenges' },
  { emoji: '🤝', title: 'Collaboration & Partnership', description: 'Working hand-in-hand with clients' },
  { emoji: '📈', title: 'Continuous Growth', description: 'Always learning and improving' },
];

const CoreValues = () => {
  return (
    <section id="values" className="bg-gradient-to-b from-[#f5f8ff] to-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#EE4523]">Values</p>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#0f172a] sm:text-4xl">Our Core Values</h2>
          <p className="mt-4 text-base text-slate-600">The principles that guide everything we do</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="group rounded-3xl border border-white/50 bg-white/90 p-6 text-center shadow-xl shadow-slate-200 backdrop-blur"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              whileHover={{ y: -6 }}
              data-cursor="scale"
            >
              <div className="emoji-icon">{value.emoji}</div>
              <h3 className="font-heading mt-3 text-lg font-semibold text-[#03518F]">{value.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
