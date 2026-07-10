"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageSquare, PhoneCall, CalendarCheck, CheckCircle2, PartyPopper } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Solicitação",
    desc: "Você entra em contato pelo WhatsApp ou utiliza nosso assistente 'Monte seu Evento'."
  },
  {
    icon: PhoneCall,
    title: "Primeiro Atendimento",
    desc: "Nossa equipe analisa todas as informações e entra em contato para entender melhor seus sonhos."
  },
  {
    icon: CalendarCheck,
    title: "Planejamento",
    desc: "Definimos todos os detalhes: cardápio, decoração, horários e necessidades especiais."
  },
  {
    icon: CheckCircle2,
    title: "Confirmação",
    desc: "Após aprovação, organizamos toda a produção do evento com antecedência."
  },
  {
    icon: PartyPopper,
    title: "O Grande Dia",
    desc: "Tudo acontece conforme planejado. Você apenas aproveita o seu evento."
  }
];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Calculate the height of the line based on scroll
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="jornada" className="py-24 premium-section-alt overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10" ref={containerRef}>
        <div className="text-center mb-20">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-[var(--primary)] mb-3">
            O Processo
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
            Jornada do Cliente
          </h3>
          <p className="mt-4 text-[var(--muted)] max-w-2xl mx-auto">
            Entenda como transformamos o seu desejo em realidade, passo a passo, sem estresse.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line background */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />
          
          {/* Vertical line active (scroll revealed) */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 w-0.5 bg-[var(--primary)] -translate-x-1/2 origin-top"
            style={{ height: lineHeight }}
          />

          <div className="flex flex-col gap-12">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`flex items-center w-full ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Content Desktop Left/Right */}
                  <div className={`hidden md:block w-1/2 ${isEven ? "pr-12 text-right" : "pl-12 text-left"}`}>
                    <h4 className="text-2xl font-serif font-bold text-foreground mb-2">{step.title}</h4>
                    <p className="text-[var(--muted)]">{step.desc}</p>
                  </div>

                  {/* Center Node */}
                  <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-[var(--surface)] border-4 border-[var(--border)] shadow-[var(--shadow-glow)] shrink-0 left-0 md:left-auto md:mx-auto">
                    <step.icon size={24} className="text-[var(--primary)]" />
                  </div>

                  {/* Content Mobile & Desktop alternate */}
                  <div className={`w-full md:w-1/2 pl-6 md:pl-0 ${isEven ? "md:hidden" : "md:pl-12 text-left"}`}>
                    <h4 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-2">{step.title}</h4>
                    <p className="text-[var(--muted)] text-sm md:text-base">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
