document.addEventListener('DOMContentLoaded', () => {
  // PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js');
  }

  // Smooth scroll and simple hash update
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
        history.pushState(null,'','#'+id);
      }
    });
  });

  // Demo translate toggle (placeholder for future AI hookup)
  const demoBtn = document.getElementById('demo-translate');
  const demoText = document.getElementById('demo-text');
  if (demoBtn && demoText) {
    demoBtn.addEventListener('click', () => {
      if (demoText.dataset.lang === 'fa') {
        demoText.textContent = 'This is a live preview text translated to English (demo).';
        demoText.dataset.lang = 'en';
      } else {
        demoText.textContent = 'این یک متن نمایشی برای پیش‌نمایش ترجمه زنده است.';
        demoText.dataset.lang = 'fa';
      }
    });
  }
});