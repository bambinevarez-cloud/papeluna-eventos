// Lista de servicios ofrecidos
// Puedes modificar los títulos, descripciones e iconos según tus necesidades.

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  colorTheme: {
    bg: string;
    border: string;
    iconBg: string;
    iconColor: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    id: "arreglos-globos",
    title: "Arreglos con Globos",
    description: "Columnas, centros de mesa y decoraciones con globos de la más alta calidad y acabado brillante duradero.",
    iconName: "balloon",
    badge: "Especialidad",
    colorTheme: {
      bg: "from-pink-50/80 to-rose-50/50",
      border: "border-pink-200/60",
      iconBg: "bg-pink-100 text-pink-600",
      iconColor: "text-pink-500",
    },
  },
  {
    id: "arcos-globos",
    title: "Arcos de Globos",
    description: "Arcos orgánicos monumentales, medios arcos y guirnaldas fluidas diseñadas al tamaño de tu espacio.",
    iconName: "arch",
    badge: "Favorito",
    colorTheme: {
      bg: "from-fuchsia-50/80 to-pink-50/50",
      border: "border-fuchsia-200/60",
      iconBg: "bg-fuchsia-100 text-fuchsia-600",
      iconColor: "text-fuchsia-500",
    },
  },
  {
    id: "bouquets",
    title: "Bouquets de Globos",
    description: "Arreglos sorpresa con helio, números gigantes foil y detalles personalizados para regalar o centros de mesa.",
    iconName: "bouquet",
    colorTheme: {
      bg: "from-rose-50/80 to-amber-50/50",
      border: "border-rose-200/60",
      iconBg: "bg-rose-100 text-rose-600",
      iconColor: "text-rose-500",
    },
  },
  {
    id: "pinatas-personalizadas",
    title: "Piñatas Personalizadas",
    description: "Elaboración 100% artesanal de piñatas en 3D y tambor resistente con cualquier temática, personaje o número.",
    iconName: "pinata",
    badge: "Artesanal",
    colorTheme: {
      bg: "from-purple-50/80 to-indigo-50/50",
      border: "border-purple-200/60",
      iconBg: "bg-purple-100 text-purple-600",
      iconColor: "text-purple-500",
    },
  },
  {
    id: "cumpleanos",
    title: "Cumpleaños",
    description: "Decoraciones integrales para niños, jóvenes y adultos con fondos fotográficos, mamparas y letreros iluminados.",
    iconName: "cake",
    colorTheme: {
      bg: "from-amber-50/80 to-yellow-50/50",
      border: "border-amber-200/60",
      iconBg: "bg-amber-100 text-amber-600",
      iconColor: "text-amber-500",
    },
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    description: "Ambientes cálidos y tiernos en tonos pastel, estructuras orgánicas y detalles para celebrar la llegada de tu bebé.",
    iconName: "baby",
    colorTheme: {
      bg: "from-rose-50/80 to-sky-50/50",
      border: "border-rose-200/60",
      iconBg: "bg-rose-100 text-rose-600",
      iconColor: "text-rose-500",
    },
  },
  {
    id: "revelacion-genero",
    title: "Revelación de Género",
    description: "Efectos sorpresa inolvidables: cajas gigantes de revelación, globos sorpresa para reventar o piñatas especiales.",
    iconName: "sparkles",
    colorTheme: {
      bg: "from-sky-50/80 to-pink-50/50",
      border: "border-sky-200/60",
      iconBg: "bg-sky-100 text-sky-600",
      iconColor: "text-sky-500",
    },
  },
  {
    id: "graduaciones",
    title: "Graduaciones",
    description: "Decoraciones elegantes con toques dorados, plata y colores institucionales para festejar tu gran logro escolar.",
    iconName: "graduation",
    colorTheme: {
      bg: "from-emerald-50/80 to-teal-50/50",
      border: "border-emerald-200/60",
      iconBg: "bg-emerald-100 text-emerald-600",
      iconColor: "text-emerald-500",
    },
  },
  {
    id: "bodas",
    title: "Bodas y Aniversarios",
    description: "Montajes sofisticados con globos en tonos perla, blanco mate, champagne y toques florales para momentos mágicos.",
    iconName: "heart",
    colorTheme: {
      bg: "from-violet-50/80 to-pink-50/50",
      border: "border-violet-200/60",
      iconBg: "bg-violet-100 text-violet-600",
      iconColor: "text-violet-500",
    },
  },
  {
    id: "eventos-especiales",
    title: "Eventos Especiales",
    description: "Aperturas de negocios, bautizos, comuniones, despedidas y eventos empresariales en Ciudad Juárez.",
    iconName: "party",
    colorTheme: {
      bg: "from-indigo-50/80 to-purple-50/50",
      border: "border-indigo-200/60",
      iconBg: "bg-indigo-100 text-indigo-600",
      iconColor: "text-indigo-500",
    },
  },
];
