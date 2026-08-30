import { getWhatsAppUrl } from "@/data/config";

const STEPS = [
  {
    step: "01",
    title: "Elige el producto o decoración",
    description: "Revisa nuestro catálogo, paquetes o envíanos una foto de referencia de la idea que tienes en mente.",
    icon: "🎈",
    color: "bg-pink-100 text-pink-700 border-pink-200",
  },
  {
    step: "02",
    title: "Envíanos la fecha, temática y colores",
    description: "Compártenos la fecha de tu evento, ubicación en Ciudad Juárez, temática deseada y colores favoritos.",
    icon: "📅",
    color: "bg-purple-100 text-purple-700 border-purple-200",
  },
  {
    step: "03",
    title: "Recibe tu cotización",
    description: "Te enviamos una propuesta detallada con opciones de diseño, medidas y recomendaciones para tu espacio.",
    icon: "💬",
    color: "bg-amber-100 text-amber-700 border-amber-200",
  },
  {
    step: "04",
    title: "Aparta la fecha de tu evento",
    description: "Reserva tu día con un anticipo accesible y nosotros nos encargamos de crear la magia y el montaje puntual.",
    icon: "🎉",
    color: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
];

export default function HowToOrder() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de Pasos */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
            Proceso Simple y Rápido
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            ¿Cómo Hacer tu{" "}
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Pedido?
            </span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            En solo 4 sencillos pasos tendrás la decoración perfecta para tu evento en Ciudad Juárez, sin complicaciones.
          </p>
        </div>

        {/* Grid de 4 Pasos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((item, index) => (
            <div
              key={item.step}
              className="relative bg-white rounded-3xl p-7 border border-stone-200/80 shadow-sm hover:shadow-lg hover:border-pink-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header del Paso con Número e Icono */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`w-12 h-12 rounded-2xl ${item.color} border flex items-center justify-center text-xl shadow-xs`}>
                    {item.icon}
                  </span>
                  <span className="text-3xl font-black text-stone-200 tracking-tighter">
                    {item.step}
                  </span>
                </div>

                {/* Título y Descripción */}
                <h3 className="text-lg font-bold text-stone-900 mb-3 tracking-tight leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Indicador de progreso */}
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-2 text-xs font-bold text-stone-400">
                <span>Paso {index + 1} de 4</span>
              </div>
            </div>
          ))}
        </div>

        {/* Nota discreta requerida */}
        <div className="mt-8 text-center">
          <p className="text-xs sm:text-sm text-stone-500 italic max-w-xl mx-auto">
            * Los pedidos personalizados están sujetos a disponibilidad. Recomendamos solicitar tu cotización con anticipación.
          </p>
        </div>

        {/* CTA rápido para iniciar el proceso */}
        <div className="mt-10 text-center">
          <a
            href={getWhatsAppUrl("¡Hola! Quiero iniciar el pedido de una decoración / piñata en Ciudad Juárez.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Iniciar pedido por WhatsApp"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base shadow-lg shadow-emerald-200/80 transition-all duration-200 hover:scale-105"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.528 3.658 1.444 5.174L2 22l4.98-1.394A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.637 0-3.15-.478-4.42-1.3l-.317-.189-3.284.919.92-3.18-.207-.33A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
            </svg>
            <span>Iniciar mi Pedido por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
