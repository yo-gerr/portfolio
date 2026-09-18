import { initializeTheme } from './components/theme.js';
import { initializeNavigation, initializeSmoothScroll, initializeActiveNavigation } from './components/navbar.js';
import { initializeHero } from './components/hero.js';
import { initializeAboutAnimations } from './components/about.js';
import { initializeSkillsSection } from './components/skills.js';
import { initializeContactSection } from './components/contact.js';
import { initializeProjectsSection } from './components/projects.js';
import { initializeRevealObserver } from './animations/reveal.js';
import { scrollToElement } from './utils/helpers.js';

// Initialize theme immediately (before sections load) for light default + toggle
initializeTheme();

let initialized = false;

function initializePortfolio() {
  if (initialized) return;
  initialized = true;

  initializeNavigation();
  initializeSmoothScroll();
  initializeActiveNavigation();
  initializeHero();
  initializeAboutAnimations();
  initializeSkillsSection();
  initializeContactSection();
  initializeProjectsSection();
  initializeRevealObserver();

  // Deep links (e.g. index.html#contact) land after async sections mount.
  const hash = window.location.hash;
  if (hash.length > 1) {
    const target = document.getElementById(hash.slice(1));
    if (target) scrollToElement(target, { updateHash: false });
  }
}

function bootstrapPortfolio() {
  if (document.documentElement.dataset.sectionsLoaded === 'true') {
    initializePortfolio();
    return;
  }

  document.addEventListener('portfolio:sections-loaded', initializePortfolio, { once: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapPortfolio, { once: true });
} else {
  bootstrapPortfolio();
}