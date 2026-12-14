import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ==========================================
// PERFILES SEO POR TIPO DE PÁGINA
// (réplica exacta del sitemap.xml manual)
// ==========================================
function perfilSEO(url) {
  const p = new URL(url).pathname;
  const path = p.endsWith('/') ? p : p + '/';

  if (path === '/')                    return { changefreq: 'weekly',  priority: 1.0 };
  if (path.startsWith('/servicios/'))  return { changefreq: 'monthly', priority: 0.9 };
  if (['/condominios/', '/sectores/', '/recursos/'].includes(path))
                                       return { changefreq: 'monthly', priority: 0.8 };
  if (path === '/nosotros/')           return { changefreq: 'monthly', priority: 0.7 };
  if (path === '/contacto/')           return { changefreq: 'yearly',  priority: 0.7 };
  if (['/privacidad/', '/terminos/', '/cookies/'].includes(path))
                                       return { changefreq: 'yearly',  priority: 0.3 };

  // Páginas nuevas futuras: valores neutros hasta clasificarlas arriba
  return { changefreq: 'monthly', priority: 0.5 };
}

// https://astro.build/config
export default defineConfig({
  // 1. DOMINIO DE PRODUCCIÓN (crucial para sitemap y SEO)
  site: 'https://seprevin.cl',

  // 2. INTEGRACIONES
  integrations: [
    sitemap({
      // Fuera del sitemap: página de éxito del formulario y página de error
      filter: (page) => !page.includes('/welcome') && !page.includes('/404'),

      // changefreq + priority por URL, idéntico al sitemap.xml manual
      serialize(item) {
        const { changefreq, priority } = perfilSEO(item.url);
        item.changefreq = changefreq;
        item.priority = priority;
        // item.lastmod = '...'; // solo si es la fecha REAL de modificación del contenido
        return item;
      },
    }),
  ],

  // 3. OPTIMIZACIONES DE BUILD
  build: {
    // /condominios/index.html en lugar de /condominios.html — recomendado para Netlify
    format: 'directory',
  },

  // 4. NETLIFY
  // Sitio estático: no requiere adaptador SSR; Netlify sirve 'dist' directamente.
});
