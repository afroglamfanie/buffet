"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";

const getQuickLinkHref = (item: string) => {
  if (item === "Sobre") return "#sobre";
  if (item === "Eventos") return "#jornada";
  if (item.startsWith("Card")) return "#cardapio";
  if (item === "Galeria") return "#galeria";
  if (item === "Depoimentos") return "#depoimentos";
  if (item === "FAQ") return "#faq";
  return "#";
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  const whatsappUrl = "https://wa.me/5511980201728";

  return (
    <footer className="bg-[#07030f] text-[var(--muted)] pt-16 pb-8 border-t border-[var(--border)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          
          {/* Brand & Description */}
          <div className="flex flex-col gap-4">
            <Link href="#" className="flex items-center gap-2 group w-fit">
              <span className="font-serif text-3xl font-bold text-[var(--primary)] group-hover:text-[var(--soft-gold)] transition-colors">R&S</span>
              <span className="font-sans text-sm font-light tracking-widest uppercase text-white">
                
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--muted)] mt-2">
              Transformando celebrações em momentos inesquecíveis. Buffet, decoração e organização completa com excelência e sofisticação.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <Link href="#" className="p-2 bg-white/5 border border-[var(--border)] rounded-full hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-all hover:-translate-y-1" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </Link>
              <Link href="#" className="p-2 bg-white/5 border border-[var(--border)] rounded-full hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-all hover:-translate-y-1" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Links Rápidos</h4>
            <nav className="flex flex-col gap-3">
              {['Início', 'Sobre', 'Eventos', 'Cardápio', 'Galeria', 'Depoimentos', 'FAQ'].map((item) => (
                <Link key={item} href={getQuickLinkHref(item)} className="text-sm hover:text-[var(--primary)] transition-colors w-fit">
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Contato</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[var(--primary)] shrink-0 mt-0.5" />
                <span>Rua Exemplo, 123 - Centro<br />Sorocaba, SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-[var(--primary)] shrink-0" />
                <span>Segunda a Sexta: 09h às 18h<br />Sábado: 09h às 14h</span>
              </li>
              <li className="flex items-center gap-3 mt-2">
                <Button variant="whatsapp" className="w-full text-xs" onClick={() => window.open(whatsappUrl, "_blank") }>
                  <Phone size={14} className="mr-2" />
                  +55 11 98020-1728
                </Button>
              </li>
            </ul>
          </div>
          
          {/* Map Placeholder */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Localização</h4>
            <div className="w-full h-32 bg-[var(--surface)] rounded-xl border border-[var(--border)] overflow-hidden flex items-center justify-center relative group">
              {/* Replace with actual iframe in production */}
              <div className="absolute inset-0 bg-[var(--surface-muted)]/70 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="outline" size="sm" className="bg-[var(--surface)]/80 text-white hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-[var(--primary-foreground)]">
                  Ver no Mapa
                </Button>
              </div>
              <MapPin size={24} className="text-[var(--primary)]/60" />
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[var(--border)] gap-4">
          <p className="text-xs text-[var(--muted)]/70">
            &copy; {currentYear} R&S Buffet e Decorações. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1 text-xs text-[var(--muted)]/70">
            <span>Desenvolvido por</span>
            <span className="font-semibold text-[var(--primary)]">Atlas ZMZ Digital</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
