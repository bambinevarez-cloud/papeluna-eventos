import { SERVICES } from "@/data/services";
import { getWhatsAppUrl } from "@/data/config";

// Renderizador de iconos SVG limpios según el tipo de servicio
function ServiceIcon({ iconName }: { iconName: string }) {
  switch (iconName) {
    case "balloon":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="9" r="7" />
          <path d="M12 16l-2 3h4l-2-3" />
          <path d="M12 19c0 2-1 3-1 4" />
        </svg>
      );
    case "arch":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 21V10a8 8 0 0 1 16 0v11" />
          <path d="M9 21v-7a3 3 0 0 1 6 0v7" />
        </svg>
      );
    case "bouquet":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="9" r="4" />
          <circle cx="15" cy="8" r="4" />
          <circle cx="12" cy="13" r="4" />
          <path d="M12 17v4" />
          <path d="M9 21l3-4 3 4" />
        </svg>
      );
    case "pinata":
      return <span className="text-2xl">🪅</span>;
    case "cake":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
          <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
          <path d="M2 21h20" />
          <path d="M7 8v2" />
          <path d="M12 8v2" />
          <path d="M17 8v2" />
          <circle cx="7" cy="4" r="1" />
          <circle cx="12" cy="4" r="1" />
          <circle cx="17" cy="4" r="1" />
        </svg>
      );
    case "baby":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="5" />
          <path d="M20 21a8 8 0 0 0-16 0" />
          <path d="M9 8h.01" />
          <path d="M15 8h.01" />
          <path d="M10 11c.7.5 1.4.7 2 .7s1.3-.2 2-.7" />
        </svg>
      );
    case "sparkles":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
    case "graduation":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case "heart":
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    default:
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
  }
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de la Sección */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
            Lo que hacemos por ti
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            Nuestros Servicios de{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Decoración
            </span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Creamos experiencias visuales que asombrarán a tus invitados en Ciudad Juárez. Todo adaptado a tu presupuesto, temática y paleta de colores.
          </p>
        </div>

        {/* Grid de Servicios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={`group relative rounded-3xl p-6 bg-gradient-to-br ${service.colorTheme.bg} border ${service.colorTheme.border} transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-stone-200/60 flex flex-col justify-between`}
            >
              <div>
                {/* Icon Container */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-13 h-13 rounded-2xl ${service.colorTheme.iconBg} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                    <ServiceIcon iconName={service.iconName} />
                  </div>
                  {service.badge && (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/90 text-stone-700 border border-stone-200/60 shadow-xs">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Título & Descripción */}
                <h3 className="text-lg font-bold text-stone-900 mb-2 tracking-tight group-hover:text-pink-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Botón / Link para cotizar servicio */}
              <div className="pt-5 mt-4 border-t border-stone-200/40">
                <a
                  href={getWhatsAppUrl(`¡Hola! Me gustaría cotizar el servicio de "${service.title}" en Ciudad Juárez. ¿Podrían brindarme información?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Cotizar servicio de ${service.title} por WhatsApp`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-pink-600 transition-colors"
                >
                  <span>Cotizar este servicio</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
