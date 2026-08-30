"use client";

import { useState } from "react";
import { PRODUCTS, CATEGORIES, CategoryFilter } from "@/data/products";
import ProductCard from "./ProductCard";
import { getWhatsAppUrl } from "@/data/config";

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("Todos");

  const filteredProducts = PRODUCTS.filter((product) => {
    if (selectedCategory === "Todos") return true;
    return product.categories.includes(selectedCategory);
  });

  return (
    <section id="catalogo" className="py-20 md:py-28 bg-[#fffafb] relative">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera del Catálogo */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider">
            Catálogo de Productos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight">
            Nuestros Arreglos y{" "}
            <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
              Piñatas Populares
            </span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Explora nuestras creaciones más solicitadas. Todos los modelos se pueden adaptar a los colores, tamaños y temática de tu fiesta.
          </p>
        </div>

        {/* Pestañas de Filtro */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-pink-600 text-white shadow-md shadow-pink-200 scale-105"
                    : "bg-white text-stone-700 hover:bg-pink-50 hover:text-pink-600 border border-stone-200/80"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grid de Productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Nota discreta de precios de referencia */}
        <div className="mt-8 text-center">
          <p className="text-xs text-stone-500 max-w-2xl mx-auto italic">
            * Precios de referencia. El costo final puede variar según tamaño, diseño, materiales, montaje y ubicación del evento.
          </p>
        </div>

        {/* Banner CTA inferior del catálogo para pedidos especiales */}
        <div className="mt-12 bg-gradient-to-r from-pink-100/70 via-purple-100/60 to-rose-100/70 rounded-3xl p-8 sm:p-10 border border-pink-200/60 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-stone-900">
              ¿No encuentras la temática que buscas?
            </h3>
            <p className="text-stone-600 text-sm sm:text-base max-w-xl">
              Hacemos diseños 100% personalizados. Envíanos una foto de referencia y cotizamos tu idea sin compromiso.
            </p>
          </div>
          <a
            href={getWhatsAppUrl("¡Hola! Tengo una idea personalizada que no está en el catálogo, ¿me pueden cotizar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-md transition-all duration-200 whitespace-nowrap hover:scale-105"
          >
            <span>Cotizar Diseño a Medida</span>
            <span className="text-pink-400">✨</span>
          </a>
        </div>
      </div>
    </section>
  );
}
