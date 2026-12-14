# SEPREVIN — Sitio web corporativo

<p>
  <img src="https://img.shields.io/badge/Astro-7.4.5-orange?logo=astro" alt="Astro">
  <img src="https://img.shields.io/badge/Node.js-22.x-339933?logo=node.js" alt="Node">
  <img src="https://img.shields.io/badge/Netlify-deploy-00C7B7?logo=netlify" alt="Netlify">
</p>

Sitio web corporativo de **SEPREVIN**, consultora técnica en gestión de riesgos, prevención, seguridad, salud ocupacional y gestión ambiental con más de 20 años de experiencia en Chile.

🔗 **[seprevin.cl](https://seprevin.cl/)**

## Stack

- **[Astro](https://astro.build/)** 7.4.5 — framework estático con hidratación parcial
- **TypeScript** estricto (`astro/tsconfigs/strict`)
- **Netlify** — hosting, formularios y CDN
- **@astrojs/sitemap** — generación automática de sitemap

## Comandos

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando | Acción |
|---------|--------|
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en `http://localhost:4321` |
| `npm run build` | Build de producción en `./dist/` |
| `npm run preview` | Preview del build local antes de desplegar |

Requisito: **Node.js ≥ 22** (definido en `package.json` → `engines` y forzado en Netlify vía `NODE_VERSION`).

## Estructura del proyecto

/
├── public/ # Archivos estáticos (favicon, OG image, etc.)
├── src/
│ ├── components/
│ │ ├── Header.astro # Megamenú + menú móvil
│ │ └── Footer.astro # Newsletter + enlaces
│ ├── layouts/
│ │ ├── BaseLayout.astro # Layout base con SEO (canonical, OG, JSON-LD)
│ │ ├── ServiceLayout.astro # Layout de páginas de servicios
│ │ └── LegalLayout.astro # Layout de páginas legales
│ ├── pages/
│ │ ├── index.astro # Home
│ │ ├── servicios/*.astro # 6 páginas de servicios
│ │ ├── contacto.astro # Formulario de contacto
│ │ ├── welcome.astro # Página de éxito de formularios (noindex)
│ │ └── legal/ # privacidad, términos, cookies
│ ├── scripts/ # JS de cliente (menú móvil, animaciones)
│ └── styles/global.css # Estilos globales y variables
├── astro.config.mjs # Configuración de Astro + sitemap
├── netlify.toml # Redirects, headers de seguridad, caché
└── package.json

## Características técnicas

### SEO automatizado
- `sitemap-index.xml` generado en cada build con **15 URLs** y prioridades asignadas por tipo de página
- `filter` excluye `/welcome/` y `/404/` del sitemap
- Redirect `/sitemap.xml` → `/sitemap-index.xml` para compatibilidad con herramientas
- `BaseLayout` inyecta: canonical, Open Graph, Twitter Cards, JSON-LD (`ProfessionalService` + `FAQPage`)
- Meta robots dinámica: `/welcome/` con `noindex, follow`

### Formularios Netlify
9 formularios con honeypot anti-bot:
- `contacto-seprevin` (home)
- `contacto-general` (contacto)
- `contacto-*` en cada página de servicio (6)
- `newsletter` (recursos)
- `newsletter-footer` (footer)

Todos redirigen a `/welcome/` tras el envío.

### Seguridad (netlify.toml)
- **HSTS**: `max-age=63072000; includeSubDomains; preload`
- **CSP**: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; ...`
- **X-Frame-Options**, **X-Content-Type-Options**, **Referrer-Policy**, **Permissions-Policy**
- Redirects canónicos: `http://` y `www.` → `https://seprevin.cl/`

### Rendimiento
- Cache `public, max-age=31536000, immutable` para `/_astro/*`, SVG, PNG, JPG, WebP, Avif, WOFF2, ICO
- Build con `format: 'directory'` (URLs con slash final)
- Skip-link accesible para navegación por teclado

## Deploy

El sitio se despliega automáticamente en Netlify con cada push a `main`. El build usa:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 22

Ver deploys y formularios en [app.netlify.com](https://app.netlify.com/).

## Contacto

- 🌐 [seprevin.cl](https://seprevin.cl/)
- 📧 seprevin@gmail.com
- 📱 [+56 9 5402 5756](https://wa.me/56954025756)
- 📍 Santiago, Chile — Cobertura nacional

## Licencia

Todos los derechos reservados © SEPREVIN. El contenido del sitio (textos, imágenes propias, diseño) es propiedad de SEPREVIN.
