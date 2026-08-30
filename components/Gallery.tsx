"use client";

import { useState } from "react";
import Image from "next/image";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { getWhatsAppUrl } from "@/data/config";

const GALLERY_CATEGORIES = ["Todas", "Globos", "Piñatas", "Eventos"] as const;
type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export default function Gallery() {
  const [selectedCat, setSelectedCat] = useState<GalleryCategory>("Todas");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedCat === "Todas") return true;
    return item.category === selectedCat;
  });

  return (
    <section id="galeria" className="py-20 md:py-28 bg-[#fffafb] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de Galería */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider">
            Nuestros Trabajos Anteriores
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            Galería de{" "}
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Inspiración
            </span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Inspírate con nuestras decoraciones reales y piñatas hechas a mano. Cada montaje es único y adaptado al festejo.
          </p>
        </div>

        {/* Filtros de Galería */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-10">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              type="button"
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCat === cat
                  ? "bg-stone-900 text-white shadow-sm"
                  : "bg-white text-stone-600 hover:bg-pink-50 border border-stone-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid de Galería */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-pink-100/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/3]"
            >
              {/* Imagen con next/image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Overlay Hover Suave */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs font-bold text-pink-300 uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                {item.subtitle && (
                  <p className="text-xs text-stone-200 mt-1">{item.subtitle}</p>
                )}
                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-pink-200">
                  <span>Ver en detalle</span>
                  <span>🔍</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox para ver imagen completa */}
        {activeItem && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveItem(null)}
          >
            <div
              className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-pink-100 p-4 sm:p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Botón cerrar */}
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center font-bold"
                aria-label="Cerrar vista"
              >
                ✕
              </button>

              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-pink-50">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <div>
                  <span className="text-xs font-bold text-pink-600 uppercase">
                    {activeItem.category}
                  </span>
                  <h3 className="text-xl font-bold text-stone-900">{activeItem.title}</h3>
                  {activeItem.subtitle && (
                    <p className="text-xs text-stone-500">{activeItem.subtitle}</p>
                  )}
                </div>

                <a
                  href={getWhatsAppUrl(`¡Hola! Vi en la galería el diseño "${activeItem.title}" y me gustaría cotizar algo similar.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm whitespace-nowrap shadow-md shadow-emerald-200"
                >
                  <span>Quiero uno igual</span>
                  <span>✨</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
