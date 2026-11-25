// src/scripts/mobile-menu.js
// Lógica del menú móvil (extraída del <script> inline de Header.astro)

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobile-toggle');
  const panel = document.getElementById('mobile-panel');

  if (!toggle || !panel) return;

  const closeMenu = () => {
    panel.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Cerrar al navegar (links del panel móvil)
  panel.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', closeMenu)
  );

  // Cerrar con tecla Escape (mejora de accesibilidad)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) {
      closeMenu();
    }
  });
});
