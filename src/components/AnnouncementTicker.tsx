const announcements = [
  'Startup & MSME advisory',
  'Funds & grants guidance',
  'Digital growth for businesses',
  'Company registration support',
  'Funding & loan consultancy',
  'ISO & FSSAI certification',
];

const AnnouncementTicker = () => {
  return (
    <div className="mt-20 overflow-hidden border-y border-white/30 bg-gradient-to-r from-[#EE4523] via-[#f97316] to-[#03518F] text-white">
      <div className="relative flex items-center gap-4 px-4 py-3 sm:px-10">
        <div className="flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
          <span className="inline-block h-2 w-2 rounded-full bg-white"></span>
          Live Updates
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-gradient pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#EE4523] via-transparent to-transparent" />
          <div className="ticker-gradient pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#03518F] via-transparent to-transparent" />
          <div className="ticker-track flex gap-10 whitespace-nowrap text-sm font-semibold tracking-wide">
            {[...announcements, ...announcements].map((item, idx) => (
              <span key={idx} className="flex items-center gap-2" data-cursor="scale">
                <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker 28s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AnnouncementTicker;
