(() => {
  const navbar = document.querySelector('.navbar-aurora');
  const yearEl = document.querySelector('[data-year]');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function onScroll() {
    if (!navbar) return;
    const scrolled = window.scrollY > 8;
    navbar.classList.toggle('is-scrolled', scrolled);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => io.observe(el));
  }

  // Simple counters
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach((el) => {
    const target = Number(el.getAttribute('data-count'));
    if (!Number.isFinite(target)) return;

    let current = 0;
    const duration = 800;
    const start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      current = Math.round(target * t);
      el.textContent = String(current);
      if (t < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });

  // Typewriter cycling (very small)
  const tw = document.querySelector('[data-typewriter]');
  if (tw) {
    const options = String(tw.getAttribute('data-typewriter') || '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);

    if (options.length > 0) {
      let idx = 0;
      let i = 0;
      let deleting = false;

      const speed = 70;
      const pause = 900;

      const baseText = options;

      function step() {
        const word = baseText[idx];

        if (!deleting) {
          i += 1;
          tw.textContent = word.slice(0, i);
          if (i >= word.length) {
            deleting = true;
            setTimeout(step, pause);
            return;
          }
        } else {
          i -= 1;
          tw.textContent = word.slice(0, Math.max(0, i));
          if (i <= 0) {
            deleting = false;
            idx = (idx + 1) % baseText.length;
          }
        }

        setTimeout(step, deleting ? speed * 0.6 : speed);
      }

      step();
    }
  }
})();
