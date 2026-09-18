import { createElement, scrollToElement } from '../utils/helpers.js';

const ACTIVE_LETTER_DELAY = 3000;
const NBSP = '\u00A0';

// Active-section observer tuning: the top rootMargin tracks the navbar so a
// section counts as "current" once it clears the bar; the bottom margin
// restricts the contest to the upper viewport, matching the old
// largest-visible-area rule without per-frame rect math.
const OBSERVER_BOTTOM_MARGIN = '-55%';
const OBSERVER_THRESHOLDS = [0, 0.1, 0.25, 0.5, 0.75, 1];
const RESIZE_DEBOUNCE_MS = 150;

const navIcons = {
  '#hero': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  '#about': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
  '#projects': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
  '#skills': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>',
  '#contact': '<svg class="bottom-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1-2-2h14a2 2 0 0 1 2 2z"/></svg>'
};

const shortLabels = {
  Home: 'Home',
  About: 'About',
  Projects: 'Work',
  Skills: 'Skills',
  Contact: 'Contact',
  Work: 'Work'
};

// Single source of truth for section navigation: add `{ label, href }` here
// (plus an icon in `navIcons` for the mobile bar) and both menus, smooth
// scrolling, active tracking, and deep links pick it up with no other changes.
const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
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
  // Delegated so anchors injected after init scroll too.
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    scrollToElement(target);
  });
}

function getNavbarHeight() {
  const navbar = document.querySelector('.navbar');
  if (!navbar || getComputedStyle(navbar).display === 'none') return 0;
  return navbar.offsetHeight || 0;
}

export function initializeActiveNavigation() {
  const activeLetterTimers = new WeakMap();

  function getAllNavLinks() {
    return document.querySelectorAll('.nav-menu a, .bottom-nav-menu a');
  }

  function setActiveLink(activeId) {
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

  // Preferred path: one observer, zero scroll-time rect math. Ratios are
  // tracked across callbacks so the most-visible section wins, preserving
  // the previous largest-visible-area semantics.
  function observeWithIntersectionObserver() {
    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let activeId = '';
        let best = 0;
        ratios.forEach((ratio, id) => {
          if (ratio > best) {
            best = ratio;
            activeId = id;
          }
        });
        if (activeId) setActiveLink(activeId);
      },
      {
        rootMargin: `-${getNavbarHeight()}px 0px ${OBSERVER_BOTTOM_MARGIN} 0px`,
        threshold: OBSERVER_THRESHOLDS
      }
    );
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return observer;
  }

  // Fallback path for engines without IntersectionObserver: rAF-throttled
  // largest-visible-area measurement (the previous behavior, compacted).
  function observeWithScrollListener() {
    const sections = document.querySelectorAll('section[id]');
    let ticking = false;
    const measure = () => {
      ticking = false;
      const viewportTop = getNavbarHeight();
      const viewportBottom = window.innerHeight;
      let activeId = '';
      let largestVisiblePx = 0;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const visiblePx = Math.max(
          0,
          Math.min(rect.bottom, viewportBottom) - Math.max(rect.top, viewportTop)
        );
        if (visiblePx > largestVisiblePx) {
          largestVisiblePx = visiblePx;
          activeId = section.id;
        }
      });
      if (activeId) setActiveLink(activeId);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(measure);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return {
      disconnect() {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', measure);
      }
    };
  }

  let observer =
    'IntersectionObserver' in window ? observeWithIntersectionObserver() : observeWithScrollListener();

  // Navbar height changes across breakpoints: rebuild the observer's
  // rootMargin (debounced) so the active band stays aligned with the bar.
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (observer && typeof observer.disconnect === 'function') observer.disconnect();
      observer =
        'IntersectionObserver' in window
          ? observeWithIntersectionObserver()
          : observeWithScrollListener();
    }, RESIZE_DEBOUNCE_MS);
  });

  // Back/forward across pushState hashes re-lands without a new entry.
  window.addEventListener('popstate', () => {
    const hash = window.location.hash;
    if (hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (target) scrollToElement(target, { updateHash: false });
  });
}