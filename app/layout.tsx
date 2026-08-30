import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/data/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Papeluna Eventos | Piñatas y Decoración con Globos en Ciudad Juárez",
  description: "Piñatas personalizadas, arreglos con globos y decoración de eventos en Ciudad Juárez, Chihuahua. Diseños artesanales y montajes personalizados. Cotiza por WhatsApp.",
  keywords: [
    "Papeluna Eventos",
    "Papeluna Eventos Ciudad Juárez",
    "piñatas Ciudad Juárez",
    "piñatas personalizadas Ciudad Juárez",
    "arreglos de globos Ciudad Juárez",
    "arcos de globos Ciudad Juárez",
    "decoración con globos Ciudad Juárez",
    "decoración de fiestas Ciudad Juárez",
    "decoración de cumpleaños Ciudad Juárez",
    "eventos Ciudad Juárez",
    "decoración baby shower Ciudad Juárez",
    "bouquets de globos Ciudad Juárez",
  ],
  authors: [{ name: BUSINESS_CONFIG.name }],
  openGraph: {
    title: "Papeluna Eventos | Piñatas y Decoración con Globos en Ciudad Juárez",
    description: "Piñatas personalizadas, arreglos con globos y decoración de eventos en Ciudad Juárez, Chihuahua. Diseños artesanales y montajes personalizados. Cotiza por WhatsApp.",
    type: "website",
    locale: "es_MX",
    siteName: BUSINESS_CONFIG.name,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#fffdfc] text-stone-800 selection:bg-pink-200 selection:text-pink-900">
        {children}
      </body>
    </html>
  );
}
