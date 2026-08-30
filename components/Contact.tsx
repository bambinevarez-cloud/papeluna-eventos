"use client";

import { useState } from "react";
import { BUSINESS_CONFIG, getWhatsAppUrl, getQuoteFormWhatsAppUrl, QuoteFormData } from "@/data/config";

export default function Contact() {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: "",
    phone: "",
    eventType: "Cumpleaños",
    eventDate: "",
    selectedItem: "",
    guestCount: "",
    theme: "",
    colors: "",
    budget: "",
    location: "Ciudad Juárez",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = getQuoteFormWhatsAppUrl(formData);
    window.open(url, "_blank");
  };

  return (
    <section id="contacto" className="py-20 md:py-28 bg-[#fffafb] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de Contacto */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider">
            {BUSINESS_CONFIG.locationBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            Ponte en{" "}
            <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
              Contacto
            </span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            {BUSINESS_CONFIG.serviceDescription} Llena el formulario o escríbenos directamente por WhatsApp para recibir tu presupuesto personalizado sin compromiso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Columna Izquierda: Información de Contacto, Horarios y Redes */}
          <div className="lg:col-span-5 space-y-6">
            {/* WhatsApp Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-emerald-100 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.528 3.658 1.444 5.174L2 22l4.98-1.394A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.637 0-3.15-.478-4.42-1.3l-.317-.189-3.284.919.92-3.18-.207-.33A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
                </svg>
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  WhatsApp Directo
                </h3>
                <p className="text-lg font-extrabold text-stone-900">
                  {BUSINESS_CONFIG.displayPhone}
                </p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir chat en WhatsApp"
                  className="inline-block text-xs font-bold text-emerald-600 hover:underline"
                >
                  Abrir chat en WhatsApp →
                </a>
              </div>
            </div>

            {/* Horarios Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 text-2xl">
                ⏰
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Horarios de Atención
                </h3>
                <p className="text-sm font-semibold text-stone-800">
                  {BUSINESS_CONFIG.schedule.weekdays}
                </p>
                <p className="text-xs text-stone-500">
                  {BUSINESS_CONFIG.schedule.weekends}
                </p>
              </div>
            </div>

            {/* Redes Sociales Oficiales (Facebook Activo) */}
            {BUSINESS_CONFIG.socialLinks.facebook && (
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-sm space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Red Social Oficial
                </h3>
                <div>
                  <a
                    href={BUSINESS_CONFIG.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Facebook oficial de ${BUSINESS_CONFIG.name}`}
                    className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-bold transition-all duration-200 hover:scale-102"
                  >
                    <svg className="w-5 h-5 fill-current text-blue-600 shrink-0" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span>Síguenos en Facebook</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Columna Derecha: Formulario Completo de Cotización */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-pink-100 shadow-xl shadow-pink-100/50">
            <div className="mb-6 space-y-1">
              <h3 className="text-2xl font-bold text-stone-900">
                Solicita tu Cotización
              </h3>
              <p className="text-xs sm:text-sm text-stone-500">
                Ingresa los datos de tu evento y te enviaremos una propuesta organizada a través de WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Fila 1: Nombre y Teléfono */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. 656 123 4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>
              </div>

              {/* Fila 2: Tipo de Evento y Fecha */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Tipo de Evento
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  >
                    <option value="Cumpleaños">Cumpleaños</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Revelación de Género">Revelación de Género</option>
                    <option value="Boda o Aniversario">Boda o Aniversario</option>
                    <option value="Graduación">Graduación</option>
                    <option value="Piñata Personalizada">Piñata Personalizada</option>
                    <option value="Arco de Globos">Arco de Globos</option>
                    <option value="Bouquet de Globos">Bouquet de Globos</option>
                    <option value="Evento Empresarial / Especial">Evento Empresarial / Especial</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Fecha del Evento
                  </label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>
              </div>

              {/* Fila 3: Producto/Servicio de interés y Temática */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Producto / Diseño de Interés (Opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Piñata Stitch, Arco Orgánico..."
                    value={formData.selectedItem || ""}
                    onChange={(e) => setFormData({ ...formData, selectedItem: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Temática del Evento
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Safari, Princesas, Elegante..."
                    value={formData.theme}
                    onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>
              </div>

              {/* Fila 4: Colores, Invitados y Presupuesto */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Colores Deseados
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Rosa pastel, dorado..."
                    value={formData.colors}
                    onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Nº de Invitados
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. 30 a 50 personas"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Presupuesto Aprox.
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. $1,800 - $3,500 MXN"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                  />
                </div>
              </div>

              {/* Lugar del Evento */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Lugar del Evento (Ciudad Juárez)
                </label>
                <input
                  type="text"
                  placeholder="Ej. Salón, Casa particular, Terraza..."
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                />
              </div>

              {/* Mensaje o Detalles Adicionales */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Detalles Adicionales o Preguntas
                </label>
                <textarea
                  rows={3}
                  placeholder="Cuéntanos cualquier detalle específico sobre la decoración, medidas del lugar o piñata que desees..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-stone-800 transition-all"
                />
              </div>

              {/* Botón Solicitar cotización */}
              <button
                type="submit"
                aria-label="Solicitar cotización por WhatsApp"
                className="w-full py-4 px-6 rounded-2xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-base shadow-lg shadow-pink-200 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Solicitar cotización</span>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.528 3.658 1.444 5.174L2 22l4.98-1.394A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.637 0-3.15-.478-4.42-1.3l-.317-.189-3.284.919.92-3.18-.207-.33A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
