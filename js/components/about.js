export function initializeAboutAnimations() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = document.querySelectorAll('.about-card');

  if (cards.length) {
    if (prefersReduced) {
      cards.forEach((card) => card.classList.add('about-card--visible'));
    } else {
      const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('about-card--visible');
            cardObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      cards.forEach((card) => cardObserver.observe(card));
    }
  }

  function parseStatValue(valueEl) {
    const clone = valueEl.cloneNode(true);
    const cloneUnit = clone.querySelector('.stat-unit');
    if (cloneUnit) cloneUnit.remove();
    const raw = clone.textContent.trim();
    const num = parseFloat(raw);
    return { num, isFloat: raw.includes('.') };
  }

  function animateCount(valueEl, num, isFloat, duration = 1400) {
    const unitEl = valueEl.querySelector('.stat-unit');
    const unitHTML = unitEl ? unitEl.outerHTML : '';
    const start = performance.now();

    function easeOut(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const current = num * easeOut(progress);
      const display = isFloat ? current.toFixed(1) : Math.round(current);
      valueEl.innerHTML = display + unitHTML;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const statCards = document.querySelectorAll('.stat-card');
  if (statCards.length) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const valueEl = entry.target.querySelector('.stat-value');
          if (valueEl && !valueEl.dataset.counted) {
            valueEl.dataset.counted = 'true';
            if (!prefersReduced) {
              const { num, isFloat } = parseStatValue(valueEl);
              if (!isNaN(num)) animateCount(valueEl, num, isFloat);
            }
          }
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statCards.forEach((card) => statObserver.observe(card));
  }
}
