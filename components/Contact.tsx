"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Endereço',
      value: 'Rua Capitão Francisco de Paula 374, Sala 5 - Cambuí. Campinas/SP',
    },
    {
      icon: Phone,
      label: 'Telefone',
      value: '(19) 99379-8148',
      href: 'https://wa.me/5519993798148?text=Olá!%20Quero%20saber%20mais%20sobre%20a%20terapia',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'kellytrosa.psi@gmail.com',
      href: 'mailto:kellytrosa.psi@gmail.com',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@kellytrosa',
      href: 'https://instagram.com/kellytrosa',
    },
  ];

  // Endereço para o Google Maps (sem API key necessário)
  const address = 'Rua Capitão Francisco de Paula 374, Sala 5, Cambuí, Campinas, SP';
  const googleMapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <section id="contact" className="relative py-20 bg-secondary text-secondary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p variants={itemVariants} className="text-accent font-serif font-semibold text-lg">
            ATENDIMENTO PRESENCIAL
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-4xl lg:text-5xl font-serif font-bold mt-4 mb-6"
          >
            Onde estamos localizados
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg max-w-2xl mx-auto"
          >
            Visite nosso consultório acolhedor e confortável, pensado em cada detalhe para sua segurança e bem-estar.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Google Maps */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl bg-white"
            suppressHydrationWarning
          >
            <iframe
              src={googleMapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              title="Localização do Consultório - Rua Capitão Francisco de Paula 374, Cambuí, Campinas/SP"
              suppressHydrationWarning
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-accent mb-1">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg hover:text-accent transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-lg">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}

            <motion.div variants={itemVariants} className="pt-6 border-t border-border">
              <h3 className="text-xl font-serif font-bold mb-4">Ambiente do Consultório</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  Ambiente climatizado e tranquilo
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  Recepção acolhedora
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  Estacionamento no local
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  Salas de terapia privadas
                </li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Button
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-white font-semibold"
                onClick={() => window.open('https://wa.me/5519993798148?text=Olá!%20Quero%20saber%20mais%20sobre%20a%20terapia')}
              >
                Agende sua Consulta
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
