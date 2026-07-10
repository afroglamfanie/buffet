"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, UtensilsCrossed, Wine, Candy, Camera, Music, Heart } from "lucide-react";

const menuCategories = [
  { id: "buffet", name: "Buffet Completo", icon: UtensilsCrossed, desc: "Experiência gastronômica completa", count: 12 },
  { id: "bebidas", name: "Bebidas & Bar", icon: Wine, desc: "Drinks, vinhos e coquetéis premium", count: 8 },
  { id: "doces", name: "Doces Finos", icon: Candy, desc: "Mesas espetaculares de doces", count: 24 },
  { id: "decoracao", name: "Decoração", icon: Camera, desc: "Arranjos, iluminação e cenografia", count: 5 },
  { id: "entretenimento", name: "Entretenimento", icon: Music, desc: "DJs, bandas e atrações exclusivas", count: 3 },
];

export function MenuCatalog() {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const filteredCategories = menuCategories.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="cardapio" className="py-24 premium-section-alt relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm font-semibold tracking-widest uppercase text-[var(--primary)] mb-3">
              Catálogo Digital
            </h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Explore Nossos Serviços
            </h3>
            <p className="text-[var(--muted)] max-w-xl">
              Esqueça os PDFs antigos. Navegue por nossas categorias e favorite os serviços que deseja incluir no seu evento.
            </p>
          </div>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)]" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar catálogo..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-full bg-white/5 border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-shadow text-foreground text-sm shadow-sm placeholder:text-[var(--muted)]/70"
            />
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredCategories.map((cat) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={cat.id}
                className="group relative premium-card rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Glow effect behind */}
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-[var(--primary)]/10 rounded-full blur-3xl group-hover:bg-[var(--primary)]/20 transition-colors duration-500" />
                
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-[var(--border)] flex items-center justify-center text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)] transition-colors duration-300">
                    <cat.icon size={24} />
                  </div>
                  <button 
                    onClick={(e) => toggleFavorite(cat.id, e)}
                    className="p-2 text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
                  >
                    <Heart size={22} fill={favorites.includes(cat.id) ? "currentColor" : "none"} className={favorites.includes(cat.id) ? "text-[var(--primary)]" : ""} />
                  </button>
                </div>
                
                <h4 className="text-2xl font-serif font-bold text-foreground mb-2 relative z-10">{cat.name}</h4>
                <p className="text-[var(--muted)] text-sm mb-8 relative z-10">{cat.desc}</p>
                
                <div className="flex items-center justify-between border-t border-[var(--border)] pt-6 relative z-10">
                  <span className="text-sm font-medium text-zinc-500">{cat.count} opções disponíveis</span>
                  <span className="text-[var(--primary)] text-sm font-bold opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Ver Detalhes &rarr;
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredCategories.length === 0 && (
          <div className="text-center py-12 text-[var(--muted)]">
            Nenhuma categoria encontrada para &quot;{search}&quot;.
          </div>
        )}

      </div>
    </section>
  );
}
