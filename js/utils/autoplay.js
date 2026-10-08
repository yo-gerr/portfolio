const STRIP_AUTOPLAY_MS = 4000;

export function initAutoplayStrip({ strip, cardSelector, intervalMs = STRIP_AUTOPLAY_MS }) {
  if (!strip) return;
  // Autoplay is motion: never run it for reduced-motion users.
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let timer = null;
  let activeIndex = 0;
  let ticking = false;

  const cards = () => Array.from(strip.querySelectorAll(cardSelector));

  function setActive(index) {
    const list = cards();
    if (!list.length) return;
    activeIndex = ((index % list.length) + list.length) % list.length;
    list.forEach((card, i) => card.classList.toggle('is-active', i === activeIndex));
  }

  function scrollToCard(index, behavior = 'smooth') {
    const list = cards();
    const card = list[index];
    if (!card) return;
    strip.scrollTo({ left: card.offsetLeft - strip.offsetLeft, behavior });
  }

  function goNext() {
    // Don't steal the strip while its image is open in the lightbox.
    if (document.querySelector('.project-lightbox--open')) return;
    const list = cards();
    if (list.length < 2) return;
    const next = (activeIndex + 1) % list.length;
    setActive(next);
    scrollToCard(next);
  }

  // Manual swipe / keyboard arrows move the highlight too.
  function syncActiveToScroll() {
    ticking = false;
    const list = cards();
    if (!list.length) return;
    const viewLeft = strip.scrollLeft;
    const viewRight = viewLeft + strip.clientWidth;
    let best = 0;
    let bestVisible = -1;
    list.forEach((card, i) => {
      const left = card.offsetLeft - strip.offsetLeft;
      const right = left + card.getBoundingClientRect().width;
      const visible = Math.max(0, Math.min(right, viewRight) - Math.max(left, viewLeft));
      if (visible > bestVisible) {
        bestVisible = visible;
        best = i;
      }
    });
    if (best !== activeIndex) setActive(best);
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(syncActiveToScroll);
    }
  }

  function start() {
    if (!timer) timer = setInterval(goNext, intervalMs);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  start();
  setActive(0);
  strip.addEventListener('scroll', onScroll, { passive: true });
  strip.addEventListener('mouseenter', stop);
  strip.addEventListener('mouseleave', start);
  strip.addEventListener('focusin', stop);
  strip.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  // Zero work while the strip is offscreen.
  const visibility = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) start();
      else stop();
    });
  });
  visibility.observe(strip);
}
