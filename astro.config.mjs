import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Perfil SEO por tipo de página (réplica del sitemap.xml manual)
function perfilSEO(url) {
  const p = new URL(url).pathname;
  const path = p.endsWith('/') ? p : p + '/';

  if (path === '/')                                     return { changefreq: 'weekly',  priority: 1.0 };
  if (path.startsWith('/servicios/'))                   return { changefreq: 'monthly', priority: 0.9 };
  if (['/condominios/', '/sectores/', '/recursos/'].includes(path))
                                                        return { changefreq: 'monthly', priority: 0.8 };
  if (path === '/nosotros/')                            return { changefreq: 'monthly', priority: 0.7 };
  if (path === '/contacto/')                            return { changefreq: 'yearly',  priority: 0.7 };
  if (['/privacidad/', '/terminos/', '/cookies/'].includes(path))
                                                        return { changefreq: 'yearly',  priority: 0.3 };
  return { changefreq: 'monthly', priority: 0.5 }; // páginas nuevas futuras
}

export default defineConfig({
  site: 'https://seprevin.cl',

  integrations: [
    sitemap({
      // Fuera del sitemap: página de éxito del formulario y página de error
      filter: (page) => !page.includes('/welcome') && !page.includes('/404'),

      // changefreq + priority por URL, igual que tu sitemap.xml manual
      serialize(item) {
        const { changefreq, priority } = perfilSEO(item.url);
        item.changefreq = changefreq;
        item.priority = priority;
        return item;
      },
    }),
  ],

  build: {
    format: 'directory',
  },
});
