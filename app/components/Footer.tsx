"use client";

import { motion } from "framer-motion";
import { Dumbbell, MapPin, Mail, Clock, MessageCircle, Phone } from "lucide-react";

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IconYoutube({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  );
}

const WHATSAPP_NUMBER = "5491100000000"; // ← Reemplazar con número real

const footerLinks = {
  programas: [
    { label: "Musculación", href: "#programas" },
    { label: "Entrenamiento Funcional", href: "#programas" },
    { label: "Cross Training", href: "#programas" },
    { label: "Personal Training", href: "#programas" },
    { label: "Planes y Precios", href: "#programas" },
  ],
  gimnasio: [
    { label: "Sobre IRON PEAK", href: "#beneficios" },
    { label: "Galería", href: "#galeria" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-[#1A1A1A] relative overflow-hidden">
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: "linear-gradient(90deg, transparent, #EF4444, #F97316, #EF4444, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#EF4444] to-[#F97316] flex items-center justify-center shadow-lg shadow-[#EF4444]/35">
                <Dumbbell className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-black tracking-tighter">
                <span className="text-white">IRON</span>
                <span className="red-gradient"> PEAK</span>
              </span>
            </motion.div>

            <p className="text-[#6B7280] text-sm leading-relaxed mb-6">
              {/* ← Reemplazar descripción */}
              El gimnasio premium para quienes van en serio. Coaches de elite, equipamiento de clase mundial, comunidad top.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: IconInstagram, href: "https://instagram.com/", label: "Instagram" },
                { icon: IconFacebook, href: "https://facebook.com/", label: "Facebook" },
                { icon: IconYoutube, href: "https://youtube.com/", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-center text-[#6B7280] hover:text-[#EF4444] hover:border-[#EF4444]/35 hover:bg-[#EF4444]/8 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Programs links */}
          <div>
            <h4 className="text-white font-black text-xs mb-5 uppercase tracking-widest">Programas</h4>
            <ul className="space-y-3">
              {footerLinks.programas.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[#6B7280] hover:text-[#EF4444] text-sm transition-colors duration-200 cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Gym links */}
          <div>
            <h4 className="text-white font-black text-xs mb-5 uppercase tracking-widest">El Gimnasio</h4>
            <ul className="space-y-3">
              {footerLinks.gimnasio.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[#6B7280] hover:text-[#EF4444] text-sm transition-colors duration-200 cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-black text-xs mb-5 uppercase tracking-widest">Contacto</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#6B7280] hover:text-[#25D366] transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  {/* ← Reemplazar número */}
                  <span className="text-sm">+54 9 11 0000-0000</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@ironpeak.ar"
                  className="flex items-start gap-3 text-[#6B7280] hover:text-[#EF4444] transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  {/* ← Reemplazar email */}
                  <span className="text-sm">hola@ironpeak.ar</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[#6B7280]">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {/* ← Reemplazar dirección */}
                <span className="text-sm">Av. Corrientes 1234, CABA</span>
              </li>
              <li className="flex items-start gap-3 text-[#6B7280]">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {/* ← Reemplazar horario */}
                <span className="text-sm">Lun–Dom · Acceso 24/7</span>
              </li>
              <li className="flex items-start gap-3 text-[#6B7280]">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {/* ← Reemplazar teléfono */}
                <span className="text-sm">+54 9 11 0000-0000</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1A1A1A] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#4B5563] text-xs">
            © {currentYear} IRON PEAK. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <button className="text-[#4B5563] hover:text-[#EF4444] text-xs transition-colors cursor-pointer">
              Política de privacidad
            </button>
            <button className="text-[#4B5563] hover:text-[#EF4444] text-xs transition-colors cursor-pointer">
              Términos de uso
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
