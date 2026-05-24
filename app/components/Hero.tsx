"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronDown, Zap } from "lucide-react";

const WHATSAPP_NUMBER = "5491100000000"; // ← Reemplazar con número real
const WHATSAPP_MSG = encodeURIComponent("Hola! Quiero info sobre las membresías de IRON PEAK.");

export default function Hero() {
  const scrollToPrograms = () => {
    document.querySelector("#programas")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0 z-0">
        {/* ↓ Reemplazar con foto real del gimnasio */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=85')`,
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/70 via-transparent to-[#080808]/40" />
      </div>

      {/* Red glow orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(239,68,68,0.12) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/5 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)" }}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Diagonal accent line */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-px h-full opacity-10"
          style={{ background: "linear-gradient(to bottom, transparent, #EF4444, transparent)", marginRight: "30%" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171] text-sm font-semibold mb-8 backdrop-blur-sm"
          >
            <Zap className="w-3.5 h-3.5 fill-[#EF4444] text-[#EF4444]" />
            Membresías Abiertas · IRON PEAK
            <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-6"
          >
            <span className="text-white block">ROMPÉ</span>
            <span className="red-gradient block">TUS LÍMITES.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg sm:text-xl md:text-2xl text-[#9CA3AF] max-w-2xl mb-12 leading-relaxed"
          >
            El gimnasio premium que tu transformación necesita.{" "}
            <span className="text-white font-semibold">Coaches de elite</span>,{" "}
            equipamiento de clase mundial y resultados que se ven.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
          >
            <motion.button
              onClick={scrollToPrograms}
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#EF4444] to-[#F97316] text-white font-bold text-lg shadow-2xl shadow-[#EF4444]/35 hover:shadow-[#EF4444]/55 transition-shadow duration-300 cursor-pointer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Comenzá Hoy
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl border border-white/15 bg-white/5 text-white font-bold text-lg backdrop-blur-sm hover:bg-white/10 hover:border-white/25 transition-all duration-300"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:scale-110 transition-transform" />
              WhatsApp
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-20 flex flex-wrap gap-10 sm:gap-16"
          >
            {[
              { value: "+1.200", label: "Miembros activos" },
              { value: "+20", label: "Coaches certificados" },
              { value: "5", label: "Años de excelencia" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <div className="text-4xl sm:text-5xl font-black text-white leading-none">
                  {stat.value}
                </div>
                <div className="text-sm text-[#6B7280] mt-1.5 font-medium tracking-wide">
                  {stat.label}
                </div>
                <div className="mt-2 w-8 h-0.5 bg-gradient-to-r from-[#EF4444] to-[#F97316] rounded-full" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#6B7280] hover:text-[#EF4444] transition-colors cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span className="text-xs font-semibold tracking-widest uppercase">Descubrí</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
