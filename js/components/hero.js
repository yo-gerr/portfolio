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

const HERO_FACTS_INTERVAL = 3200;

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

  /* ─── Hero Facts Rotator (moved from about, now in hero-proof white compartment) ─── */
  const heroTrack = document.getElementById('hero-facts-track');
  if (heroTrack) {
    const heroSlides = heroTrack.querySelectorAll('.hero-rotator-slide');
    const heroDotsContainer = document.getElementById('hero-facts-dots');
    const heroRotator = heroTrack.closest('.hero-rotator');
    let heroCurrent = 0;
    let heroInterval = null;

    function updateHeroDots(index) {
      const dots = heroDotsContainer ? heroDotsContainer.querySelectorAll('.hero-rotator-dot') : [];
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    }

    function buildHeroDots(count) {
      if (!heroDotsContainer) return;
      heroDotsContainer.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('span');
        dot.className = 'hero-rotator-dot' + (i === 0 ? ' is-active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Fact ' + (i + 1));
        dot.addEventListener('click', () => {
          if (heroSlides[heroCurrent]) heroSlides[heroCurrent].classList.remove('is-active');
          heroCurrent = i;
          heroSlides[heroCurrent].classList.add('is-active');
          updateHeroDots(heroCurrent);
          resetHeroRotator();
        });
        heroDotsContainer.appendChild(dot);
      }
    }

    function startHeroRotator() {
      if (heroInterval) clearInterval(heroInterval);
      if (prefersReduced) return;
      if (heroSlides.length <= 1) return;
      heroInterval = setInterval(() => {
        heroSlides[heroCurrent].classList.remove('is-active');
        heroCurrent = (heroCurrent + 1) % heroSlides.length;
        heroSlides[heroCurrent].classList.add('is-active');
        updateHeroDots(heroCurrent);
      }, HERO_FACTS_INTERVAL);
    }

    function stopHeroRotator() {
      if (heroInterval) {
        clearInterval(heroInterval);
        heroInterval = null;
      }
    }

    function resetHeroRotator() {
      stopHeroRotator();
      startHeroRotator();
    }

    if (heroSlides.length) {
      buildHeroDots(heroSlides.length);
      heroSlides.forEach((s, i) => s.classList.toggle('is-active', i === 0));
      updateHeroDots(0);
      startHeroRotator();

      if (heroRotator) {
        heroRotator.addEventListener('mouseenter', () => {
          stopHeroRotator();
          heroRotator.classList.add('is-paused');
        });
        heroRotator.addEventListener('mouseleave', () => {
          heroRotator.classList.remove('is-paused');
          startHeroRotator();
        });
        heroRotator.addEventListener('focusin', () => {
          stopHeroRotator();
          heroRotator.classList.add('is-paused');
        });
        heroRotator.addEventListener('focusout', () => {
          heroRotator.classList.remove('is-paused');
          startHeroRotator();
        });
      }
    }
  }
}