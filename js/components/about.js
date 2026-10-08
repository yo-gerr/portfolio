import { initAutoplayStrip } from '../utils/autoplay.js';

function initFilmstrip() {
  initAutoplayStrip({
    strip: document.querySelector('[data-filmstrip]'),
    cardSelector: '.achievement-card',
  });
}

export function initializeAboutAnimations() {
  initFilmstrip();

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = document.querySelectorAll('.about-exp[data-reveal]');

  if (!cards.length) return;

  if (prefersReduced) {
    cards.forEach((card) => card.classList.add('is-visible'));
    return;
  }

  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => cardObserver.observe(card));
}