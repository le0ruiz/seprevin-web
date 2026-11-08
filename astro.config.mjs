import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 1. TU DOMINIO DE PRODUCCIÓN (¡CRUCIAL para el sitemap y SEO!)
  // Astro usará esto para generar URLs absolutas correctas en el sitemap.xml
  site: 'https://seprevin.cl',

  // 2. INTEGRACIONES
  integrations: [
    sitemap(), // Genera automáticamente sitemap-index.xml y sitemap-0.xml
    
    // NOTA: Si en algún momento instalaste Tailwind CSS o React, 
    // descomenta las siguientes líneas y asegúrate de tenerlos instalados:
    // tailwind(),
    // react(),
  ],

  // 3. OPTIMIZACIONES DE BUILD
  build: {
    // Genera carpetas con index.html (ej: /condominios/index.html) 
    // en lugar de archivos sueltos (/condominios.html). 
    // Esto es la práctica recomendada para Netlify.
    format: 'directory', 
  },

  // 4. CONFIGURACIÓN DE NETLIFY
  // Al ser un sitio estático, no necesitamos un adaptador de servidor (SSR).
  // Netlify lo servirá directamente desde la carpeta 'dist'.
});