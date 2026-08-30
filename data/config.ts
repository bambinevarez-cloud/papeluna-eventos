// Configuración general del negocio - Papeluna Eventos
// Modifica fácilmente el teléfono de WhatsApp, ubicación y datos de contacto aquí.

export const BUSINESS_CONFIG = {
  name: "Papeluna Eventos",
  tagline: "Creamos momentos que toman forma",

  // UBICACIÓN REAL DEL NEGOCIO:
  city: "Ciudad Juárez",
  state: "Chihuahua",
  country: "México",
  serviceArea: "Ciudad Juárez, Chihuahua",
  locationBadge: "Servicio en Ciudad Juárez, Chihuahua",
  serviceDescription: "Decoraciones con globos, piñatas artesanales y montajes temáticos en Ciudad Juárez.",

  // NÚMERO OFICIAL DE WHATSAPP:
  // Formato internacional para México (código país 52 + 10 dígitos)
  whatsappNumber: "526562784009",

  // Teléfono formateado para mostrar en pantalla
  displayPhone: "(656) 278-4009",
  rawPhone: "6562784009",

  // Redes sociales oficiales (Facebook es el medio oficial activo)
  socialLinks: {
    instagram: "", // Dejar vacío hasta tener perfil oficial
    facebook: "https://web.facebook.com/profile.php?id=61585886243303",
    tiktok: "",    // Dejar vacío hasta tener perfil oficial
  },

  // Horarios de atención
  schedule: {
    weekdays: "Lunes a Sábado: 9:00 AM - 7:00 PM",
    weekends: "Domingos: 10:00 AM - 3:00 PM (Entregas programadas)",
  },

  // Mensaje por defecto para contacto general
  defaultWhatsAppMessage: "¡Hola! Me gustaría cotizar una decoración / piñata para mi próximo evento en Ciudad Juárez con Papeluna Eventos.",
};

/**
 * Helper para generar el enlace directo a WhatsApp con mensaje codificado
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BUSINESS_CONFIG.defaultWhatsAppMessage;
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Helper para generar el mensaje automático de cotización de un producto o diseño
 */
export function getProductWhatsAppUrl(productName: string): string {
  const lower = productName.toLowerCase();
  const isDecor = lower.includes("decoración") || lower.includes("pared") || lower.includes("escenogr") || lower.includes("paquete") || lower.includes("mampara");

  const message = isDecor
    ? `Hola, me interesa la "${productName}". ¿Me pueden cotizar un montaje similar y decirme qué incluye?`
    : `Hola, me interesa "${productName}". ¿Me pueden cotizar este diseño y confirmar disponibilidad para mi fecha?`;

  return getWhatsAppUrl(message);
}

/**
 * Helper para generar el mensaje automático de cotización de un paquete
 */
export function getPackageWhatsAppUrl(packageName: string): string {
  const message = `Hola, me interesa el "${packageName}". ¿Me pueden dar más información, cotización y confirmar disponibilidad para mi fecha?`;
  return getWhatsAppUrl(message);
}

/**
 * Helper para generar el mensaje organizado del formulario de cotización
 */
export interface QuoteFormData {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  selectedItem?: string;
  guestCount?: string;
  theme?: string;
  colors?: string;
  budget?: string;
  location?: string;
  message?: string;
}

export function getQuoteFormWhatsAppUrl(data: QuoteFormData): string {
  const lines = [
    "Hola, quiero solicitar una cotización.",
    `Nombre: ${data.name || "No especificado"}`,
    `Teléfono: ${data.phone || "No especificado"}`,
    `Tipo de evento: ${data.eventType || "No especificado"}`,
  ];

  if (data.selectedItem) {
    lines.push(`Producto o servicio de interés: ${data.selectedItem}`);
  }

  lines.push(
    `Fecha: ${data.eventDate || "Por definir"}`,
    `Temática: ${data.theme || "Por definir"}`,
    `Colores: ${data.colors || "Por definir"}`,
    `Número de invitados: ${data.guestCount || "Por definir"}`,
    `Presupuesto aproximado: ${data.budget || "Por definir"}`,
    `Lugar del evento: ${data.location || "Ciudad Juárez"}`,
    `Detalles adicionales: ${data.message || "Sin comentarios adicionales"}`
  );

  const fullMessage = lines.join("\n");
  return getWhatsAppUrl(fullMessage);
}
