document.addEventListener('DOMContentLoaded', () => {
  // 1. Animaciones de entrada (fade-in, slide-in, etc.)
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animationObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in, .slide-in, .slide-in-left, .slide-in-right, .scale-in, .service-card')
    .forEach(el => animationObserver.observe(el));

  // 2. Contadores animados para estadísticas
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;
        const match = text.match(/(\d+)/);
        
        if (match) {
          const target = parseInt(match[1]);
          const suffix = text.replace(match[1], '');
          let current = 0;
          const step = target / 50;
          
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = text;
              clearInterval(interval);
            } else {
              el.textContent = Math.floor(current) + suffix;
            }
          }, 30);
        }
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(el => statObserver.observe(el));
});
