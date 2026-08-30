// Catálogo de productos y decoraciones con fotografías reales y precios de referencia
// Precios de referencia "Desde": El costo final puede variar según tamaño, diseño, materiales, montaje y ubicación del evento.

export interface Product {
  id: string;
  name: string;
  category: "Globos" | "Piñatas" | "Paquetes" | "Cumpleaños" | "Baby Shower" | "Eventos";
  categories: ("Globos" | "Piñatas" | "Paquetes" | "Cumpleaños" | "Baby Shower" | "Eventos")[];
  priceFrom: number;
  description: string;
  image: string;
  badge?: string;
  popular?: boolean;
}

export const CATEGORIES = [
  "Todos",
  "Globos",
  "Piñatas",
  "Paquetes",
  "Cumpleaños",
  "Baby Shower",
  "Eventos",
] as const;

export type CategoryFilter = (typeof CATEGORIES)[number];

export const PRODUCTS: Product[] = [
  {
    id: "arco-globos-rosa",
    name: "Arco Orgánico Pastel & Mariposas",
    category: "Globos",
    categories: ["Globos", "Baby Shower", "Eventos"],
    priceFrom: 1800,
    description: "Elegante arco orgánico en tonos rosa pastel y blanco con mariposas decorativas y detalles florales para mampara.",
    image: "/images/arco-globos-rosa-mariposas.jpg",
    badge: "Más Vendido",
    popular: true,
  },
  {
    id: "bouquet-sirenita",
    name: "Bouquet Sirenita con Número Foil",
    category: "Globos",
    categories: ["Globos", "Cumpleaños"],
    priceFrom: 650,
    description: "Arreglo temático con globo metálico de Sirenita, número foil gigante, estrellas brillantes y conchas marinas en base orgánica.",
    image: "/images/bouquet-globos-sirenita.jpg",
    badge: "Ideal para Regalo",
  },
  {
    id: "decoracion-safari-baby",
    name: "Pared Orgánica Safari Baby Shower",
    category: "Baby Shower",
    categories: ["Baby Shower", "Globos", "Cumpleaños", "Eventos"],
    priceFrom: 3200,
    description: "Impresionante fondo completo con globos en tonos salvia, arena, marrón y figuras de tiernos animales de la selva.",
    image: "/images/pared-globos-safari.jpg",
    badge: "Tendencia",
    popular: true,
  },
  {
    id: "decoracion-toystory",
    name: "Decoración Temática Toy Story",
    category: "Cumpleaños",
    categories: ["Cumpleaños", "Globos", "Paquetes", "Eventos"],
    priceFrom: 4500,
    description: "Escenario completo con arco multicolor de globos orgánicos, cubos gigantes temáticos, piñata Buzz y personajes.",
    image: "/images/decoracion-cumpleanos-toystory.jpg",
    badge: "Favorito Infantil",
    popular: true,
  },
  {
    id: "arco-margaritas-disco",
    name: "Mampara Floral & Globos Disco",
    category: "Cumpleaños",
    categories: ["Cumpleaños", "Globos", "Eventos"],
    priceFrom: 2500,
    description: "Mampara amarilla con guirnalda de globos en tonos cálidos, margaritas inflables, esferas disco y letrero Neón Happy Birthday.",
    image: "/images/arco-globos-margaritas-disco.jpg",
  },
  {
    id: "pinata-stitch-3d",
    name: "Piñata 3D Personaje Stitch",
    category: "Piñatas",
    categories: ["Piñatas", "Cumpleaños"],
    priceFrom: 950,
    description: "Elaborada 100% a mano con acabado 3D, flores hawaianas, glitter y palo temático decorado a juego.",
    image: "/images/pinata-stitch-3d.jpg",
    badge: "100% Artesanal",
    popular: true,
  },
  {
    id: "pinata-numero-minecraft",
    name: "Piñata Número Personalizada Minecraft",
    category: "Piñatas",
    categories: ["Piñatas", "Cumpleaños"],
    priceFrom: 850,
    description: "Piñata de número grande con nombre personalizado, Steve, Creeper, bloques de tierra y cartuchos TNT en relieve.",
    image: "/images/pinata-numero-7-minecraft.jpg",
  },
  {
    id: "pinata-capibara-boba",
    name: "Piñata Capibara Boba Tea",
    category: "Piñatas",
    categories: ["Piñatas", "Cumpleaños"],
    priceFrom: 850,
    description: "Tierna piñata artesanal con textura de peluche, vaso de boba tea, arcoíris multicolor y palo a juego.",
    image: "/images/pinata-capibara-boba.jpg",
    badge: "Viral",
  },
  {
    id: "pinata-numero-sonic",
    name: "Piñata Número Sonic the Hedgehog",
    category: "Piñatas",
    categories: ["Piñatas", "Cumpleaños"],
    priceFrom: 850,
    description: "Piñata de número en relieve con trenzado bicolor, nombre personalizado, stickers premium de Sonic y palo temático.",
    image: "/images/pinata-numero-9-sonic.jpg",
  },
  {
    id: "pinata-boda-anillos",
    name: "Piñata Corazón Boda & Despedida",
    category: "Eventos",
    categories: ["Eventos", "Piñatas"],
    priceFrom: 900,
    description: "Piñata de corazón en blanco puro con argollas doradas, iniciales y fecha personalizada de boda o despedida de soltera.",
    image: "/images/pinata-boda-anillos-corazon.jpg",
    badge: "Exclusivo",
  },
  {
    id: "pinata-numero-spiderman",
    name: "Piñata Número Spiderman con Palo",
    category: "Piñatas",
    categories: ["Piñatas", "Cumpleaños"],
    priceFrom: 850,
    description: "Número 3D temático de Spiderman con telarañas, edificio, onomatopeyas cómics, nombre personalizado y palo decorado.",
    image: "/images/pinata-numero-3-spiderman.jpg",
  },
  {
    id: "paquete-cenicienta-gala",
    name: "Paquete Escenográfico Cenicienta Gala",
    category: "Paquetes",
    categories: ["Paquetes", "Eventos", "Globos"],
    priceFrom: 6500,
    description: "Montaje monumental con nubes de globos azul cielo y cromo, vestido iluminado con luces LED, mamparas temáticas y reloj.",
    image: "/images/decoracion-cenicienta-gala.jpg",
    badge: "Gran Escala",
    popular: true,
  },
];
