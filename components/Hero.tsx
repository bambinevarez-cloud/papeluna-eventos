import Image from "next/image";
import Link from "next/link";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/data/config";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-6 pb-16 md:pt-12 md:pb-24 lg:pb-32 bg-gradient-to-b from-rose-50/60 via-purple-50/30 to-[#fffdfc]"
    >
      {/* Decorative Pastel Background Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-pink-200/40 via-purple-200/30 to-amber-100/40 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Columna Izquierda: Textos y Acciones */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Pill Badge con Ubicación */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/80 border border-pink-200/80 text-pink-700 text-xs sm:text-sm font-semibold tracking-wide shadow-xs">
              <span className="text-base">📍</span>
              <span>Servicio en Ciudad Juárez, Chihuahua</span>
            </div>

            {/* Titular Principal */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.15]">
              Hacemos tu fiesta{" "}
              <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent underline decoration-pink-300 decoration-wavy decoration-from-font">
                inolvidable
              </span>
            </h1>

            {/* Texto Secundario */}
            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Arreglos con globos, piñatas personalizadas y decoraciones para tus momentos especiales en Ciudad Juárez.
            </p>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={getWhatsAppUrl("¡Hola! Me gustaría cotizar una decoración / piñata en Ciudad Juárez.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Cotizar por WhatsApp con ${BUSINESS_CONFIG.name}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base shadow-lg shadow-emerald-200/90 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.528 3.658 1.444 5.174L2 22l4.98-1.394A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.637 0-3.15-.478-4.42-1.3l-.317-.189-3.284.919.92-3.18-.207-.33A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
                </svg>
                <span>Cotizar por WhatsApp</span>
              </a>

              <Link
                href="#catalogo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white hover:bg-pink-50/70 text-stone-800 font-bold text-base border-2 border-pink-200/80 shadow-xs transition-all duration-200 hover:border-pink-300 hover:text-pink-600 hover:-translate-y-0.5"
              >
                <span>Ver catálogo</span>
                <span className="text-pink-500">→</span>
              </Link>
            </div>

            {/* Características y Garantías Reales */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-stone-200/60 max-w-lg mx-auto lg:mx-0">
              <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-0.5 text-left">
                <span className="text-pink-600 font-bold text-sm">✨ 100% Personalizado</span>
                <p className="text-xs text-stone-500 font-medium">A tus colores y temática</p>
              </div>
              <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-0.5 text-left">
                <span className="text-purple-600 font-bold text-sm">🪅 Arte Hecho a Mano</span>
                <p className="text-xs text-stone-500 font-medium">Piñatas y arcos únicos</p>
              </div>
              <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-0.5 text-left">
                <span className="text-emerald-600 font-bold text-sm">💬 Respuesta Rápida</span>
                <p className="text-xs text-stone-500 font-medium">Atención por WhatsApp</p>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Fotografía Real Principal con Calidad Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Decorative Frame with Soft Shadows */}
              <div className="relative rounded-3xl overflow-hidden bg-white p-3 sm:p-4 shadow-2xl shadow-pink-200/50 border border-pink-100/80">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-gradient-to-tr from-pink-100 to-purple-100">
                  <Image
                    src="/images/arco-organico-rey-leon.jpg"
                    alt={`Decoración real con arco orgánico de globos, letrero neón y piñata personalizada en Ciudad Juárez por ${BUSINESS_CONFIG.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Floating pill over image */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-lg border border-pink-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center text-xl font-bold">
                      🎉
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-stone-800">
                        Montajes en Ciudad Juárez
                      </p>
                      <p className="text-[11px] sm:text-xs text-stone-500">
                        Globos de larga duración y piñatas 3D
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Disponible
                  </span>
                </div>
              </div>

              {/* Floating Decorative Badge */}
              <div className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-sm border border-purple-200 rounded-2xl p-3 shadow-md hidden sm:flex items-center gap-2 animate-float">
                <span className="text-xl">🪅</span>
                <span className="text-xs font-bold text-purple-700">Piñatas Artesanales</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
