"use client";

import { motion } from "framer-motion";
import { Trophy, Dumbbell, Apple, Clock, Star, Users } from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "Coaches de Elite",
    description:
      "Entrenadores certificados internacionalmente con experiencia en competición. Formación continua, metodología probada y resultados reales.",
    color: "#EF4444",
    bg: "rgba(239, 68, 68, 0.07)",
    border: "rgba(239, 68, 68, 0.18)",
  },
  {
    icon: Dumbbell,
    title: "Equipamiento Premium",
    description:
      "Máquinas de última generación, pesos olímpicos, cables, plataformas de levantamiento y zona de cardio equipada al máximo nivel.",
    color: "#F97316",
    bg: "rgba(249, 115, 22, 0.07)",
    border: "rgba(249, 115, 22, 0.18)",
  },
  {
    icon: Apple,
    title: "Nutrición Personalizada",
    description:
      "Plan nutricional diseñado por nuestros especialistas en base a tus objetivos. Seguimiento semanal, ajustes continuos, resultados acelerados.",
    color: "#EF4444",
    bg: "rgba(239, 68, 68, 0.07)",
    border: "rgba(239, 68, 68, 0.18)",
  },
  {
    icon: Clock,
    title: "Acceso Flexible 24/7",
    description:
      "Entrená cuando quieras. Acceso biométrico las 24 horas, los 7 días de la semana. Sin horarios que te limiten, sin excusas.",
    color: "#F97316",
    bg: "rgba(249, 115, 22, 0.07)",
    border: "rgba(249, 115, 22, 0.18)",
  },
  {
    icon: Star,
    title: "Vestuarios VIP",
    description:
      "Instalaciones premium con duchas de alta presión, casilleros individuales, toallas y amenities de primera. Porque el detalle importa.",
    color: "#EF4444",
    bg: "rgba(239, 68, 68, 0.07)",
    border: "rgba(239, 68, 68, 0.18)",
  },
  {
    icon: Users,
    title: "Comunidad Iron",
    description:
      "Formá parte de una comunidad de personas con mentalidad ganadora. Eventos, challenges y actividades que te mantienen motivado.",
    color: "#F97316",
    bg: "rgba(249, 115, 22, 0.07)",
    border: "rgba(249, 115, 22, 0.18)",
  },
];

export default function WhyUs() {
  return (
    <section id="beneficios" className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(ellipse at 15% 50%, rgba(239,68,68,0.05) 0%, transparent 55%),
                              radial-gradient(ellipse at 85% 50%, rgba(249,115,22,0.05) 0%, transparent 55%)`
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#EF4444]/30 bg-[#EF4444]/8 text-[#EF4444] text-sm font-bold mb-5 tracking-widest uppercase">
            <Trophy className="w-3.5 h-3.5" />
            Por Qué IRON PEAK
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            No somos un gimnasio más.{" "}
            <span className="red-gradient">Somos tu peak.</span>
          </h2>
          <p className="text-[#6B7280] text-lg max-w-2xl mx-auto">
            Todo lo que necesitás para alcanzar tu mejor versión, en un solo lugar. Sin compromisos a medias.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group relative p-7 rounded-2xl border transition-all duration-500 cursor-default overflow-hidden"
                style={{
                  background: feature.bg,
                  borderColor: feature.border,
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: `inset 0 0 50px ${feature.color}08` }}
                />

                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top right, ${feature.color}15, transparent 70%)`
                  }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}25` }}
                >
                  <Icon
                    className="w-7 h-7"
                    style={{ color: feature.color }}
                  />
                </div>

                <h3 className="text-white font-black text-xl mb-3 leading-tight tracking-tight">{feature.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{feature.description}</p>

                {/* Accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.color}70, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
