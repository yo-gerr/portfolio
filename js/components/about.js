const QUICK_FACTS_INTERVAL = 3200;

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

  /* ─── Quick Facts Rotator ─── */

  const track = document.getElementById('about-facts-track');
  let rotatorInterval = null;
  let current = 0;

  function updateDots(index) {
    const dots = document.querySelectorAll('.about-facts-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
  }

  function buildDots(count) {
    const container = document.getElementById('about-facts-dots');
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'about-facts-dot';
      if (i === 0) dot.classList.add('is-active');
      container.appendChild(dot);
    }
  }

  function startRotator() {
    if (rotatorInterval) clearInterval(rotatorInterval);
    if (prefersReduced) return;
    rotatorInterval = setInterval(() => {
      const slides = track.querySelectorAll('.about-fact-slide');
      slides[current].classList.remove('is-active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('is-active');
      updateDots(current);
    }, QUICK_FACTS_INTERVAL);
  }

  if (track && !prefersReduced) {
    const slides = track.querySelectorAll('.about-fact-slide');
    if (slides.length > 1) {
      buildDots(slides.length);
      slides[0].classList.add('is-active');
      startRotator();

      const rotator = track.closest('.about-facts-rotator');
      if (rotator) {
        rotator.addEventListener('mouseenter', () => {
          clearInterval(rotatorInterval);
          rotatorInterval = null;
          rotator.classList.add('is-paused');
        });
        rotator.addEventListener('mouseleave', () => {
          rotator.classList.remove('is-paused');
          startRotator();
        });
        rotator.addEventListener('focusin', () => {
          clearInterval(rotatorInterval);
          rotatorInterval = null;
          rotator.classList.add('is-paused');
        });
        rotator.addEventListener('focusout', () => {
          rotator.classList.remove('is-paused');
          startRotator();
        });
      }
    }
  } else if (track) {
    const first = track.querySelector('.about-fact-slide');
    if (first) first.classList.add('is-active');
    const slides = track.querySelectorAll('.about-fact-slide');
    buildDots(slides.length);
    updateDots(0);
  }

  /* ─── Stat Count-up ─── */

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

  const introStatValues = document.querySelectorAll('.about-intro-stat-value');
  if (introStatValues.length) {
    const introStatObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const valueEl = entry.target;
          if (valueEl && !valueEl.dataset.counted) {
            valueEl.dataset.counted = 'true';
            if (!prefersReduced) {
              const { num, isFloat } = parseStatValue(valueEl);
              if (!isNaN(num)) animateCount(valueEl, num, isFloat);
            }
          }
          introStatObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    introStatValues.forEach((el) => introStatObserver.observe(el));
  }
}
