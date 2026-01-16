"use client";

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Heart, Monitor } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: 'Terapia Cognitivo-Comportamental',
      description: 'Abordagem focada em identificar e transformar padrões de pensamento e comportamento que causam sofrimento.',
    },
    {
      icon: Heart,
      title: 'Terapia de Casal',
      description: 'Espaço seguro para casais explorarem relacionamentos, comunicação e resolverem conflitos juntos.',
    },
    {
      icon: Monitor,
      title: 'Atendimento Online',
      description: 'Sessões virtuais com a mesma qualidade e acolhimento, oferecendo flexibilidade e comodidade.',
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
    <section id="services" className="relative py-20 bg-background overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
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
            SERVIÇOS
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4 mb-6"
          >
            Terapias e abordagens que promovem transformação emocional
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Cada pessoa é única, e por isso ofereço diferentes abordagens terapêuticas adaptadas às suas necessidades específicas.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full border-border hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <CardTitle className="text-foreground font-serif">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
