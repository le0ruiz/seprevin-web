document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobile-toggle');
  const panel = document.getElementById('mobile-panel');
  
  if (toggle && panel) {
    toggle.addEventListener('click', () => {
      panel.classList.toggle('active');
      const isExpanded = panel.classList.contains('active');
      toggle.setAttribute('aria-expanded', isExpanded);
    });
  }
});
