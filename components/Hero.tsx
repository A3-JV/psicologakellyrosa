"use client";

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
    <section id="hero" className="relative min-h-screen bg-background overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          <motion.div variants={itemVariants}>
            <p className="text-accent font-serif font-semibold text-lg">Bem-vindo</p>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl lg:text-5xl font-serif font-bold text-foreground leading-tight"
          >
            Cuidar da mente é o primeiro passo para transformar sua vida
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground leading-relaxed max-w-lg"
          >
            Você tem sentido que está difícil seguir no mesmo ritmo? Ansiedade, tristeza ou conflitos que drenam suas energias? Estou aqui para ajudá-lo a encontrar clareza, paz e um caminho mais leve.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-semibold flex items-center gap-2"
              onClick={() => {
                const element = document.getElementById('contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Agende uma Consulta
              <ArrowRight size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent/5"
              onClick={() => {
                const element = document.getElementById('about');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Saiba Mais
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex gap-8 pt-8 border-t border-border"
          >
            <div>
              <p className="text-3xl font-serif font-bold text-foreground">300+</p>
              <p className="text-sm text-muted-foreground">Pacientes Atendidos</p>
            </div>
            <div>
              <p className="text-3xl font-serif font-bold text-foreground">5+</p>
              <p className="text-sm text-muted-foreground">Anos de Experiência</p>
            </div>
            <div>
              <p className="text-3xl font-serif font-bold text-foreground">98%</p>
              <p className="text-sm text-muted-foreground">Satisfação</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative h-96 lg:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="/images/kelly-rosa-hero.jpg"
            alt="Kelly Rosa - Psicóloga"
            className="w-full h-full object-cover object-top md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
}
