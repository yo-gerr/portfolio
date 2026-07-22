# Roger Cabaylo — Portfolio

Personal portfolio of Roger Cabaylo, an IT & Mobile Solutions Engineer. Built with vanilla HTML, CSS, and JavaScript as a modular static site — sections load dynamically via `fetch()` with no build step. Hosted on Firebase.

Showcases professional background in Android/Flutter development, IT operations, networking, system administration, and academic achievements.

<details>
<summary><strong>Features</strong></summary>

- **Dynamic section loading** — sequential `fetch()` + `insertAdjacentHTML`, no bundler required
- **Hero** — typewriter role rotator cycling through 6 IT roles, domain badges with staggered reveal, "Open for opportunities" pulsing badge
- **About** — split layout with intro stats (GPA 3.7, 4× Dean's Lister), quick facts rotator with progress dots, 3 experience cards with distinct accent colors, 8 achievement/certification cards with lightbox
- **Skills** — 6 filter-tab categories with animated stagger transitions, featured "Frameworks & Platforms" card spanning 2 columns, 4 Credly badges with verification links, "Continuous Learning" tag
- **Projects** — 4 project cards with alternating media/content layout, image carousels (17 VCRoad screenshots, 20 FDC work photos, 5 TapTapGo GIFs), auto-advance with hover pause and dot navigation, full-screen lightbox overlay
- **Contact** — floating-label form with client-side validation, GitHub and LinkedIn channel cards with hover-shift effect, availability indicator
- **Responsive** — desktop navigation with per-letter hover effects, bottom mobile nav bar with SVG icons
- **Dark mode** — automatic via `prefers-color-scheme`
- **Accessibility** — full `prefers-reduced-motion` support, `:focus-visible` rings, ARIA labels and roles throughout
- **Firebase hosting** — single-command deploy

</details>

<details>
<summary><strong>Technology Stack</strong></summary>

| Layer | Technology |
|---|---|
| **Markup** | HTML5 with semantic elements and JSON-LD structured data |
| **Styling** | CSS3 with custom properties, CSS Grid, Flexbox, `@keyframes` animations |
| **Logic** | Vanilla JavaScript (ES modules), Intersection Observer, `requestAnimationFrame` |
| **Hosting** | Firebase Hosting (`portfoliohub-89725` → `rogercabaylo.web.app`) |
| **Fonts** | Poppins via Google Fonts |

</details>

<details>
<summary><strong>Architecture</strong></summary>

```
index.html                  # Shell: loads sections via fetch(), fires custom event
├── sections/               # HTML partials (7 files)
├── css/
│   ├── main.css            # Entry point: @imports all partials
│   ├── base/               # Variables, reset, typography, utilities, animations
│   ├── layout/             # Section-specific styles
│   └── components/         # Reusable UI (buttons, cards)
├── js/
│   ├── main.js             # Bootloader — imports all component modules
│   ├── components/         # Per-section behavior
│   ├── animations/         # IntersectionObserver-based reveal
│   └── utils/              # Shared helpers (scroll, debounce)
└── assets/                 # Images, icons — served from Firebase, not in git
```

**Data flow:** `index.html` → sequential `fetch()` of sections → `portfolio:sections-loaded` custom event → `main.js` boots all component modules → each module queries its DOM, attaches IntersectionObservers, event listeners, and animation controllers.

</details>

<details>
<summary><strong>Installation</strong></summary>

```bash
# Clone
git clone https://github.com/yo-gerr/my-portfolio.git
cd my-portfolio

# Serve locally (no build step required)
python -m http.server 8000
# or
npx http-server -p 8000

# Open http://127.0.0.1:8000

# Deploy to Firebase
firebase deploy --only hosting:rogercabaylo
```

> **Note:** `assets/` is gitignored. For local development, copy assets manually or deploy first and reference the live URLs.

</details>

<details>
<summary><strong>Folder Structure</strong></summary>

```text
.
├── index.html                  # Shell entry point
├── 404.html                    # Firebase 404 page
├── firebase.json               # Firebase hosting configuration
├── .firebaserc                 # Firebase project aliases
├── .gitignore                  # Git ignore rules
├── .gitattributes              # Git attributes
│
├── sections/                   # HTML partials (loaded via fetch)
│   ├── navbar.html
│   ├── hero.html
│   ├── about.html
│   ├── skills.html
│   ├── projects.html
│   ├── contact.html
│   └── footer.html
│
├── css/
│   ├── main.css                # @import aggregator
│   ├── base/
│   │   ├── variables.css       # Design tokens (colors, spacing, typography)
│   │   ├── reset.css           # Normalize / box-sizing
│   │   ├── typography.css      # Type scale, headings, body text
│   │   ├── utilities.css       # Helper classes
│   │   └── animations.css      # @keyframes definitions
│   ├── layout/                 # Section-specific styles
│   │   ├── navbar.css
│   │   ├── hero.css
│   │   ├── about.css
│   │   ├── skills.css
│   │   ├── projects.css
│   │   ├── contact.css
│   │   └── footer.css
│   └── components/
│       ├── buttons.css
│       └── cards.css
│
├── js/
│   ├── main.js                 # Bootloader
│   ├── components/
│   │   ├── navbar.js           # Nav items, active detection, smooth scroll
│   │   ├── hero.js             # Role rotator typewriter
│   │   ├── about.js            # Count-up animation, facts rotator, card reveals
│   │   ├── skills.js           # Filter tabs, badge entrance animations
│   │   ├── projects.js         # Carousels, lightbox, card reveal animations
│   │   └── contact.js          # Form validation, channel cards
│   ├── animations/
│   │   └── reveal.js           # IntersectionObserver-based reveal trigger
│   └── utils/
│       └── helpers.js          # scrollToElement, debounce
│
└── assets/                     # Gitignored — deployed separately via Firebase
    ├── images/                 # Headshot, project screenshots, work photos
    ├── icons/badges/           # Credly badge PNGs
    └── fonts/                  # (empty)
```

</details>

<details>
<summary><strong>Future Improvements</strong></summary>

- Replace `assets/` with Firebase Storage or a CDN for asset independence from git
- Add a blog or writing section
- Connect the contact form to a backend (Firebase Functions + email service)
- Add CSS minification and JS bundling via a lightweight build script
- Unit or E2E tests for carousel, lightbox, and filter logic
- i18n support (Filipino/English toggle)

</details>

## License

All Rights Reserved. &copy; 2026 Roger Cabaylo.

This project and its contents — including design, code, images, and documentation — are the intellectual property of Roger Cabaylo. You may view and reference the code for inspiration, but you may not copy, redistribute, or use any portion of this project for commercial or personal purposes without explicit written permission.
