import { PACKAGES } from "@/data/packages";
import { getPackageWhatsAppUrl } from "@/data/config";

export default function Packages() {
  return (
    <section id="paquetes" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de Paquetes */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            Paquetes Completos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            Ahorra con Nuestros{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 bg-clip-text text-transparent">
              Paquetes para Fiestas
            </span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Combina arreglos con globos y piñatas temáticas en un solo paquete con precios especiales y montaje en Ciudad Juárez.
          </p>
        </div>

        {/* Grid de 3 Paquetes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => {
            const isFeatured = pkg.featured;
            const whatsappUrl = getPackageWhatsAppUrl(pkg.name);

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-8 sm:p-9 bg-white transition-all duration-300 flex flex-col justify-between ${
                  isFeatured
                    ? "border-2 border-purple-400 shadow-2xl shadow-purple-100 lg:-translate-y-3 bg-gradient-to-b from-purple-50/40 via-white to-pink-50/20"
                    : "border border-stone-200/80 shadow-md hover:shadow-xl hover:border-pink-200"
                }`}
              >
                {/* Badge Superior para Paquete Destacado */}
                {pkg.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md uppercase tracking-wider">
                      ★ {pkg.badge} ★
                    </span>
                  </div>
                )}

                <div>
                  {/* Nombre & Subtítulo */}
                  <div className="text-center pb-6 border-b border-stone-100 space-y-2">
                    <h3 className="text-2xl font-bold text-stone-900">{pkg.name}</h3>
                    <p className="text-xs sm:text-sm text-stone-500">{pkg.subtitle}</p>

                    {/* Precio Desde */}
                    <div className="pt-4 flex items-baseline justify-center gap-1.5">
                      <span className="text-xs font-semibold text-stone-500">Desde</span>
                      <span className="text-4xl font-extrabold text-stone-900">
                        ${pkg.price.toLocaleString("es-MX")}
                      </span>
                      <span className="text-xs font-bold text-stone-400">MXN</span>
                    </div>
                    <p className="text-[11px] text-stone-400 italic pt-1">
                      Precio sujeto a personalización y características del montaje.
                    </p>
                  </div>

                  {/* Lista de Inclusiones */}
                  <div className="py-6 space-y-3.5">
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                      Incluye:
                    </p>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm">
                          {feature.included ? (
                            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                              ✓
                            </span>
                          ) : (
                            <span className="w-5 h-5 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center shrink-0 mt-0.5 text-xs">
                              ✕
                            </span>
                          )}
                          <span
                            className={
                              feature.included
                                ? "text-stone-700 font-medium"
                                : "text-stone-400 line-through"
                            }
                          >
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Botón de Cotización */}
                <div className="pt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Cotizar ${pkg.name} por WhatsApp`}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-200 ${
                      isFeatured
                        ? "bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-200 hover:scale-[1.02]"
                        : "bg-stone-900 hover:bg-stone-800 text-white shadow-md hover:scale-[1.02]"
                    }`}
                  >
                    <span>{pkg.ctaText}</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
