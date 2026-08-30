import Image from "next/image";
import { Product } from "@/data/products";
import { getProductWhatsAppUrl } from "@/data/config";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = getProductWhatsAppUrl(product.name);

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-pink-100 shadow-sm hover:shadow-xl hover:shadow-pink-100/70 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      {/* Contenedor de la Imagen */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-tr from-pink-50 via-purple-50 to-amber-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badge superior si existe */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-pink-700 shadow-sm border border-pink-100">
              {product.badge}
            </span>
          </div>
        )}

        {/* Categoría pill */}
        <div className="absolute top-3 right-3 z-10">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-stone-900/70 text-white backdrop-blur-xs">
            {product.category}
          </span>
        </div>
      </div>

      {/* Contenido de la Tarjeta */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Precio Desde */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-medium text-stone-500">Desde</span>
            <span className="text-2xl font-extrabold text-stone-900">
              ${product.priceFrom.toLocaleString("es-MX")}
            </span>
            <span className="text-xs font-semibold text-stone-400">MXN</span>
          </div>

          {/* Nombre del Producto */}
          <h3 className="text-lg font-bold text-stone-800 group-hover:text-pink-600 transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Descripción Corta */}
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Botón WhatsApp */}
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Cotizar ${product.name} por WhatsApp`}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md shadow-emerald-200/80 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.528 3.658 1.444 5.174L2 22l4.98-1.394A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.637 0-3.15-.478-4.42-1.3l-.317-.189-3.284.919.92-3.18-.207-.33A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
            </svg>
            <span>Cotizar por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
