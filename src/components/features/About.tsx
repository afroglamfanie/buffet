"use client";

import React from "react";
import { Users, ChefHat, Sparkles, HeartHandshake, Clock, ShieldCheck } from "lucide-react";

const differentials = [
  { icon: ChefHat, title: "Gastronomia Premium", desc: "Ingredientes selecionados e cardápios assinados por chefs experientes." },
  { icon: Sparkles, title: "Decoração Exclusiva", desc: "Projetos personalizados que refletem a sua identidade e os seus sonhos." },
  { icon: Users, title: "Equipe Especializada", desc: "Profissionais treinados para oferecer um atendimento impecável." },
  { icon: HeartHandshake, title: "Atendimento Humanizado", desc: "Acompanhamento dedicado do planejamento até a execução." },
  { icon: Clock, title: "Pontualidade", desc: "Rigoroso controle de horários para que tudo saia perfeitamente como planejado." },
  { icon: ShieldCheck, title: "Qualidade Comprovada", desc: "Centenas de eventos realizados com 100% de satisfação dos clientes." },
];

export function About() {
  return (
    <section id="sobre" className="py-24 premium-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-center mb-24">
          <div className="w-full md:w-1/2">
            <h2 className="text-sm font-semibold tracking-widest uppercase text-[var(--primary)] mb-3">
              Sobre Nós
            </h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              A arte de realizar <br/> <span className="italic text-[var(--primary)]">sonhos perfeitos</span>
            </h3>
            <p className="text-lg text-[var(--muted)] mb-6 leading-relaxed">
              O R&S Buffet e Decorações nasceu da paixão por celebrar a vida. Mais do que organizar festas, nós criamos experiências multissensoriais que ficam marcadas para sempre na memória dos seus convidados.
            </p>
            <p className="text-lg text-[var(--muted)] leading-relaxed">
              Cada detalhe é meticulosamente planejado. Da escolha do cardápio à harmonização das flores, nossa equipe trabalha incansavelmente para entregar um padrão de excelência incomparável.
            </p>
          </div>
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            <div className="h-64 rounded-2xl bg-[var(--surface-muted)] border border-[var(--border)] overflow-hidden transform translate-y-8">
              <img
                src="/midia/brand_logo_square.webp"
                alt="Logo R&S"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-64 rounded-2xl bg-[var(--surface-muted)] border border-[var(--border)] overflow-hidden">
              <img
                src="/midia/equipe.jpg"
                alt="Equipe R&S"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Diferenciais */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-[var(--primary)] mb-3">
            Diferenciais
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Por que escolher a R&S?
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((diff, idx) => (
            <div 
              key={idx} 
              className="p-8 rounded-2xl premium-card hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-white/5 border border-[var(--border)] flex items-center justify-center mb-6 group-hover:bg-[var(--primary)] transition-colors duration-300">
                <diff.icon size={28} className="text-[var(--primary)] group-hover:text-[var(--primary-foreground)] transition-colors duration-300" />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3 font-serif">{diff.title}</h4>
              <p className="text-[var(--muted)] text-sm leading-relaxed">
                {diff.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
