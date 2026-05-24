"use client";

import { motion } from "framer-motion";
import { Heart, Camera } from "lucide-react";
import Image from "next/image";

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

// ↓ Reemplazar con fotos reales del gimnasio
const galleryItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=85",
    alt: "Sala de pesas IRON PEAK",
    likes: 847,
    span: "col-span-1 row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=85",
    alt: "Entrenamiento de fuerza",
    likes: 623,
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=85",
    alt: "Equipamiento premium",
    likes: 512,
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=85",
    alt: "Zona de entrenamiento funcional",
    likes: 1.043,
    span: "col-span-2 row-span-1",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=85",
    alt: "Cross training intenso",
    likes: 389,
    span: "col-span-1 row-span-1",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=600&q=85",
    alt: "Sesión de personal training",
    likes: 714,
    span: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-28 bg-[#080808] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#EF4444]/30 bg-[#EF4444]/8 text-[#EF4444] text-sm font-bold mb-5 tracking-widest uppercase">
            <Camera className="w-3.5 h-3.5" />
            Galería IRON PEAK
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            La intensidad{" "}
            <span className="red-gradient">habla sola.</span>
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Así se ve entrenar en serio. Seguinos en Instagram para más contenido de alto nivel.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[220px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl bg-[#111111] ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Always-visible gradient at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/40 to-[#EF4444]/10 opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-4">
                <div className="flex items-center justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <p className="text-white text-sm font-semibold truncate">{item.alt}</p>
                  <div className="flex items-center gap-1.5 text-[#EF4444]">
                    <Heart className="w-4 h-4 fill-[#EF4444]" />
                    <span className="text-sm font-bold">{item.likes}</span>
                  </div>
                </div>
              </div>

              {/* Red corner accent on hover */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#EF4444] to-[#F97316] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          {/* ← Reemplazar con usuario real de Instagram */}
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-7 py-3.5 rounded-xl border border-[#EF4444]/25 bg-[#EF4444]/6 text-white font-bold hover:bg-[#EF4444]/12 hover:border-[#EF4444]/45 transition-all duration-300"
          >
            <IconInstagram className="w-5 h-5 text-[#EF4444] group-hover:scale-110 transition-transform" />
            Seguir en Instagram
            <span className="text-[#6B7280] text-sm font-normal">@ironpeak.ar</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
