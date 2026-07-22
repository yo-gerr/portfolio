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

  /* ─── Badge Cards Entrance ─── */

  const badgeCards = document.querySelectorAll('.badge-card');
  const sectionEl = document.getElementById('skills');

  function revealBadges() {
    badgeCards.forEach((card, i) => {
      setTimeout(() => card.classList.add('badge-card--visible'), i * 80);
    });
  }

  if (prefersReduced) {
    badgeCards.forEach((card) => card.classList.add('badge-card--visible'));
  } else if (badgeCards.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealBadges();
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    sectionObserver.observe(sectionEl);
  }

  /* ─── Skill Cards Entrance ─── */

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
}
