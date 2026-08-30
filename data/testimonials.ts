// TESTIMONIOS DE CLIENTES (DATOS DE EJEMPLO)
// NOTA: Estos testimonios son ficticios de ejemplo para la plantilla inicial.
// Puedes reemplazarlos fácilmente por testimonios y fotos de tus clientes reales.

export interface TestimonialItem {
  id: string;
  name: string;
  roleOrEvent: string;
  comment: string;
  rating: number;
  initials: string;
  avatarBg: string;
  date: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonio-1",
    name: "Valeria Martínez",
    roleOrEvent: "Cumpleaños 5 de su hija (Temática Sirenita)",
    comment: "¡Quedé fascinada con el arco de globos y la piñata! Los colores pastel combinaban exactamente como lo imaginé y la piñata estaba tan bonita que casi nos daba pena romperla. Súper puntuales y amables.",
    rating: 5,
    initials: "VM",
    avatarBg: "bg-pink-100 text-pink-700",
    date: "Hace 2 semanas",
  },
  {
    id: "testimonio-2",
    name: "Carlos & Andrea",
    roleOrEvent: "Baby Shower Sorpresa",
    comment: "Contratamos el Paquete Especial para el baby shower de nuestro primer bebé. La atención por WhatsApp fue rapidísima y nos asesoraron con la combinación de colores. Todos los invitados se tomaron fotos ahí.",
    rating: 5,
    initials: "CA",
    avatarBg: "bg-purple-100 text-purple-700",
    date: "Hace 1 mes",
  },
  {
    id: "testimonio-3",
    name: "Mariana Gómez",
    roleOrEvent: "Graduación Universitaria",
    comment: "Excelente servicio y calidad. Los números gigantes con globos cromados y negros lucieron espectaculares en el jardín. Los globos duraron inflados intactos varios días. ¡100% recomendados!",
    rating: 5,
    initials: "MG",
    avatarBg: "bg-rose-100 text-rose-700",
    date: "Hace 1 mes",
  },
];
