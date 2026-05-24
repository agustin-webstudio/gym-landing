"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Dumbbell, Zap } from "lucide-react";

const WHATSAPP_NUMBER = "5491100000000"; // ← Reemplazar con número real
const WHATSAPP_MSG = encodeURIComponent(
  "Hola! Quiero comenzar en IRON PEAK. ¿Cuáles son los planes disponibles?"
);

export default function CTA() {
  return (
    <section className="py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />

        {/* Animated gradient bg */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(ellipse at 25% 50%, rgba(239,68,68,0.07) 0%, transparent 55%), radial-gradient(ellipse at 75% 50%, rgba(249,115,22,0.04) 0%, transparent 55%)",
              "radial-gradient(ellipse at 75% 50%, rgba(239,68,68,0.07) 0%, transparent 55%), radial-gradient(ellipse at 25% 50%, rgba(249,115,22,0.04) 0%, transparent 55%)",
              "radial-gradient(ellipse at 25% 50%, rgba(239,68,68,0.07) 0%, transparent 55%), radial-gradient(ellipse at 75% 50%, rgba(249,115,22,0.04) 0%, transparent 55%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(239,68,68,1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(239,68,68,1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Diagonal lines */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 30px,
              rgba(239,68,68,1) 30px,
              rgba(239,68,68,1) 31px
            )`,
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: "spring", bounce: 0.45 }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-[#EF4444] to-[#F97316] shadow-2xl shadow-[#EF4444]/40 mb-10 animate-float animate-pulse-red"
        >
          <Dumbbell className="w-12 h-12 text-white" strokeWidth={2} />
        </motion.div>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#EF4444]/30 bg-[#EF4444]/8 text-[#EF4444] text-sm font-bold mb-6 tracking-widest uppercase"
        >
          <Zap className="w-3.5 h-3.5" />
          El momento es ahora
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 tracking-tight leading-none"
        >
          ¿Listo para tu{" "}
          <span className="red-gradient">mejor versión?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="text-[#6B7280] text-xl max-w-2xl mx-auto mb-14 leading-relaxed"
        >
          Escribinos por WhatsApp y te asesoramos sobre el programa ideal para vos.
          Primera clase de prueba{" "}
          <span className="text-white font-semibold">completamente gratis.</span>
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-[#EF4444] to-[#F97316] text-white font-black text-lg shadow-2xl shadow-[#EF4444]/30 hover:shadow-[#EF4444]/50 transition-shadow duration-300"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
            Comenzá Hoy — Es Gratis
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola! Quiero conocer los planes y precios de membresía de IRON PEAK.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-5 rounded-2xl border border-white/10 bg-white/4 text-white font-bold text-lg hover:bg-white/8 hover:border-white/20 transition-all duration-300"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Ver planes y precios
          </motion.a>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 text-[#4B5563] text-sm"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
            Respuesta inmediata
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
            Sin contrato obligatorio
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
            Primera clase gratis
          </span>
        </motion.div>
      </div>
    </section>
  );
}
