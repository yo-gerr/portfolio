export function createElement(tag, config = {}) {
  const element = document.createElement(tag);

  if (config.class) {
    element.className = config.class;
  }

  if (config.text) {
    element.textContent = config.text;
  }

  if (config.html) {
    element.innerHTML = config.html;
  }

  if (config.attributes) {
    Object.entries(config.attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
  }

  return element;
}

export function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function getNavbarHeight() {
  const navbar = document.querySelector('.navbar');
  if (!navbar || getComputedStyle(navbar).display === 'none') return 0;
  return navbar.offsetHeight || 0;
}

function targetTop(element) {
  return element.getBoundingClientRect().top + window.scrollY - getNavbarHeight() - 12;
}

// Landing accuracy config: layout can shift mid-scroll (content-visibility
// render, lazy images, webfont swaps), so the first jump is verified and
// corrected instead of fire-and-forget.
const LANDING_CONFIG = {
  driftTolerancePx: 8,
  maxCorrections: 2,
  settleBaseMs: 350,
  settlePerPxMs: 0.45,
  settleMaxMs: 1400,
  correctionWaitMs: 600
};

function waitForScrollSettled(timeoutMs) {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        resolve();
      }
    };
    // Native end-of-scroll signal where available; timeout fallback otherwise.
    if ('onscrollend' in window) {
      window.addEventListener('scrollend', finish, { once: true });
      setTimeout(finish, timeoutMs + 400);
    } else {
      setTimeout(finish, timeoutMs);
    }
  });
}

export async function scrollToElement(element, options = {}) {
  if (!element || !element.isConnected) return false;
  const { updateHash = true, moveFocus = true } = options;
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth';

  const jump = () => {
    const top = Math.max(targetTop(element), 0);
    window.scrollTo({ top, behavior });
    return top;
  };

  const startY = window.scrollY;
  const firstTop = jump();
  const distance = Math.abs(firstTop - startY);
  const settleMs = Math.min(
    LANDING_CONFIG.settleMaxMs,
    LANDING_CONFIG.settleBaseMs + Math.round(distance * LANDING_CONFIG.settlePerPxMs)
  );
  await waitForScrollSettled(settleMs);

  // Settle-correction: re-measure and nudge when late layout shifts moved
  // the target (tolerance + cap prevent correction loops).
  let corrections = 0;
  while (corrections < LANDING_CONFIG.maxCorrections) {
    const drift = targetTop(element) - window.scrollY;
    if (Math.abs(drift) <= LANDING_CONFIG.driftTolerancePx) break;
    corrections += 1;
    window.scrollTo({ top: Math.max(window.scrollY + drift, 0), behavior });
    await waitForScrollSettled(LANDING_CONFIG.correctionWaitMs);
  }

  // Deep-linkable URL without triggering a native jump.
  if (updateHash && element.id) {
    try {
      history.pushState(null, '', `#${element.id}`);
    } catch (e) {
      /* storage-restricted contexts: URL sync is best-effort */
    }
  }

  // Screen-reader / keyboard users land *in* the section, not at the nav.
  if (moveFocus) {
    if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1');
    try {
      element.focus({ preventScroll: true });
    } catch (e) {
      /* focus is best-effort */
    }
  }
  return true;
}