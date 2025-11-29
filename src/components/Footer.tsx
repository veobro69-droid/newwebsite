const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Mission & Vision', id: 'mission-vision' },
  { label: 'Values', id: 'values' },
  { label: 'Services', id: 'services' },
  { label: 'Partners', id: 'partners' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative mt-24 bg-[#010d1f] text-white">
      <div className="absolute inset-0">
        <div className="grid-mask absolute inset-0 opacity-10"></div>
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <span className="absolute inset-0 rounded-2xl bg-white/10 blur-2xl" aria-hidden="true" />
                <img
                  src="/logo.jpg"
                  alt="Business Nesta logo"
                  className="relative z-10 h-14 w-14 rounded-2xl border border-white/20 object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="font-heading text-lg font-semibold">Business Nesta</p>
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">Consultancy</p>
              </div>
            </div>
            <p className="mt-4 text-sm italic text-white/70">"from startup to Scale up…"</p>
            <p className="mt-2 text-sm text-white/60">
              Your trusted partner for end-to-end business consultancy services.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-[#EE4523]">
              Quick Links
            </h4>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-white/70">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left transition hover:text-white"
                  data-cursor="scale"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-[#EE4523]">
              Contact Information
            </h4>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p>
                <span className="font-semibold text-white">Phone:</span>
                <br />
                <a href="tel:+919660030903" className="transition hover:text-white" data-cursor="scale">
                  +91-9660030903
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Email:</span>
                <br />
                <a href="mailto:info@businessnesta.com" className="transition hover:text-white" data-cursor="scale">
                  info@businessnesta.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Website:</span>
                <br />
                <a
                  href="https://www.businessnesta.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                  data-cursor="scale"
                >
                  www.businessnesta.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/60">
          <p>&copy; {currentYear} Business Nesta LLP. All rights reserved.</p>
          <p className="mt-2">Empowering businesses from startup to scale up with trusted consultancy services.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
