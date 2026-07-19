export function initializeSkillsSection() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const filters = document.querySelectorAll('.sc-filter');
  const cards = document.querySelectorAll('.sc-card');

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selected = filter.dataset.filter;
      filters.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      filter.classList.add('active');
      filter.setAttribute('aria-selected', 'true');

      cards.forEach((card) => {
        const match = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('sc-hidden', !match);
      });
    });
  });

  if (prefersReduced) {
    cards.forEach((card) => card.classList.add('sc-card--visible'));
  } else {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('sc-card--visible');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach((card) => cardObserver.observe(card));
  }

  const barFill = document.querySelector('.sc-cert-bar-fill');
  if (barFill) {
    if (prefersReduced) {
      barFill.classList.add('sc-bar-animated');
    } else {
      const barObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            barFill.classList.add('sc-bar-animated');
            barObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      barObserver.observe(barFill);
    }
  }
}
