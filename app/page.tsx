import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Catalog from "@/components/Catalog";
import Packages from "@/components/Packages";
import Gallery from "@/components/Gallery";
import HowToOrder from "@/components/HowToOrder";
// NOTA: El componente Testimonials está listo en components/Testimonials.tsx y data/testimonials.ts
// Descoméntalo cuando tengas tus primeros testimonios y fotos de clientes reales de Ciudad Juárez.
// import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col selection:bg-pink-200 selection:text-pink-900">
      {/* 1. Navbar Sticky con Menú y Botón WhatsApp */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero Principal orientado a Ciudad Juárez */}
        <Hero />

        {/* 3. Servicios (10 tarjetas profesionales) */}
        <Services />

        {/* 4. Catálogo con filtros y pedidos WhatsApp */}
        <Catalog />

        {/* 5. Paquetes para fiestas */}
        <Packages />

        {/* 6. Galería de trabajos */}
        <Gallery />

        {/* 7. Cómo hacer un pedido (4 pasos + nota de disponibilidad) */}
        <HowToOrder />

        {/* 8. Testimonios (preparado para cuando haya reseñas reales) */}
        {/* <Testimonials /> */}

        {/* 9. Sobre Nosotros */}
        <About />

        {/* 10. Formulario de Cotización directa a WhatsApp y Contacto */}
        <Contact />
      </main>

      {/* 11. Footer */}
      <Footer />

      {/* 12. Botón Flotante de WhatsApp */}
      <WhatsAppButton />
    </div>
  );
}