"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, Check } from "lucide-react";
import { useWizardStore } from "@/store/wizardStore";
import { Button } from "@/components/ui/Button";

const TOTAL_STEPS = 8;

export function WizardModal() {
  const { isOpen, closeWizard, step, nextStep, prevStep, data, updateData, reset } = useWizardStore();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    closeWizard();
    setTimeout(reset, 300); // reset after animation
  };

  const handleGenerateWhatsApp = () => {
    const text = `Olá R&S! Gostaria de um orçamento para o meu evento:
*Nome:* ${data.name}
*Tipo:* ${data.eventType}
*Convidados:* ${data.guests}
*Data:* ${data.date || "A definir"}
*Local:* ${data.location || "A definir"}
*Serviços Desejados:* ${data.services.length > 0 ? data.services.join(", ") : "A definir"}

Poderiam me ajudar?`;

    const encoded = encodeURIComponent(text);
    // Replace with real number
    window.open(`https://wa.me/5515999999999?text=${encoded}`, "_blank");
    handleClose();
  };

  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#07030f]/85 backdrop-blur-md p-4 md:p-6"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="w-full max-w-2xl bg-[var(--background)] rounded-3xl overflow-hidden shadow-2xl border border-[var(--border)] flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
              <div className="flex items-center gap-4">
                {step > 1 && (
                  <button onClick={prevStep} className="p-2 -ml-2 text-[var(--muted)] hover:text-foreground transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                )}
                <div>
                  <h3 className="font-serif font-bold text-lg">Monte seu Evento</h3>
                  <p className="text-xs text-[var(--muted)]">Passo {step} de {TOTAL_STEPS}</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 -mr-2 text-[var(--muted)] hover:text-foreground transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/10">
              <motion.div 
                className="h-full bg-[var(--primary)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="h-full flex flex-col"
                >
                  {/* Step 1: Welcome */}
                  {step === 1 && (
                    <div className="text-center m-auto">
                      <h4 className="text-2xl font-serif font-bold mb-4">Vamos transformar o seu sonho em realidade?</h4>
                      <p className="text-[var(--muted)] mb-8">
                        Responda a algumas perguntas rápidas para que possamos entender o que você imagina e preparar uma proposta perfeita.
                      </p>
                      <Button onClick={nextStep} size="lg" className="w-full md:w-auto">
                        Começar Agora
                      </Button>
                    </div>
                  )}

                  {/* Step 2: Name */}
                  {step === 2 && (
                    <div className="m-auto w-full">
                      <h4 className="text-xl font-serif font-bold mb-6 text-center">Como podemos te chamar?</h4>
                      <input 
                        type="text" 
                        value={data.name}
                        onChange={(e) => updateData({ name: e.target.value })}
                        placeholder="Seu nome completo"
                        className="w-full p-4 rounded-xl border border-[var(--border)] bg-white/5 text-lg focus:outline-none focus:border-[var(--primary)] text-center transition-colors mb-8"
                        autoFocus
                      />
                      <div className="flex justify-center">
                        <Button onClick={nextStep} disabled={!data.name.trim()}>Próximo</Button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Event Type */}
                  {step === 3 && (
                    <div className="w-full">
                      <h4 className="text-xl font-serif font-bold mb-6 text-center">Qual o tipo de evento, {data.name.split(' ')[0]}?</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        {["Casamento", "15 Anos", "Corporativo", "Infantil", "Bodas", "Outro"].map(type => (
                          <button 
                            key={type}
                            onClick={() => {
                              updateData({ eventType: type });
                              setTimeout(nextStep, 200);
                            }}
                            className={`p-4 rounded-xl border-2 text-left transition-all ${data.eventType === type ? 'border-[var(--primary)] bg-[var(--primary)]/10' : 'border-[var(--border)] bg-white/5 hover:border-[var(--primary)]/50'}`}
                          >
                            <span className="font-medium">{type}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Guests */}
                  {step === 4 && (
                    <div className="w-full">
                      <h4 className="text-xl font-serif font-bold mb-6 text-center">Quantos convidados espera?</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                        {["Até 50", "50 a 100", "100 a 150", "150 a 200", "200 a 300", "Mais de 300"].map(qty => (
                          <button 
                            key={qty}
                            onClick={() => {
                              updateData({ guests: qty });
                              setTimeout(nextStep, 200);
                            }}
                            className={`p-4 rounded-xl border-2 text-center transition-all ${data.guests === qty ? 'border-[var(--primary)] bg-[var(--primary)]/10' : 'border-[var(--border)] bg-white/5 hover:border-[var(--primary)]/50'}`}
                          >
                            <span className="font-medium text-sm">{qty}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 5: Date */}
                  {step === 5 && (
                    <div className="m-auto w-full">
                      <h4 className="text-xl font-serif font-bold mb-6 text-center">Já tem uma data em mente?</h4>
                      <input 
                        type="month" 
                        value={data.date}
                        onChange={(e) => updateData({ date: e.target.value })}
                        className="w-full p-4 rounded-xl border border-[var(--border)] bg-white/5 text-lg focus:outline-none focus:border-[var(--primary)] text-center transition-colors mb-8"
                      />
                      <p className="text-center text-sm text-zinc-500 mb-6">Se não tiver, não tem problema.</p>
                      <div className="flex justify-center gap-4">
                        <Button variant="outline" onClick={() => { updateData({ date: "" }); nextStep(); }}>Pular</Button>
                        <Button onClick={nextStep} disabled={!data.date}>Próximo</Button>
                      </div>
                    </div>
                  )}

                  {/* Step 6: Location */}
                  {step === 6 && (
                    <div className="w-full">
                      <h4 className="text-xl font-serif font-bold mb-6 text-center">Onde será o evento?</h4>
                      <div className="grid grid-cols-1 gap-4 mb-8">
                        <button 
                          onClick={() => {
                            updateData({ location: "Espaço Parceiro R&S" });
                            setTimeout(nextStep, 200);
                          }}
                          className={`p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between ${data.location === "Espaço Parceiro R&S" ? 'border-[var(--primary)] bg-[var(--primary)]/5' : 'border-zinc-200 dark:border-zinc-800 hover:border-[var(--primary)]/50'}`}
                        >
                          <span className="font-medium">Quero sugestões de Espaços da R&S</span>
                          {data.location === "Espaço Parceiro R&S" && <Check size={18} className="text-[var(--primary)]" />}
                        </button>
                        <button 
                          onClick={() => {
                            updateData({ location: "Espaço Próprio" });
                            setTimeout(nextStep, 200);
                          }}
                          className={`p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between ${data.location === "Espaço Próprio" ? 'border-[var(--primary)] bg-[var(--primary)]/5' : 'border-zinc-200 dark:border-zinc-800 hover:border-[var(--primary)]/50'}`}
                        >
                          <span className="font-medium">Já tenho o local / Sítio / Chácara</span>
                          {data.location === "Espaço Próprio" && <Check size={18} className="text-[var(--primary)]" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 7: Services */}
                  {step === 7 && (
                    <div className="w-full">
                      <h4 className="text-xl font-serif font-bold mb-6 text-center">O que você precisa de nós?</h4>
                      <p className="text-center text-sm text-zinc-500 mb-6">Pode marcar mais de um.</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                        {["Buffet Completo", "Decoração Floral", "Bar & Drinks", "Doces Finos", "Bolo Cenográfico", "Mobiliário", "Assessoria do Dia"].map(svc => {
                          const isSelected = data.services.includes(svc);
                          return (
                            <button 
                              key={svc}
                              onClick={() => {
                                if (isSelected) {
                                  updateData({ services: data.services.filter(s => s !== svc) });
                                } else {
                                  updateData({ services: [...data.services, svc] });
                                }
                              }}
                              className={`p-3 rounded-xl border-2 text-left transition-all flex items-center justify-between ${isSelected ? 'border-[var(--primary)] bg-[var(--primary)]/10' : 'border-[var(--border)] bg-white/5 hover:border-[var(--primary)]/50'}`}
                            >
                              <span className="font-medium text-sm">{svc}</span>
                              <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${isSelected ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]' : 'border-[var(--border)]'}`}>
                                {isSelected && <Check size={14} />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex justify-center">
                        <Button onClick={nextStep}>Concluir Análise</Button>
                      </div>
                    </div>
                  )}

                  {/* Step 8: Result / WhatsApp */}
                  {step === 8 && (
                    <div className="text-center m-auto w-full">
                      <div className="w-20 h-20 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={40} />
                      </div>
                      <h4 className="text-2xl font-serif font-bold mb-4">Tudo pronto, {data.name.split(' ')[0]}!</h4>
                      <p className="text-[var(--muted)] mb-8 max-w-md mx-auto">
                        Montamos um resumo incrível para o seu evento. Agora, vamos enviar essas informações diretamente para nossa equipe comercial no WhatsApp para um atendimento VIP imediato.
                      </p>
                      
                      <div className="bg-white/5 border border-[var(--border)] p-4 rounded-xl text-left mb-8 text-sm text-[var(--muted)]">
                        <p><strong>Tipo:</strong> {data.eventType}</p>
                        <p><strong>Convidados:</strong> {data.guests}</p>
                        <p><strong>Local:</strong> {data.location || "A definir"}</p>
                        <p><strong>Serviços:</strong> {data.services.join(", ") || "A definir"}</p>
                      </div>

                      <Button onClick={handleGenerateWhatsApp} variant="whatsapp" size="lg" className="w-full text-base">
                        Enviar para o WhatsApp
                      </Button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
