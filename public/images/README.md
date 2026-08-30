# Carpeta de Imágenes de Globos y Piñatas 🎈🪅

Aquí es donde debes guardar todas tus fotografías reales (.jpg, .png, .webp).

## ¿Cómo agregar tus propias fotos?

1. Guarda tus fotos en esta carpeta `public/images/`.
2. Asigna nombres descriptivos (por ejemplo `mi-arco-globos.jpg`, `pinata-pawpatrol.jpg`).
3. Para asociarlas a los productos, abre `data/products.ts` y actualiza el campo `image`:
   ```ts
   image: "/images/mi-arco-globos.jpg",
   ```
4. Para la galería de trabajos, abre `data/gallery.ts` y actualiza las rutas de `image`.
5. Para el banner principal (Hero), puedes reemplazar el archivo `hero-balloons.svg` o actualizar `components/Hero.tsx`.
