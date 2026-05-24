"use client";

import { motion } from "framer-motion";
import { MessageCircle, Clock, Users, ArrowRight, Flame } from "lucide-react";
import Image from "next/image";

const WHATSAPP_NUMBER = "5491100000000"; // ← Reemplazar con número real

const programs = [
  {
    id: 1,
    name: "Musculación",
    category: "Fuerza & Hipertrofia",
    badge: "Más Popular",
    badgeColor: "bg-gradient-to-r from-[#EF4444] to-[#F97316] text-white",
    sessions: "5x semana",
    level: "Todos los niveles",
    image: "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=600&q=85",
    description: "Programa de fuerza y volumen muscular con rutinas progresivas, seguimiento personalizado y técnica corregida por coaches.",
    msg: "Hola! Quiero info sobre el programa de Musculación de IRON PEAK.",
    accent: "#EF4444",
  },
  {
    id: 2,
    name: "Entrenamiento Funcional",
    category: "Movilidad & Rendimiento",
    badge: "Recomendado",
    badgeColor: "bg-[#F97316] text-white",
    sessions: "4x semana",
    level: "Intermedio",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=85",
    description: "Movimientos funcionales de alto impacto para mejorar rendimiento, movilidad y resistencia. Cuerpo completo, resultados totales.",
    msg: "Hola! Quiero info sobre el programa de Entrenamiento Funcional de IRON PEAK.",
    accent: "#F97316",
  },
  {
    id: 3,
    name: "Cross Training",
    category: "Alta Intensidad",
    badge: "Intenso",
    badgeColor: "bg-[#DC2626] text-white",
    sessions: "3-5x semana",
    level: "Avanzado",
    image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&q=85",
    description: "Entrenamiento HIIT de alta intensidad que combina cardio explosivo, fuerza y resistencia. Para quienes quieren el máximo.",
    msg: "Hola! Quiero info sobre el programa de Cross Training de IRON PEAK.",
    accent: "#EF4444",
  },
  {
    id: 4,
    name: "Personal Training",
    category: "Atención 1 a 1",
    badge: "Premium",
    badgeColor: "bg-gradient-to-r from-[#EF4444] to-[#F97316] text-white",
    sessions: "A tu ritmo",
    level: "Personalizado",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=85",
    description: "Tu coach personal diseña cada sesión según tus objetivos. Máxima atención, máximos resultados. El nivel más alto de entrenamiento.",
    msg: "Hola! Quiero info sobre el Personal Training de IRON PEAK.",
    accent: "#F97316",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Products() {
  return (
    <section id="programas" className="py-28 bg-[#080808] relative overflow-hidden">
      {/* Background detail */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-[0.03]"
          style={{ background: "radial-gradient(circle, #EF4444 0%, transparent 65%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#EF4444]/30 bg-[#EF4444]/8 text-[#EF4444] text-sm font-bold mb-5 tracking-widest uppercase">
            <Flame className="w-3.5 h-3.5" />
            Nuestros Programas
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Entrenamiento para{" "}
            <span className="red-gradient">cada objetivo</span>
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Desde principiantes hasta atletas avanzados. Cada programa diseñado por expertos para llevarte al siguiente nivel.
          </p>
        </motion.div>

        {/* Programs grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={item}
              className="group relative card-glass rounded-2xl overflow-hidden hover:border-[#EF4444]/25 transition-all duration-500"
              whileHover={{ y: -6 }}
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden bg-[#111111]">
                <Image
                  src={program.image}
                  alt={program.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/30 to-transparent" />

                {/* Badge */}
                <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold ${program.badgeColor} shadow-lg`}>
                  {program.badge}
                </div>

                {/* Category */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-black/60 text-[#9CA3AF] backdrop-blur-sm border border-white/10">
                  {program.category}
                </div>

                {/* Program name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-white font-black text-2xl tracking-tight leading-none">
                    {program.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta info */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                    <Clock className="w-3.5 h-3.5 text-[#EF4444]" />
                    {program.sessions}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                    <Users className="w-3.5 h-3.5 text-[#EF4444]" />
                    {program.level}
                  </div>
                </div>

                <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{program.description}</p>

                {/* CTA */}
                <motion.a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(program.msg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/25 text-[#EF4444] text-sm font-bold hover:bg-gradient-to-r hover:from-[#EF4444] hover:to-[#F97316] hover:text-white hover:border-transparent transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Consultar Programa
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola! Quiero conocer todos los programas y membresías disponibles en IRON PEAK.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-[#EF4444]/30 text-[#EF4444] font-bold hover:bg-[#EF4444]/8 transition-all duration-300 text-sm tracking-wide"
          >
            Ver todos los programas
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
