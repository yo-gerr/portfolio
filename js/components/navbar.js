import { createElement, scrollToElement } from '../utils/helpers.js';

const SCROLL_CONFIG = {
  minDelay: 120,
  maxDelay: 900,
  delayMultiplier: 0.45,
  settleInterval: 150,
  settleExtraOffset: 600,
  maxSettleTotal: 1200,
  reducedFallbackDelay: 50,
  noTargetFallbackDelay: 250
};

const ACTIVE_LETTER_DELAY = 3000;
const NBSP = '\u00A0';

const navIcons = {
  '#hero': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  '#about': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
  '#projects': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
  '#skills-certifications': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>',
  '#contact': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1-2-2h14a2 2 0 0 1 2 2z"/></svg>'
};

const shortLabels = {
  Home: 'Home',
  About: 'About',
  Projects: 'Projects',
  'Skills & Certifications': 'Skills',
  Contact: 'Contact'
};

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills & Certifications', href: '#skills-certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
];

export function initializeNavigation() {
  const navMenu = document.querySelector('.nav-menu');
  const bottomNavMenu = document.querySelector('.bottom-nav-menu');
  if (!navMenu && !bottomNavMenu) return;

  if (navMenu) {
    function createAnimatedLabel(label) {
      const wrapper = document.createElement('span');
      wrapper.className = 'nav-label';
      const srText = document.createElement('span');
      srText.className = 'sr-only';
      srText.textContent = label;
      wrapper.appendChild(srText);

      Array.from(label).forEach((character, index) => {
        const letter = document.createElement('span');
        letter.className = 'nav-letter';
        letter.style.setProperty('--letter-index', index);
        letter.setAttribute('aria-hidden', 'true');
        letter.textContent = character === ' ' ? NBSP : character;
        wrapper.appendChild(letter);
      });

      return wrapper;
    }

    navItems.forEach((item) => {
      const li = createElement('li');
      const a = createElement('a', { attributes: { href: item.href } });
      a.appendChild(createAnimatedLabel(item.label));
      li.appendChild(a);
      navMenu.appendChild(li);
    });
  }

  if (bottomNavMenu) {
    navItems.forEach((item) => {
      const li = createElement('li');
      const a = createElement('a', { attributes: { href: item.href } });
      a.setAttribute('aria-label', item.label);

      const iconWrapper = document.createElement('span');
      iconWrapper.innerHTML = navIcons[item.href] || '';
      a.appendChild(iconWrapper.firstElementChild || iconWrapper);

      const labelEl = document.createElement('span');
      labelEl.className = 'bottom-nav-label';
      labelEl.setAttribute('aria-hidden', 'true');
      labelEl.textContent = shortLabels[item.label] || item.label;
      a.appendChild(labelEl);

      li.appendChild(a);
      bottomNavMenu.appendChild(li);
    });
  }
}

export function initializeSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) scrollToElement(target);
    });
  });
}

export function initializeActiveNavigation() {
  const sections = document.querySelectorAll('section[id]');
  const navbar = document.querySelector('.navbar');
  const activeLetterTimers = new WeakMap();

  function getAllNavLinks() {
    return document.querySelectorAll('.nav-menu a, .bottom-nav-menu a');
  }

  function updateActiveLink() {
    const navbarHeight = navbar && navbar.offsetHeight && getComputedStyle(navbar).display !== 'none' ? navbar.offsetHeight : 0;
    const viewportTop = navbarHeight;
    const viewportBottom = window.innerHeight;

    let activeId = '';
    let largestVisiblePx = 0;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const visibleTop = Math.max(rect.top, viewportTop);
      const visibleBottom = Math.min(rect.bottom, viewportBottom);
      const visiblePx = Math.max(0, visibleBottom - visibleTop);

      if (visiblePx > largestVisiblePx) {
        largestVisiblePx = visiblePx;
        activeId = section.id;
      }
    });

    getAllNavLinks().forEach((link) => {
      const href = link.getAttribute('href');
      const isActive = href === `#${activeId}`;
      const wasActive = link.classList.contains('active');
      const isDesktop = link.closest('.nav-menu') !== null;

      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }

      if (isDesktop) {
        const existingTimer = activeLetterTimers.get(link);
        if (existingTimer) {
          clearTimeout(existingTimer);
          activeLetterTimers.delete(link);
        }

        if (isActive) {
          if (!wasActive) link.classList.remove('active-letter-animate');
          const timerId = window.setTimeout(() => {
            if (link.classList.contains('active')) {
              link.classList.add('active-letter-animate');
            }
            activeLetterTimers.delete(link);
          }, ACTIVE_LETTER_DELAY);
          activeLetterTimers.set(link, timerId);
        } else {
          link.classList.remove('active-letter-animate');
        }
      }
    });
  }

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveLink();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateActiveLink);

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;

    if (prefersReduced) {
      setTimeout(updateActiveLink, SCROLL_CONFIG.reducedFallbackDelay);
      return;
    }

    const href = anchor.getAttribute('href');
    const target = document.querySelector(href);
    const navbarHeight = navbar && navbar.offsetHeight && getComputedStyle(navbar).display !== 'none' ? navbar.offsetHeight : 0;

    if (!target) {
      setTimeout(updateActiveLink, SCROLL_CONFIG.noTargetFallbackDelay);
      return;
    }

    const targetRect = target.getBoundingClientRect();
    const targetY = window.scrollY + targetRect.top - navbarHeight;
    const distance = Math.abs(targetY - window.scrollY);
    const delay = Math.max(SCROLL_CONFIG.minDelay, Math.min(SCROLL_CONFIG.maxDelay, Math.round(distance * SCROLL_CONFIG.delayMultiplier)));
    setTimeout(updateActiveLink, delay);

    let elapsed = 0;
    const settleTotal = Math.min(SCROLL_CONFIG.maxSettleTotal, delay + SCROLL_CONFIG.settleExtraOffset);
    const id = setInterval(() => {
      updateActiveLink();
      elapsed += SCROLL_CONFIG.settleInterval;
      if (elapsed >= settleTotal) clearInterval(id);
    }, SCROLL_CONFIG.settleInterval);
  });

  updateActiveLink();
}
