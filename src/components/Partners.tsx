const partners = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Partner ${i + 1}`,
  note: 'Logo slot',
}));

const Partners = () => {
  return (
    <section id="partners" className="bg-gradient-to-b from-white to-[#f5f8ff] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#EE4523]">
            Collaboration
          </p>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#0f172a] sm:text-4xl">
            Our Trusted Partners
          </h2>
          <p className="mt-4 text-base text-slate-600">Working together to empower businesses</p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/80 p-6 shadow-2xl shadow-slate-200">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />

          <div className="flex gap-6 whitespace-nowrap text-sm font-semibold text-slate-500">
            <div className="flex animate-partner-marquee gap-6">
              {[...partners, ...partners].map((partner, idx) => (
                <div
                  key={`${partner.id}-${idx}`}
                  className="card-hover flex h-32 w-40 flex-none items-center justify-center rounded-2xl border border-[#03518F]/10 bg-white/90 shadow-lg shadow-slate-200"
                  data-cursor="scale"
                >
                  <div className="text-center">
                    <div className="logo-placeholder mx-auto h-14 w-24 border-dashed border-[#03518F]/30">
                      <span className="text-[0.55rem] tracking-[0.6em] text-[#94a3b8]">LOGO</span>
                    </div>
                    <p className="mt-2 text-xs font-semibold text-[#03518F]">{partner.name}</p>
                    <p className="text-[0.6rem] uppercase tracking-[0.3em] text-slate-400">{partner.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes partner-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-partner-marquee {
          animation: partner-marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Partners;
