import Link from "next/link";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/data/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          {/* Columna 1: Marca y Propósito */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-pink-900/50">
                P✦
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                {BUSINESS_CONFIG.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;. Arreglos con globos y piñatas artesanales personalizadas para transformar tus fiestas en momentos inolvidables en Ciudad Juárez, Chihuahua.
            </p>
            {BUSINESS_CONFIG.socialLinks.facebook && (
              <div className="pt-2">
                <a
                  href={BUSINESS_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Facebook oficial de ${BUSINESS_CONFIG.name}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-blue-600 text-white transition-all text-xs font-semibold"
                >
                  <svg className="w-4 h-4 fill-current text-blue-400" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Síguenos en Facebook</span>
                </a>
              </div>
            )}
          </div>

          {/* Columna 2: Navegación Rápida */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="#inicio" className="hover:text-pink-400 transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="hover:text-pink-400 transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="#catalogo" className="hover:text-pink-400 transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="#paquetes" className="hover:text-pink-400 transition-colors">
                  Paquetes
                </Link>
              </li>
              <li>
                <Link href="#galeria" className="hover:text-pink-400 transition-colors">
                  Galería
                </Link>
              </li>
              <li>
                <Link href="#nosotros" className="hover:text-pink-400 transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="hover:text-pink-400 transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Especialidades */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Especialidades
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400">
              <li>Arcos orgánicos de globos</li>
              <li>Bouquets y números gigantes</li>
              <li>Piñatas artesanales 3D</li>
              <li>Baby Shower y Revelación</li>
              <li>Cumpleaños y Graduaciones</li>
              <li>Montajes temáticos para eventos</li>
            </ul>
          </div>

          {/* Columna 4: Ubicación y Contacto Directo */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Ciudad Juárez, Chih.
            </h4>
            <p className="text-xs sm:text-sm text-stone-400">
              Cotiza o aparta tu fecha por WhatsApp:
            </p>
            <p className="text-base font-bold text-emerald-400">
              {BUSINESS_CONFIG.displayPhone}
            </p>
            <p className="text-xs text-stone-400">
              {BUSINESS_CONFIG.schedule.weekdays}
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contactar por WhatsApp a ${BUSINESS_CONFIG.name}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                <span>Chatear por WhatsApp</span>
                <span>💬</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright y Créditos */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {currentYear} {BUSINESS_CONFIG.name} — {BUSINESS_CONFIG.serviceArea}. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            <span>{BUSINESS_CONFIG.tagline}</span>
            <span>✨🪅</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
