import { useState } from 'react';
import { Phone, Mail, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  'Startup India Certificates',
  'Seed Funding',
  'Tax Exemption',
  'ISO Certificate',
  'IEC Certificate',
  'MSME Certificate',
  'Grant Funds',
  'Business Loan',
  'Project Loan',
  'CGTMSE',
  'CGSS',
  'Mudra Loan',
  'Agricultural Loan',
  'FSSAI',
  'Digital Marketing',
  'Website Development',
  'Logo Design',
  'Trademark',
  'AI Solutions',
  'WhatsApp Blue Tick',
];

const Contact = () => {
  const [successMessage, setSuccessMessage] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    services: [] as string[],
    message: '',
  });

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 5000);
    setFormData({ name: '', email: '', phone: '', company: '', services: [], message: '' });
  };

  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#EE4523]">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#0f172a] sm:text-4xl">Contact Us</h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-base text-slate-600">
              Ready to take your business from startup to scale up? Reach out to our experts today.
            </p>

            <div className="rounded-3xl bg-gradient-to-br from-[#03518F] to-[#02397a] p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-bold">Get in Touch</h3>
              <p className="mt-3 text-sm text-white/80">
                Speak directly with our team for tailored business guidance.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-white/15 p-3 text-white shadow-inner">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-white/60">Call Us</p>
                    <a href="tel:+919660030903" className="block text-lg font-semibold" data-cursor="scale">
                      +91-9660030903
                    </a>
                    <a href="tel:+919660020702" className="text-lg font-semibold" data-cursor="scale">
                      +91-9660020702
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-white/15 p-3 text-white shadow-inner">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-white/60">Email Us</p>
                    <a href="mailto:info@businessnesta.com" className="text-lg font-semibold" data-cursor="scale">
                      info@businessnesta.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 rounded-2xl border border-white/30 bg-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.4em] text-white/70">Business Hours</p>
                <p className="mt-3 text-sm">
                  <span className="font-semibold">Mon-Fri:</span> 9 AM - 6 PM
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Sat:</span> 10 AM - 4 PM
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="rounded-3xl border border-white/60 bg-white/90 p-8 shadow-2xl shadow-slate-200 backdrop-blur"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold text-[#03518F]">Request a Consultation</h3>
            <p className="mt-2 text-sm text-slate-500">
              Tell us what you need and we will reach out shortly.
            </p>

            {successMessage && (
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
                <CheckCircle size={18} />
                Thank you! We'll contact you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#03518F] focus:ring-2 focus:ring-[#03518F]/20"
                  placeholder="Your full name"
                  data-cursor="scale"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#03518F] focus:ring-2 focus:ring-[#03518F]/20"
                    placeholder="your@email.com"
                    data-cursor="scale"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#03518F] focus:ring-2 focus:ring-[#03518F]/20"
                    placeholder="+91-XXXXXXXXXX"
                    data-cursor="scale"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#03518F] focus:ring-2 focus:ring-[#03518F]/20"
                  placeholder="Your company name"
                  data-cursor="scale"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Services Interested In
                </label>
                <div className="mt-2 max-h-40 space-y-2 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3">
                  {services.map((service) => (
                    <label
                      key={service}
                      className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.services.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                        className="h-4 w-4 rounded border-slate-300 text-[#03518F] focus:ring-[#03518F]"
                      />
                      {service}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-2 w-full resize-none rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#03518F] focus:ring-2 focus:ring-[#03518F]/20"
                  placeholder="Tell us about your business needs..."
                  data-cursor="scale"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2, scale: 1.01 }}
                className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#03518F] via-[#0b4b89] to-[#02397a] px-8 py-4 text-sm font-semibold text-white shadow-2xl shadow-[#03518F]/30"
                data-cursor="scale"
              >
                <span className="relative z-10">Request a Consultation</span>
                <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-100" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
