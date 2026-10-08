import { initAutoplayStrip } from '../utils/autoplay.js';

export function initializeSkillsSection() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const filters = document.querySelectorAll('.sc-filter');
  const cards = Array.from(document.querySelectorAll('.sc-card'));

  function animateFilter(selected) {
    const visible = cards.filter(c => selected === 'all' || c.dataset.category === selected);
    const toHide = cards.filter(c => !visible.includes(c) && !c.classList.contains('sc-hidden'));

    toHide.forEach((card, i) => {
      setTimeout(() => {
        card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        setTimeout(() => {
          card.classList.add('sc-hidden');
          card.style.opacity = '';
          card.style.transform = '';
          card.style.transition = '';
        }, 260);
      }, i * 50);
    });

    setTimeout(() => {
      visible.forEach((card, i) => {
        card.classList.remove('sc-hidden');
        card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
        setTimeout(() => {
          card.style.opacity = '';
          card.style.transform = '';
          card.style.transition = '';
        }, 400);
      });
    }, toHide.length * 50 + 50);
  }

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selected = filter.dataset.filter;
      filters.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      filter.classList.add('active');
      filter.setAttribute('aria-selected', 'true');

      if (prefersReduced) {
        cards.forEach((card) => {
          const match = selected === 'all' || card.dataset.category === selected;
          card.classList.toggle('sc-hidden', !match);
        });
      } else {
        animateFilter(selected);
      }
    });
  });

  /* ─── Certificate Cards Entrance ─── */

  const certCards = document.querySelectorAll('.cert-card');
  const sectionEl = document.getElementById('skills');

  function revealCerts() {
    certCards.forEach((card, i) => {
      setTimeout(() => card.classList.add('is-visible'), i * 80);
    });
  }

  if (prefersReduced) {
    certCards.forEach((card) => card.classList.add('is-visible'));
  } else if (certCards.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealCerts();
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    sectionObserver.observe(sectionEl);
  }

  initAutoplayStrip({
    strip: document.querySelector('.sc-certs'),
    cardSelector: '.cert-card',
  });

  /* ─── Skill Cards Entrance ─── */

  if (prefersReduced) {
    cards.forEach((card) => card.classList.add('is-visible'));
  } else {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach((card) => cardObserver.observe(card));
  }
}