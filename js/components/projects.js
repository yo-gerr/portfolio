function initCarousel(el) {
  const track = el.querySelector('.project-carousel-track');
  const slides = track.querySelectorAll('.project-carousel-slide');
  const prevBtn = el.querySelector('.project-carousel-btn--prev');
  const nextBtn = el.querySelector('.project-carousel-btn--next');
  const dotsContainer = el.querySelector('.project-carousel-dots');
  const count = slides.length;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let interval = null;

  for (let i = 0; i < count; i++) {
    const dot = document.createElement('button');
    dot.className = 'project-carousel-dot' + (i === 0 ? ' project-carousel-dot--active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dotsContainer.appendChild(dot);
    dot.addEventListener('click', () => { goTo(i); resetTimer(); });
  }

  function goTo(index) {
    current = (index + count) % count;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    slides.forEach((s, i) => s.setAttribute('aria-hidden', i !== current));
    const dots = dotsContainer.children;
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('project-carousel-dot--active', i === current);
    }
  }

  function startTimer() {
    if (prefersReduced) return;
    if (interval) clearInterval(interval);
    interval = setInterval(() => goTo(current + 1), 4000);
  }

  function stopTimer() {
    if (interval) { clearInterval(interval); interval = null; }
  }

  function resetTimer() { stopTimer(); startTimer(); }

  if (!prefersReduced) startTimer();

  el.addEventListener('mouseenter', stopTimer);
  el.addEventListener('mouseleave', startTimer);
  el.addEventListener('focusin', stopTimer);
  el.addEventListener('focusout', startTimer);

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });
}

export function initializeProjectsSection() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cards = document.querySelectorAll('.project-card[data-reveal]');
  if (cards.length) {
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
      }, { threshold: 0.15 });

      cards.forEach((card) => cardObserver.observe(card));
    }
  }

  document.querySelectorAll('[data-carousel]').forEach(initCarousel);

  const lbImages = document.querySelectorAll('[data-lightbox]');
  if (!lbImages.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'project-lightbox';
  lightbox.innerHTML = [
    '<div class="project-lightbox-backdrop"></div>',
    '<button class="project-lightbox-close" aria-label="Close">&times;</button>',
    '<img class="project-lightbox-img" src="" alt="" />',
  ].join('');
  document.body.appendChild(lightbox);

  const backdrop = lightbox.querySelector('.project-lightbox-backdrop');
  const closeBtn = lightbox.querySelector('.project-lightbox-close');
  const lbImg = lightbox.querySelector('.project-lightbox-img');

  function open(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt;
    lightbox.classList.add('project-lightbox--open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    lightbox.classList.remove('project-lightbox--open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  lbImages.forEach((img) => {
    img.addEventListener('click', () => open(img.src, img.alt));
  });

  document.querySelectorAll('.achievement-card, .cert-card').forEach((card) => {
    card.setAttribute('role', 'button');
    card.setAttribute(
      'aria-label',
      card.classList.contains('cert-card') ? 'Open certificate image' : 'Open achievement image'
    );
    card.tabIndex = 0;
    card.addEventListener('click', (event) => {
      if (event.target.closest('[data-lightbox]')) return;
      const image = card.querySelector('[data-lightbox]');
      if (image) open(image.src, image.alt);
    });
    card.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      const image = card.querySelector('[data-lightbox]');
      if (image) open(image.src, image.alt);
    });
  });

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('project-lightbox--open')) {
      close();
    }
  });
}