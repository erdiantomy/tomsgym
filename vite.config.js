import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: ["favicon.png", "apple-touch-icon.png", "hero.jpg"],
      manifest: {
        name: "TOMS · Gym Operating Model",
        short_name: "TOMS Model",
        description: "TOMS Muscle Studios — interactive gym operating model. CAPEX, funding, P&L, break-even and 24-month ramp. Works offline.",
        theme_color: "#0D0D0F",
        background_color: "#0D0D0F",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        icons: [
          { src: "/pwa-192.png", sizes: "192x192", type: "image/png" },
          { src: "/pwa-512.png", sizes: "512x512", type: "image/png" },
          { src: "/pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,jpg,svg,ico}"],
        navigateFallback: "/index.html",
        runtimeCaching: [
          { urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i, handler: "StaleWhileRevalidate", options: { cacheName: "g-fonts-css", expiration: { maxEntries: 10, maxAgeSeconds: 31536000 } } },
          { urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i, handler: "CacheFirst", options: { cacheName: "g-fonts-files", cacheableResponse: { statuses: [0,200] }, expiration: { maxEntries: 30, maxAgeSeconds: 31536000 } } }
        ]
      }
    })
  ]
});
