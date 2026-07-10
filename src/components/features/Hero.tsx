"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

import { useWizardStore } from "@/store/wizardStore";

// Placeholder for the Canvas Background
const CanvasBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // This is a placeholder for the future Meta AI canvas animation
    // Currently rendering a simple gradient/stars effect as fallback
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const particles: { x: number; y: number; r: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    // Initialize some elegant placeholder particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random(),
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y -= 0.2;
        if (p.y < 0) p.y = canvas.height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(214, 181, 103, ${p.alpha * 0.55})`;
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
      style={{ background: "radial-gradient(circle at 50% 35%, #3a175a 0%, #160824 46%, #07030f 100%)" }}
    />
  );
};

export function Hero() {
  const openWizard = useWizardStore(state => state.openWizard);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  const whatsappUrl = "https://wa.me/5511980201728";

  return (
    <section className="relative w-full h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-[var(--background)] text-white mt-[-80px]">
      {/* Canvas Background Component */}
      <CanvasBackground />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#07030f]/45 z-10" />

      {/* Content */}
      <motion.div
        className="relative z-20 container mx-auto px-4 flex flex-col items-center text-center max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block font-serif text-5xl md:text-7xl font-bold text-[var(--primary)] drop-shadow-lg">
            R&S
          </span>
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight mb-6 tracking-tight drop-shadow-xl text-[var(--foreground)]"
        >
          Transformando celebrações em <br className="hidden md:block" />
          <span className="text-[var(--primary)] italic">momentos inesquecíveis.</span>
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-[var(--muted)] mb-10 max-w-2xl font-light"
        >
          Excelência em buffet, decoração sofisticada e organização completa para casamentos, 15 anos e eventos corporativos.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-16 w-full sm:w-auto">
          <Button onClick={openWizard} size="lg" className="w-full sm:w-auto text-base">
            Solicitar Orçamento
          </Button>
          <Button variant="whatsapp" size="lg" className="w-full sm:w-auto text-base" onClick={() => window.open(whatsappUrl, "_blank") }>
            <MessageCircle className="mr-2" size={20} />
            Falar no WhatsApp
          </Button>
        </motion.div>

        {/* Video block removed as requested */}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={24} className="text-[var(--primary)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
