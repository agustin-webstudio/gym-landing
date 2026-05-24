import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IRON PEAK | Gimnasio Premium de Alto Rendimiento",
  description:
    "El gimnasio premium que tu transformación necesita. Coaches de elite, equipamiento de clase mundial y resultados reales. Membresías abiertas.",
  keywords: "gimnasio premium, entrenamiento funcional, musculación, cross training, personal training, Buenos Aires",
  openGraph: {
    title: "IRON PEAK | Gimnasio Premium de Alto Rendimiento",
    description: "Coaches de elite, equipamiento de clase mundial, resultados reales.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#080808]">{children}</body>
    </html>
  );
}
