const ROLES = [
  'Mobile Solutions',
  'Software Development',
  'Game Development',
  'Cybersecurity',
  'Networking & Infrastructure',
  'IT Support & Operations'
];

const TYPE_CONFIG = {
  typeSpeed: 70,
  deleteSpeed: 35,
  pauseAfterType: 2200,
  pauseAfterDelete: 400
};

export function initializeHero() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');

  if (!hero) return;

  if (prefersReduced) {
    hero.classList.add('is-loaded');
    return;
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => hero.classList.add('is-loaded'));
  });

  const roleEl = document.getElementById('hero-role-text');
  if (!roleEl) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let timeoutId = null;

  function typeCycle() {
    const currentRole = ROLES[roleIndex];

    if (isDeleting) {
      charIndex--;
      roleEl.textContent = currentRole.substring(0, charIndex);
    } else {
      charIndex++;
      roleEl.textContent = currentRole.substring(0, charIndex);
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      timeoutId = setTimeout(typeCycle, TYPE_CONFIG.pauseAfterType);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      timeoutId = setTimeout(typeCycle, TYPE_CONFIG.pauseAfterDelete);
      return;
    }

    const speed = isDeleting ? TYPE_CONFIG.deleteSpeed : TYPE_CONFIG.typeSpeed;
    timeoutId = setTimeout(typeCycle, speed);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        roleEl.textContent = ROLES[0];
        setTimeout(typeCycle, 600);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(roleEl);
}
