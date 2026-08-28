import { initializeTheme } from './components/theme.js';
import { initializeNavigation, initializeSmoothScroll, initializeActiveNavigation } from './components/navbar.js';
import { initializeHero } from './components/hero.js';
import { initializeAboutAnimations } from './components/about.js';
import { initializeSkillsSection } from './components/skills.js';
import { initializeContactSection } from './components/contact.js';
import { initializeProjectsSection } from './components/projects.js';
import { initializeRevealObserver } from './animations/reveal.js';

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