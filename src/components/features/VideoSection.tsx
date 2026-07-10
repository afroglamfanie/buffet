"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function VideoSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-32 relative overflow-hidden bg-[var(--deep-purple)] flex items-center justify-center min-h-[70vh]">
      {/* Video preview background (autoplay muted loop) + dark overlay */}
      <video
        className="absolute inset-0 z-0 w-full h-full object-cover"
        src="/midia/RSbuffet.mp4"
        poster="/midia/RSbuffet.jpg"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 z-0 bg-black/45" />
      
      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Sinta a emoção de um evento <span className="text-[var(--primary)] italic">R&S</span>
          </h2>
          <p className="text-lg text-[var(--muted)] mb-12">
            Aperte o play e descubra como transformamos cada detalhe em um espetáculo inesquecível.
          </p>

          <button 
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center justify-center mx-auto"
            aria-label="Assistir vídeo institucional"
          >
            {/* Pulsing ring */}
            <div className="absolute inset-0 rounded-full bg-[var(--primary)] animate-ping opacity-30 group-hover:opacity-50 transition-opacity" />
            
            {/* Button */}
            <div className="relative z-10 w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-[var(--shadow-glow)]">
                <Play fill="currentColor" size={28} className="text-[var(--primary)] ml-2" />
              </div>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#07030f]/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-6 right-6 text-white hover:bg-white/20 rounded-full z-50"
              onClick={() => setIsOpen(false)}
            >
              <X size={24} />
            </Button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ delay: 0.1 }}
              className="w-full max-w-md md:max-w-lg bg-[#07030f] rounded-2xl overflow-hidden shadow-2xl relative border border-[var(--border)]"
              style={{ aspectRatio: '9/16' }}
            >
              <video
                controls
                autoPlay
                className="w-full h-full object-cover bg-black"
                src="/midia/RSbuffet.mp4"
              >
                Seu navegador não suporta o elemento de vídeo.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
