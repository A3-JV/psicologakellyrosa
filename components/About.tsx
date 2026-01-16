"use client";

import { motion } from 'framer-motion';

export default function About() {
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
    <section id="about" className="relative py-20 bg-secondary text-secondary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative h-96 lg:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="/images/kelly-rosa-about.jpg"
            alt="Kelly Rosa no consultório"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <motion.div variants={itemVariants}>
            <p className="text-accent font-serif font-semibold text-lg">SOBRE MIM</p>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl lg:text-5xl font-serif font-bold leading-tight"
          >
            Conheça mais sobre a psicóloga Kelly Rosa
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg leading-relaxed"
          >
            Com mais de 5 anos de experiência em psicoterapia, sou reconhecida por minha abordagem empática e acolhedora. Minha missão é ajudar pessoas a compreenderem suas emoções e desenvolverem uma relação mais saudável consigo mesmas e com o mundo ao redor.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg leading-relaxed"
          >
            Utilizo diferentes técnicas dentro das abordagens terapêuticas baseada em evidência, adaptando o tratamento às necessidades específicas de cada paciente. Acredito que a terapia é um espaço seguro para explorar sentimentos, resolver conflitos e promover transformação pessoal.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-6 pt-6"
          >
            <div className="border-l-4 border-accent pl-4">
              <p className="text-3xl font-serif font-bold">300+</p>
              <p className="text-sm mt-2">Pacientes Atendidos</p>
            </div>
            <div className="border-l-4 border-accent pl-4">
              <p className="text-3xl font-serif font-bold">5+</p>
              <p className="text-sm mt-2">Anos de Experiência</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
