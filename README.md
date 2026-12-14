# seprevin-web

Sitio web corporativo de [SEPREVIN](https://seprevin.cl/): consultora técnica en gestión de riesgos, prevención, seguridad, salud ocupacional y gestión ambiental. Santiago, Chile.

## Stack

- **Astro 7.4.5** — framework estático con hidratación parcial
- **TypeScript** — configuración estricta (`astro/tsconfigs/strict`)
- **@astrojs/sitemap** — generación automática de sitemap en build
- **Node.js ≥ 22** — definido en `package.json` → `engines` y forzado en Netlify
- **Netlify** — hosting, formularios y CDN

## Comandos

```sh
npm install          # instala dependencias
npm run dev          # servidor local en http://localhost:4321
npm run build        # build de producción en ./dist/
npm run preview      # preview local del build
/
├── astro.config.mjs          # site, sitemap (filter + serialize), build
├── netlify.toml              # redirects, CSP, HSTS, cache-control
├── package.json              # "private": true, engines.node >= 22
├── tsconfig.json             # astro/tsconfigs/strict
├── public/
│   ├── favicon.svg           # 749 B
│   ├── favicon.ico           # 15 KB
│   ├── logo.svg              # 110 KB (header)
│   ├── og-default.png        # 1.18 MB, imagen OG/Twitter (1200×630)
│   ├── google741fd04e939ad9ce.html   # verificación Google Search Console
│   └── robots.txt            # política de bots IA + sitemap
├── src/
│   ├── components/
│   │   ├── Header.astro      # megamenú + menú móvil con skip-link
│   │   └── Footer.astro      # newsletter + enlaces
│   ├── layouts/
│   │   ├── BaseLayout.astro  # <head>, canonical, OG, JSON-LD, robots dinámica
│   │   ├── ServiceLayout.astro   # layout de 6 páginas de servicios
│   │   └── LegalLayout.astro # privacidad, términos, cookies
│   ├── pages/
│   │   ├── index.astro       # home con FAQ
│   │   ├── nosotros.astro
│   │   ├── sectores.astro
│   │   ├── recursos.astro    # centro de recursos + newsletter
│   │   ├── condominios.astro
│   │   ├── contacto.astro    # formulario principal
│   │   ├── welcome.astro     # éxito de formularios (noindex)
│   │   ├── privacidad.astro
│   │   ├── terminos.astro
│   │   ├── cookies.astro
│   │   ├── 404.astro
│   │   └── servicios/        # 6 páginas de servicios
│   │       ├── seguridad-salud.astro
│   │       ├── gestion-ambiental.astro
│   │       ├── sistemas-gestion.astro
│   │       ├── sig-teledeteccion.astro
│   │       ├── asesoria.astro
│   │       └── capacitacion.astro
│   ├── scripts/
│   │   ├── mobile-menu.js    # menú móvil
│   │   └── animations.js     # animaciones scroll
│   └── styles/
│       └── global.css        # variables CSS, reset, utilidades
└── .github/workflows/
    └── node.js.yml           # CI: build en cada push/PR
Seguridad (netlify.toml)
HSTS: max-age=63072000; includeSubDomains; preload
CSP: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=()
Cache control
toml

1234567891011
Accesibilidad
Skip-link: a.skip-link → main#main-content (visible por foco de teclado)
Header: aria-expanded, aria-controls, aria-haspopup, aria-label en menú móvil
aria-current="page" en enlaces activos
Botón hamburguesa: type="button" con aria-label="Abrir menú"
Deploy
Plataforma: Netlify
Build command: npm run build
Publish directory: dist/
Node version: 22 (forzado via NODE_VERSION en netlify.toml)
Branch: main
CI: GitHub Actions (.github/workflows/node.js.yml) corre build en cada push/PR
Huérfanos conocidos
Archivos no importados en ningún lado (pueden eliminarse):
src/components/Welcome.astro (6 KB)
src/assets/astro.svg (3 KB)
src/assets/background.svg (1.5 KB)
src/scripts/header.js (1 KB)
src/layouts/animations.js (1.5 KB)
src/layouts/mobile-menu.js (416 B)
Contacto
🌐 seprevin.cl
📧 seprevin@gmail.com
📱 +56 9 5402 5756
📞 +56 9 8430 9798
📍 Santiago, Chile
Licencia
Propiedad de SEPREVIN. Todos los derechos reservados.




