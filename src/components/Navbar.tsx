import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type NavbarProps = {
  isScrolled: boolean;
};

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Mission & Vision", id: "mission-vision" },
  { label: "Values", id: "values" },
  { label: "Services", id: "services" },
  { label: "Partners", id: "partners" },
];

const Navbar = ({ isScrolled }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <motion.nav
      className="fixed inset-x-0 top-0 z-50"
      initial={false}
      animate={{
        backgroundColor: isScrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.6)',
        boxShadow: isScrolled ? '0 22px 45px rgba(15,23,42,0.08)' : '0 10px 25px rgba(15,23,42,0.04)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-4 rounded-2xl px-2 py-1 transition hover:scale-[1.02]"
          data-cursor="scale"
        >
          <span className="relative flex items-center">
            <span className="absolute inset-0 rounded-2xl bg-white/60 blur-xl" aria-hidden="true" />
            <img
              src="/logo.jpg"
              alt="Business Nesta monogram"
              className="relative z-10 h-12 w-12 rounded-2xl border border-white/70 bg-white object-contain p-1"
              loading="lazy"
            />
          </span>
          <div className="text-left">
            <p className="font-heading text-base font-semibold tracking-tight text-[#03518F]">
              Business Nesta
            </p>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-gray-500">
              Consultancy
            </p>
          </div>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ label, id }) => (
            <motion.button
              key={id}
              onClick={() => scrollToSection(id)}
              whileHover={{ y: -2 }}
              className="font-heading text-sm font-semibold text-slate-600 transition hover:text-[#EE4523]"
              data-cursor="scale"
            >
              {label}
            </motion.button>
          ))}

          <motion.button
            onClick={() => scrollToSection("contact")}
            whileHover={{ y: -2, scale: 1.02 }}
            className="rounded-full bg-gradient-to-r from-[#03518F] via-[#0b4b89] to-[#02397a] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#03518F]/30 transition hover:shadow-xl"
            data-cursor="scale"
          >
            Book Consultation
          </motion.button>
        </div>

        <button
          className="relative rounded-full border border-slate-200 p-2 text-[#03518F] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          data-cursor="scale"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                menuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
              }
            />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="space-y-1 border-t border-slate-100 bg-white/95 px-6 py-4 shadow-lg backdrop-blur">
              {[...navLinks, { label: "Contact", id: "contact" }].map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="font-heading block w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                  data-cursor="scale"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#03518F] to-[#02397a] px-4 py-3 text-sm font-semibold text-white shadow-lg"
                data-cursor="scale"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
