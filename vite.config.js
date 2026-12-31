import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "apple-touch-icon.png", "mono-white.svg"],
      manifest: {
        name: "Cay Sarah · Bitácora",
        short_name: "Cay Sarah",
        description: "Bitácora de a bordo: viajes, mantenimiento, finanzas y bitácora del catamarán Cay Sarah.",
        lang: "es",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#13213A",
        theme_color: "#13213A",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // La foto del hero se guarda para verla sin señal; el video (.mp4) no se precarga y se pide solo en línea.
        globPatterns: ["**/*.{js,css,html,svg,png,jpg,woff2}"],
        navigateFallback: "/index.html",
        // El informe del viaje 1 es una página aparte para compartir: no se precarga ni la toma el service worker.
        navigateFallbackDenylist: [/^\/viaje-1\//, /^\/fichas\//],
        globIgnores: ["viaje-1/**", "fichas/**"],
        importScripts: ["/sw-avisos.js"],
        runtimeCaching: [
          { urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i, handler: "CacheFirst", options: { cacheName: "fuentes", expiration: { maxEntries: 20, maxAgeSeconds: 31536000 } } },
        ],
      },
    }),
  ],
});
