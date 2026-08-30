// Galería de trabajos anteriores con fotografías reales
// Para agregar más fotos: coloca tus imágenes en la carpeta "public/images/"
// y actualiza aquí la propiedad "image" con la ruta correspondiente.

export interface GalleryItem {
  id: string;
  title: string;
  category: "Globos" | "Piñatas" | "Eventos" | "Cumpleaños";
  image: string;
  subtitle?: string;
  size?: "standard" | "large" | "tall";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Escenografía de Gala Cenicienta",
    subtitle: "Montaje con nubes de globos y vestido iluminado LED",
    category: "Eventos",
    image: "/images/decoracion-cenicienta-gala.jpg",
    size: "large",
  },
  {
    id: "gal-2",
    title: "Arco Orgánico Rey León",
    subtitle: "Estructura circular con letrero Neón y piñata temática",
    category: "Globos",
    image: "/images/arco-organico-rey-leon.jpg",
    size: "large",
  },
  {
    id: "gal-3",
    title: "Pared Orgánica Aventura Safari",
    subtitle: "Baby Shower & Cumpleaños con animales de la selva",
    category: "Eventos",
    image: "/images/pared-globos-safari.jpg",
    size: "tall",
  },
  {
    id: "gal-4",
    title: "Mampara Pastel Rosa con Mariposas",
    subtitle: "Baby Shower & Bautizo con detalles florales",
    category: "Globos",
    image: "/images/arco-globos-rosa-mariposas.jpg",
    size: "tall",
  },
  {
    id: "gal-5",
    title: "Escenario de Fiesta Toy Story",
    subtitle: "Arco multicolor, cubos temáticos y piñatas",
    category: "Cumpleaños",
    image: "/images/decoracion-cumpleanos-toystory.jpg",
    size: "large",
  },
  {
    id: "gal-6",
    title: "Bouquet Sirenita con Números",
    subtitle: "Arreglo especial con figura metálica y globos orgánicos",
    category: "Globos",
    image: "/images/bouquet-globos-sirenita.jpg",
    size: "standard",
  },
  {
    id: "gal-7",
    title: "Mampara Floral con Globos Disco",
    subtitle: "Fondo Happy Birthday con margaritas y esferas disco",
    category: "Cumpleaños",
    image: "/images/arco-globos-margaritas-disco.jpg",
    size: "tall",
  },
  {
    id: "gal-8",
    title: "Piñata Stitch 3D Artesanal",
    subtitle: "Detalles en glitter con palo temático hawaiano",
    category: "Piñatas",
    image: "/images/pinata-stitch-3d.jpg",
    size: "standard",
  },
  {
    id: "gal-9",
    title: "Piñata Corazón Boda & Anillos",
    subtitle: "Diseño elegante con argollas doradas y fecha de boda",
    category: "Eventos",
    image: "/images/pinata-boda-anillos-corazon.jpg",
    size: "standard",
  },
  {
    id: "gal-10",
    title: "Piñata Capibara Boba Tea",
    subtitle: "Textura artesanal tipo peluche y arcoíris",
    category: "Piñatas",
    image: "/images/pinata-capibara-boba.jpg",
    size: "standard",
  },
  {
    id: "gal-11",
    title: "Piñata Número 7 Minecraft Lian",
    subtitle: "Personajes Steve, Creeper y TNT en relieve",
    category: "Piñatas",
    image: "/images/pinata-numero-7-minecraft.jpg",
    size: "standard",
  },
  {
    id: "gal-12",
    title: "Piñata Número 3 Spiderman Gael",
    subtitle: "Estilo cómic con edificios y palo decorado",
    category: "Piñatas",
    image: "/images/pinata-numero-3-spiderman.jpg",
    size: "standard",
  },
  {
    id: "gal-13",
    title: "Piñata Número 9 Sonic Rodrigo",
    subtitle: "Trenzado artesanal y palo temático con medalla",
    category: "Piñatas",
    image: "/images/pinata-numero-9-sonic.jpg",
    size: "standard",
  },
  {
    id: "gal-14",
    title: "Piñata Dulces Mis Pastelitos Yael",
    subtitle: "Tonos pastel con donas, helados y chispas",
    category: "Piñatas",
    image: "/images/pinata-numero-9-mispastelitos.jpg",
    size: "standard",
  },
  {
    id: "gal-15",
    title: "Piñata T-Rex Jurassic World Eidan",
    subtitle: "Número 7 temático con huellas y palo de safari",
    category: "Piñatas",
    image: "/images/pinata-numero-7-jurassic.jpg",
    size: "standard",
  },
  {
    id: "gal-16",
    title: "Piñata Paw Patrol Emilio Patrol",
    subtitle: "Chase, Marshall y Rubble en relieve 3D",
    category: "Piñatas",
    image: "/images/pinata-paw-patrol.jpg",
    size: "standard",
  },
  {
    id: "gal-17",
    title: "Piñata Patricio Estrella",
    subtitle: "Personaje 3D con palo temático de palmera",
    category: "Piñatas",
    image: "/images/pinata-patricio-estrella.jpg",
    size: "standard",
  },
  {
    id: "gal-18",
    title: "Piñata Copa Mundial FIFA",
    subtitle: "Trofeo dorado con balón de fútbol y palo de cancha",
    category: "Piñatas",
    image: "/images/pinata-copa-mundial-fifa.jpg",
    size: "standard",
  },
];
