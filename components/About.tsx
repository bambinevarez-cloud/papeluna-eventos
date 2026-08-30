import Image from "next/image";
import { BUSINESS_CONFIG } from "@/data/config";

const VALUES = [
  {
    title: "100% Artesanal y Personalizado",
    description: "Cada piñata y arreglo es elaborado a mano cuidando cada detalle, color y temática para tu evento.",
    icon: "🎨",
  },
  {
    title: "Globos de Larga Duración",
    description: "Utilizamos materiales de calidad premium y tratamientos de brillo para que tu montaje luzca espectacular.",
    icon: "🎈",
  },
  {
    title: "Puntualidad y Compromiso",
    description: "Montaje puntual y coordinado en cualquier punto de Ciudad Juárez para tu total tranquilidad.",
    icon: "⏰",
  },
  {
    title: "Asesoría Creativa",
    description: "Te guiamos en la elección de paletas de color, proporciones y diseño según el espacio de tu fiesta.",
    icon: "💡",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna Izquierda: Fotografía Real de Nuestro Trabajo y Decoradora */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-pink-100 bg-gradient-to-tr from-pink-50 to-purple-50 p-4">
              <div className="relative aspect-[4/5] sm:aspect-square w-full rounded-2xl overflow-hidden bg-stone-100">
                <Image
                  src="/images/decoradora-moana.jpg"
                  alt={`Arte en globos y piñatas artesanales de ${BUSINESS_CONFIG.name} en Ciudad Juárez`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              {/* Float badge */}
              <div className="absolute -bottom-2 -right-2 bg-white rounded-2xl p-4 shadow-lg border border-pink-200 flex items-center gap-3">
                <span className="text-3xl">🪅</span>
                <div>
                  <p className="text-xs font-bold text-stone-500 uppercase">Pasión por</p>
                  <p className="text-sm font-extrabold text-pink-600">Crear Recuerdos</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Texto y Pilares */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
                Sobre Nosotros
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
                Transformamos tus ideas en{" "}
                <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
                  recuerdos inolvidables
                </span>
              </h2>
            </div>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              En <strong className="text-stone-900 font-semibold">{BUSINESS_CONFIG.name}</strong> nos apasiona llenar de magia tus momentos especiales. Nos especializamos en la creación de arreglos y arcos de globos modernos, así como en la confección artesanal de piñatas personalizadas en Ciudad Juárez, Chihuahua.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Desde una fiesta de cumpleaños o baby shower íntimo hasta eventos familiares y especiales, cuidamos cada detalle para que tu celebración sea tan hermosa y única como la soñaste.
            </p>

            {/* Grid de 4 Valores */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {VALUES.map((val) => (
                <div
                  key={val.title}
                  className="p-4 rounded-2xl bg-[#fffafb] border border-pink-100/80 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{val.icon}</span>
                    <h3 className="text-sm font-bold text-stone-900">{val.title}</h3>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
