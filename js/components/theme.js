export function initializeTheme() {
  const STORAGE_KEY = 'theme';
  const html = document.documentElement;

  function getTheme() {
    return html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist = true) {
    html.setAttribute('data-theme', theme);
    html.style.colorScheme = theme;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {}
    }
    // Update all toggles
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.title = isDark ? 'Switch to light' : 'Switch to dark';
    });
    // Update meta theme-color
    const metaLight = document.querySelector('meta[name="theme-color"][media*="light"]');
    const metaDark = document.querySelector('meta[name="theme-color"][media*="dark"]');
    if (metaLight && metaDark) {
      // keep both, browser picks, but also set generic
      let generic = document.querySelector('meta[name="theme-color"]:not([media])');
      if (!generic) {
        generic = document.createElement('meta');
        generic.name = 'theme-color';
        document.head.appendChild(generic);
      }
      generic.content = theme === 'dark' ? '#111111' : '#FFFBF0';
    }
  }

  function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  }

  // Initialize from already-set attribute (by inline script) or storage
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      applyTheme(stored, false);
    } else {
      applyTheme(getTheme() || 'light', false);
    }
  } catch (e) {
    applyTheme(getTheme() || 'light', false);
  }

  // Delegate click for dynamically loaded navbar
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.theme-toggle');
    if (btn) {
      e.preventDefault();
      toggleTheme();
    }
  });

  // Keyboard support is native for button
}
