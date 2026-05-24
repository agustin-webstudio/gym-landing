"use client";

import { motion } from "framer-motion";
import { Star, Quote, Users } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sebastián Romero",
    location: "Buenos Aires",
    role: "Miembro hace 2 años",
    avatar: "SR",
    rating: 5,
    text: "Venía de varios gimnasios mediocres. Desde que entré a IRON PEAK, todo cambió. Los coaches te corrigen la técnica, el ambiente es serio y los resultados son reales. Bajé 15kg y construí el físico que siempre quise.",
    color: "#EF4444",
  },
  {
    id: 2,
    name: "Valentina Cruz",
    location: "Palermo, CABA",
    role: "Personal Training",
    avatar: "VC",
    rating: 5,
    text: "Nunca pensé que el entrenamiento personal marcaría tanta diferencia. Mi coach diseñó un plan según mis objetivos y horarios. En 6 meses logré más que en 3 años entrenando sola. La atención es de otro nivel.",
    color: "#F97316",
  },
  {
    id: 3,
    name: "Matías Herrera",
    location: "San Isidro",
    role: "Cross Training",
    avatar: "MH",
    rating: 5,
    text: "El programa de Cross Training es brutal en el buen sentido. Te empuja al límite con metodología. Los coaches saben exactamente cuándo exigirte y cuándo bajarle. Nunca me lesioné y los resultados son increíbles.",
    color: "#EF4444",
  },
  {
    id: 4,
    name: "Luciana Pérez",
    location: "Belgrano, CABA",
    role: "Funcional & Nutrición",
    avatar: "LP",
    rating: 5,
    text: "La combinación del programa funcional con el plan nutricional de IRON PEAK es lo mejor que hice por mi salud. Todo está integrado y el equipo te apoya constantemente. El gimnasio más completo que conocí.",
    color: "#F97316",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(239,68,68,0.03) 0%, transparent 70%)" }}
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
            <Users className="w-3.5 h-3.5" />
            Testimonios Reales
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Resultados que{" "}
            <span className="red-gradient">no mienten.</span>
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Más de 1.200 miembros ya transformaron su físico y su mentalidad en IRON PEAK.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="group relative card-glass rounded-2xl p-7 hover:border-[#EF4444]/25 transition-all duration-500 overflow-hidden"
            >
              {/* Quote icon */}
              <div
                className="absolute top-6 right-6 w-10 h-10 rounded-xl flex items-center justify-center opacity-20 group-hover:opacity-50 transition-opacity"
                style={{ background: `${t.color}18` }}
              >
                <Quote className="w-5 h-5" style={{ color: t.color }} />
              </div>

              {/* Corner glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at top right, ${t.color}08, transparent 70%)` }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#EF4444] fill-[#EF4444]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#9CA3AF] leading-relaxed mb-6 text-sm sm:text-base italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-black text-sm tracking-tight">{t.name}</div>
                  <div className="text-[#6B7280] text-xs mt-0.5">{t.role} · {t.location}</div>
                </div>
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${t.color}70, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-10 sm:gap-20 py-10 border-t border-[#1A1A1A]"
        >
          {[
            { value: "1.200+", label: "Miembros activos" },
            { value: "4.9★", label: "Calificación promedio" },
            { value: "97%", label: "Recomendarían IRON PEAK" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-black text-white">{stat.value}</div>
              <div className="text-[#6B7280] text-sm mt-1.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
