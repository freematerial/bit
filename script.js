// Smooth reveal on scroll
(function() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

// Cursor cyan glow follow
(function() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  let targetX = -9999, targetY = -9999;
  let currentX = targetX, currentY = targetY;
  const smoothing = 0.12; // smaller = snappier

  function raf() {
    currentX += (targetX - currentX) * smoothing;
    currentY += (targetY - currentY) * smoothing;
    glow.style.setProperty('--x', currentX + 'px');
    glow.style.setProperty('--y', currentY + 'px');
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  window.addEventListener('pointermove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY + window.scrollY; // account for scroll
  });

  window.addEventListener('pointerleave', () => {
    targetX = -9999; targetY = -9999;
  });
})();

// CTA scroll (optional – native CSS smooth scroll already enabled)
(function() {
  document.querySelectorAll('[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

// Contact form: fake submit then thank-you
(function() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

    // Simulate async submission
    await new Promise((r) => setTimeout(r, 900));

    if (btn) { btn.disabled = false; btn.textContent = 'Send'; }

    form.reset();
    status.hidden = false;
    status.style.opacity = '0';
    requestAnimationFrame(() => {
      status.style.transition = 'opacity .6s ease';
      status.style.opacity = '1';
    });
  });
})();
