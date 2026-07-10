"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search } from "lucide-react";

const faqData = [
  { q: "Como funciona o orçamento?", a: "Você pode montar o seu evento através do nosso assistente online ou nos chamar diretamente no WhatsApp. Nossa equipe analisará as informações e enviará uma proposta personalizada sem compromisso." },
  { q: "Vocês atendem toda a região?", a: "Sim, atendemos Sorocaba e toda a região metropolitana. Para eventos mais distantes, consulte nossa disponibilidade e taxas de deslocamento." },
  { q: "Posso personalizar o cardápio?", a: "Com certeza! Nossos cardápios são bases flexíveis. Você pode adicionar, remover ou substituir itens para que o evento fique com a sua identidade." },
  { q: "Existe quantidade mínima de convidados?", a: "Geralmente trabalhamos com um mínimo de 50 convidados para garantir a excelência da estrutura completa do buffet, mas podemos avaliar formatos menores (mini weddings)." },
  { q: "Vocês fazem decoração?", a: "Sim, somos especialistas tanto em Gastronomia quanto em Decoração. Oferecemos pacotes completos para que você não precise se preocupar com múltiplos fornecedores." },
  { q: "É possível visitar o espaço?", a: "Caso o evento seja em nosso espaço parceiro, agendamos uma visita técnica guiada. Se você já tem um espaço, nós fazemos a visita técnica no seu local." },
  { q: "Como funciona o pagamento?", a: "Oferecemos condições facilitadas. Trabalhamos com entrada e parcelamento até a semana do evento via PIX ou cartão de crédito." },
  { q: "Com quanto tempo devo reservar?", a: "Recomendamos fechar com pelo menos 6 a 12 meses de antecedência, pois nossa agenda costuma lotar rápido, especialmente em meses de alta temporada." }
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState("");

  const filteredFaq = faqData.filter(item => 
    item.q.toLowerCase().includes(search.toLowerCase()) || 
    item.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 premium-section-alt">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-[var(--primary)] mb-3">
            Tire suas dúvidas
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-8">
            Perguntas Frequentes
          </h3>
          
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)]" size={20} />
            <input 
              type="text" 
              placeholder="Pesquisar dúvida..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-14 pl-12 pr-4 rounded-full bg-white/5 border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-shadow text-foreground shadow-sm placeholder:text-[var(--muted)]/70"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {filteredFaq.length === 0 ? (
            <p className="text-center text-zinc-500">Nenhuma dúvida encontrada. Fale conosco no WhatsApp!</p>
          ) : (
            filteredFaq.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                  key={idx} 
                  className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${isOpen ? 'premium-card border-[var(--primary)]' : 'bg-white/5 border-[var(--border)] hover:border-[var(--primary)]/60'}`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className={`font-serif text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-[var(--primary)]' : 'text-foreground'}`}>
                      {item.q}
                    </span>
                    <div className={`shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'bg-white/5 text-[var(--muted)] border border-[var(--border)]'}`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-[var(--muted)]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
