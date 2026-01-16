"use client";

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Lucimar Vargas',
      role: 'Paciente',
      rating: 5,
      text: 'A Kelly transformou minha vida. Com sua ajuda, consegui lidar com minha ansiedade e encontrar paz interior. Recomendo muito!',
      initials: 'LV',
    },
    {
      name: 'Camila Freitas',
      role: 'Paciente',
      rating: 5,
      text: 'Profissional excelente, muito acolhedora e atenta. Sinto que posso ser eu mesma no consultório dela. Muito grata!',
      initials: 'CF',
    },
    {
      name: 'Paulo Henrique',
      role: 'Paciente',
      rating: 5,
      text: 'A terapia com Kelly me ajudou a entender meus padrões de comportamento. Estou muito melhor agora!',
      initials: 'PH',
    },
  ];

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

  return (
    <section id="testimonials" className="relative py-20 bg-secondary text-secondary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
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
            DEPOIMENTOS
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-4xl lg:text-5xl font-serif font-bold mt-4 mb-6"
          >
            Resultados reais que falam por si
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg max-w-2xl mx-auto"
          >
            Veja o que meus pacientes dizem sobre suas experiências de transformação e acolhimento.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full border-border bg-white shadow-lg">
                <CardContent className="pt-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-serif font-bold">
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="font-serif font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-foreground leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
