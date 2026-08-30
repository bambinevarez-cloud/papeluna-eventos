// Paquetes para eventos y fiestas - Papeluna Eventos
// Precios de referencia "Desde". Precio sujeto a personalización y características del montaje.

export interface PackageItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  featured?: boolean;
  badge?: string;
  description: string;
  features: { text: string; included: boolean }[];
  accentColor: string;
  ctaText: string;
}

export const PACKAGES: PackageItem[] = [
  {
    id: "paquete-basico",
    name: "Paquete Básico",
    subtitle: "Ideal para reuniones íntimas y sorpresas en casa",
    price: 1800,
    featured: false,
    description: "Una opción práctica y hermosa para llenar de alegría cualquier rincón especial.",
    features: [
      { text: "Decoración sencilla elegante", included: true },
      { text: "Arreglo / Bouquet de globos", included: true },
      { text: "Paleta de colores personalizados", included: true },
      { text: "Letrero estándar de felicitación", included: true },
      { text: "Piñata artesanal temática", included: false },
      { text: "Mesa decorativa / Cilindros", included: false },
      { text: "Servicio de montaje y desmontaje", included: false },
    ],
    accentColor: "border-pink-200 hover:border-pink-300",
    ctaText: "Cotizar Paquete Básico",
  },
  {
    id: "paquete-especial",
    name: "Paquete Especial",
    subtitle: "El favorito para cumpleaños y fiestas familiares",
    price: 3800,
    featured: true,
    badge: "Más Popular",
    description: "El balance perfecto entre una decoración impactante y la piñata ideal para tus fotos.",
    features: [
      { text: "Arco orgánico de globos (hasta 3 metros)", included: true },
      { text: "Decoración temática personalizada", included: true },
      { text: "Piñata personalizada artesanal a juego", included: true },
      { text: "Fondo mampara o backing fotográfico", included: true },
      { text: "Letrero temático o nombre festejado", included: true },
      { text: "Servicio de montaje en el lugar", included: true },
      { text: "Mobiliario y desmontaje premium", included: false },
    ],
    accentColor: "border-purple-300 ring-2 ring-purple-300/60 shadow-lg shadow-purple-100/70",
    ctaText: "Cotizar Paquete Especial",
  },
  {
    id: "paquete-premium",
    name: "Paquete Premium",
    subtitle: "Experiencia completa de decoración sin preocupaciones",
    price: 6500,
    featured: false,
    badge: "Todo Incluido",
    description: "Montaje integral de alto impacto visual con mobiliario, globos, piñata y desmontaje.",
    features: [
      { text: "Decoración completa de escenario principal", included: true },
      { text: "Estructura monumental de globos de diseño", included: true },
      { text: "Piñata 3D personalizada premium", included: true },
      { text: "Set de 3 mesas cilíndricas decorativas", included: true },
      { text: "Letrero de luces Neón LED a elegir", included: true },
      { text: "Personalización total en vinil de alta calidad", included: true },
      { text: "Servicio completo de montaje y desmontaje", included: true },
    ],
    accentColor: "border-rose-200 hover:border-rose-300",
    ctaText: "Cotizar Paquete Premium",
  },
];
