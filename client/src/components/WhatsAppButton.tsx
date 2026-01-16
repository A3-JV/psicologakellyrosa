import { X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '5511982344321';
  const message = 'Olá! Gostaria de agendar uma consulta com a Kelly Rosa.';

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const floatingVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
    },
    exit: {
      scale: 0,
      opacity: 0,
    },
  };

  const menuVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
    },
    exit: {
      opacity: 0,
      y: 10,
    },
  };

  const buttonVariants = {
    hover: { scale: 1.1 },
    tap: { scale: 0.95 },
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Menu Items */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col gap-3 mb-2"
          >
            {/* Message Option */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="flex items-center gap-3 bg-white rounded-full px-4 py-3 shadow-lg hover:shadow-xl transition-shadow"
            >
              <span className="text-sm font-medium text-foreground whitespace-nowrap">
                Enviar Mensagem
              </span>
              <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="white"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.503-2.35 1.236-3.356 2.242-1.005 1.006-1.738 2.118-2.241 3.353-.506 1.26-.776 2.61-.823 4.069-.046 1.46.192 2.944.717 4.358l-1.053 3.844 3.937-1.032c1.289.682 2.73 1.042 4.2 1.088 1.47.046 2.96-.192 4.375-.717 1.24-.503 2.351-1.236 3.356-2.242 1.005-1.005 1.738-2.117 2.242-3.352.505-1.26.776-2.61.822-4.07.047-1.46-.192-2.944-.717-4.358l1.053-3.844-3.937 1.032a9.87 9.87 0 00-4.255-.949z" />
                </svg>
              </div>
            </motion.a>

            {/* Call Option */}
            <motion.a
              href="tel:+5511982344321"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="flex items-center gap-3 bg-white rounded-full px-4 py-3 shadow-lg hover:shadow-xl transition-shadow"
            >
              <span className="text-sm font-medium text-foreground whitespace-nowrap">
                Ligar
              </span>
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.92 7.02C17.45 6.18 16.51 5.55 15.46 5.55c-1.05 0-1.99.63-2.46 1.47C12.97 5.77 12.25 5 11.3 5c-1.45 0-2.7 1.25-2.7 2.7 0 .64.23 1.23.63 1.69C7.18 8.75 6.38 9.67 6.38 10.8v3.24c0 1.65 1.35 3 3 3h7.84c1.65 0 3-1.35 3-3v-3.24c0-1.13-.8-2.05-1.84-2.75z" />
                </svg>
              </div>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button - Official WhatsApp Logo */}
      <motion.button
        variants={floatingVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        whileHover="hover"
        whileTap="tap"
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="whatsapp"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <svg
                className="w-8 h-8"
                fill="white"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.503-2.35 1.236-3.356 2.242-1.005 1.006-1.738 2.118-2.241 3.353-.506 1.26-.776 2.61-.823 4.069-.046 1.46.192 2.944.717 4.358l-1.053 3.844 3.937-1.032c1.289.682 2.73 1.042 4.2 1.088 1.47.046 2.96-.192 4.375-.717 1.24-.503 2.351-1.236 3.356-2.242 1.005-1.005 1.738-2.117 2.242-3.352.505-1.26.776-2.61.822-4.07.047-1.46-.192-2.944-.717-4.358l1.053-3.844-3.937 1.032a9.87 9.87 0 00-4.255-.949z" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse Animation */}
        <motion.div
          className="absolute inset-0 rounded-full bg-[#25D366]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 0, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{ zIndex: -1 }}
        />
      </motion.button>

      {/* Tooltip */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-16 right-0 bg-foreground text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-lg"
        >
          Clique para conversar
          <div className="absolute bottom-0 right-3 transform translate-y-full border-4 border-transparent border-t-foreground"></div>
        </motion.div>
      )}
    </div>
  );
}
