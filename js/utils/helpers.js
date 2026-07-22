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

export function scrollToElement(element) {
  if (!element) return;
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
}
