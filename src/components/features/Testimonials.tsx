"use client";

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Amanda & Felipe",
    event: "Casamento",
    date: "Outubro 2026",
    city: "Sorocaba, SP",
    text: "Foi o dia mais feliz das nossas vidas. A equipe da R&S cuidou de tudo com um carinho imenso. A decoração estava impecável e o buffet rendeu elogios de todos os convidados.",
    rating: 5,
  },
  {
    id: 2,
    name: "Juliana Santos",
    event: "Festa de 15 Anos",
    date: "Agosto 2026",
    city: "Votorantim, SP",
    text: "Minha festa de 15 anos foi um sonho! A mesa de doces parecia de filme e o DJ animou a pista até o fim. Tudo perfeito!",
    rating: 5,
  },
  {
    id: 3,
    name: "TechCorp Brasil",
    event: "Evento Corporativo",
    date: "Dezembro 2025",
    city: "Itu, SP",
    text: "Profissionalismo de ponta. Organizamos a confraternização da empresa com eles e a pontualidade e qualidade do serviço nos surpreendeu positivamente.",
    rating: 5,
  }
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="depoimentos" className="py-24 premium-section overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm font-semibold tracking-widest uppercase text-[var(--primary)] mb-3">
              Depoimentos
            </h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Histórias de quem confiou
            </h3>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="icon" onClick={scrollPrev} className="rounded-full w-12 h-12" aria-label="Anterior">
              <ChevronLeft size={20} />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollNext} className="rounded-full w-12 h-12" aria-label="Próximo">
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4 md:-ml-6">
            {testimonials.map((t) => (
              <div key={t.id} className="min-w-0 flex-[0_0_100%] md:flex-[0_0_60%] lg:flex-[0_0_40%] pl-4 md:pl-6">
                <motion.div 
                  whileHover={{ y: -8 }}
                  className="premium-card rounded-3xl p-8 md:p-10 h-full flex flex-col transition-all duration-300"
                >
                  <div className="flex text-[var(--primary)] mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-lg md:text-xl text-[var(--foreground)] font-serif italic mb-8 flex-grow">
                    &quot;{t.text}&quot;
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-14 h-14 rounded-full bg-white/5 border border-[var(--border)] flex items-center justify-center text-xl font-serif font-bold text-[var(--primary)]">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{t.name}</h4>
                      <p className="text-sm text-zinc-500">{t.event} • {t.city}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
