"use client";

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      question: 'Como funciona a primeira sessão de terapia?',
      answer: 'A primeira sessão é um espaço de escuta e acolhimento. Conversamos sobre o que você está vivendo, seus objetivos e expectativas com a terapia. Explico como a TCC funciona e, juntos, definimos os primeiros passos do seu processo terapêutico — sempre respeitando seu tempo.',
    },
    {
      question: 'Com que frequência as sessões acontecem?',
      answer: 'A frequência das sessões é personalizada de acordo com suas necessidades. Geralmente, recomendo uma sessão semanal para iniciar, mas isso pode variar. Algumas pessoas precisam de sessões quinzenais ou mensais após um período inicial. Discutiremos juntos qual é o melhor ritmo para você.',
    },
    {
      question: 'Quanto tempo leva para ver resultados?',
      answer: 'Cada pessoa é única, e o tempo para ver resultados varia. Algumas pessoas relatam melhoras significativas em poucas semanas, enquanto outras precisam de mais tempo. O importante é manter consistência e estar aberto ao processo. Geralmente, após 6 a 8 sessões, você já perceberá mudanças positivas.',
    },
    {
      question: 'Vocês oferecem atendimento online?',
      answer: 'Sim! Oferecemos atendimento online com a mesma qualidade e acolhimento das sessões presenciais. As sessões virtuais são ideais para quem tem dificuldade de deslocamento ou prefere a comodidade de estar em casa.',
    },
    {
      question: 'Qual é a duração de cada sessão?',
      answer: 'Cada sessão tem duração de 50 minutos. Esse tempo é dedicado exclusivamente a você e ao seu processo terapêutico. Após a sessão, deixo um espaço de 10 minutos para anotações e preparação para o próximo paciente.',
    },
    {
      question: 'Como funciona a confidencialidade?',
      answer: 'A confidencialidade é um pilar fundamental da terapia. Tudo que você compartilha comigo é protegido por sigilo profissional. As únicas exceções são situações que envolvem risco de vida ou abuso infantil, conforme exigido por lei.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section className="relative py-20 bg-background overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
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
            DÚVIDAS FREQUENTES
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4 mb-6"
          >
            Perguntas e Respostas
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Aqui estão as respostas para as perguntas mais comuns sobre meus serviços.
          </motion.p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border mb-4">
                <AccordionTrigger className="text-left hover:text-accent transition-colors font-serif font-semibold text-foreground py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
