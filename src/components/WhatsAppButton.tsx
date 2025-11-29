import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/919660030903"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-8 right-8 z-40"
      aria-label="Chat on WhatsApp"
      whileHover={{ scale: 1.08 }}
      data-cursor="scale"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-green-500/30 group-hover:bg-green-500/40" />
      <span className="absolute inset-[-8px] -z-10 rounded-full bg-green-500/25 blur-2xl" />
      <div className="rounded-full bg-gradient-to-br from-green-500 to-green-600 p-4 text-white shadow-2xl shadow-green-500/40">
        <MessageCircle size={24} className="transition group-hover:rotate-6" />
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
