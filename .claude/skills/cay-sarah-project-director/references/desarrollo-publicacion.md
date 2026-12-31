# Desarrollo y publicación

## La app existente
- Vite + JavaScript sin framework; vistas en `src/app.js` (funciones `vHoy`, `vBarco`, `vMant`…), estilos en `src/styles.css`, sincronización en `src/store.js`.
- PWA (vite-plugin-pwa): funciona sin conexión con copia local en IndexedDB y cola de cambios. No rompas eso.
- Supabase `caysarah`: Postgres con RLS por barco y rol, acceso por código de puesto, Storage `recibos`, Realtime.
- Función de Vercel `api/victron.js` para VRM (token solo en variables de entorno del servidor).
- Trabaja sobre lo que existe antes de proponer reconstruir.

## Prioridades de experiencia
Uso con una mano en el teléfono, acciones frecuentes a la vista, lectura rápida, objetivos táctiles de 44 px, estados de carga, error, vacío y éxito, teclado y lectores de pantalla, consulta sin señal y sincronización comprensible.

## Páginas estáticas (fichas e informes)
- Van en `public/<ruta>/index.html` con sus recursos al lado (rutas relativas).
- El rewrite de `vercel.json` manda a la app las rutas sin punto: enlaza siempre con `/<ruta>/index.html`.
- Añade la ruta a `navigateFallbackDenylist` y a `globIgnores` en `vite.config.js` para que el service worker no la intercepte ni la precargue.
- Imágenes optimizadas (WebP o JPEG ajustado al tamaño de uso), poster antes de cualquier video o 3D, carga diferida de lo pesado.

## Rendimiento
Objetivos: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Distingue medición de laboratorio y datos reales; no declares un objetivo cumplido sin medirlo. Pocas fuentes y pesos, animaciones contenidas y `prefers-reduced-motion` respetado.

## Datos y migraciones
- Verifica el proyecto antes de tocar nada (Supabase `caysarah`, id en `.env.example` del entorno; no en reportes).
- Migraciones versionadas en `supabase/migrations/NNNN_nombre.sql`, aditivas y compatibles; conserva forma de volver atrás.
- Nunca elimines RLS ni pongas claves privilegiadas en el frontend.
- Si cambias datos o sincronización: verifica permisos por rol y el comportamiento sin conexión.

## Publicar
1. Rama nueva, cambios, `npm run build` sin errores.
2. Revisión visual en móvil (390 px), tablet (1024 px) y escritorio (1440 px).
3. PR con la API REST de GitHub (`gh api repos/chocotoystudio/caysarah-app/pulls`), squash merge.
4. Comprueba el despliegue de producción en Vercel (estado READY) y abre la URL pública.
5. Mensajes de commit en español con la atribución que pida la sesión.
Las vistas previas de Vercel piden iniciar sesión; solo `app.caysarah.com` es público.
