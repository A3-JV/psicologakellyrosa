"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function WhatsAppButton() {
  const phoneNumber = '5519993798148';
  const message = 'Olá! Gostaria de agendar uma consulta com a Kelly Rosa.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.5 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Link
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco no WhatsApp"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-16 h-16 rounded-full bg-[#25D366] shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center cursor-pointer overflow-hidden"
        >
          {/* WhatsApp Official Logo from public/images/whatsapp-logo.svg */}
          <div className="relative w-10 h-10 flex items-center justify-center">
            <Image
              src="/images/whatsapp-logo.svg"
              alt="WhatsApp"
              width={40}
              height={40}
              className="w-10 h-10"
              priority
            />
          </div>

          {/* Pulse Animation */}
          <motion.div
            className="absolute inset-0 rounded-full bg-[#25D366]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ zIndex: -1 }}
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}
