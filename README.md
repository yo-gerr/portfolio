# Roger Cabaylo Portfolio

A modern, modular one-page portfolio website built with plain HTML, CSS, and JavaScript. Sections are loaded dynamically via `fetch()` into a single shell, keeping the codebase organized without a build step.

## Overview

This portfolio showcases:
- professional background in IT and software development
- experience in system administration, support, and mobile development
- academic and certification highlights
- a contact section for opportunities and collaborations

## Website Structure

```text
.
├── index.html                  # Main entry page that loads section partials
├── sections/                   # Reusable HTML section templates
│   ├── navbar.html
│   ├── hero.html
│   ├── about.html
│   ├── skills.html
│   ├── projects.html
│   ├── contact.html
│   └── footer.html
├── css/                        # Styles organized by responsibility
│   ├── main.css                # Main stylesheet entry point
│   ├── base/                   # Variables, reset, typography, utilities, animations
│   ├── layout/                 # Section-specific layout styles
│   └── components/             # Reusable UI component styles
├── js/                         # JavaScript organized by feature
│   ├── main.js                 # Bootstrap entry point
│   ├── components/             # Section-specific behavior (navbar, hero, about, skills, projects, contact)
│   ├── animations/             # Reveal and motion helpers
│   └── utils/                  # Shared helper functions
├── assets/                     # Images, icons, resume PDF, and other static assets
├── favicon.svg                 # Site favicon
└── README.md                   # Project documentation
```

## Included Sections

### 1. Navigation
- Desktop horizontal navbar (fixed top) with animated per-letter hover effects
- Bottom mobile-style navigation with SVG icons and short labels
- Active section detection via visible-pixel comparison (rAF-throttled)
- Smooth scrolling via `element.scrollIntoView()`

### 2. Hero Section
- Kicker row with "IT Professional" label and "Open for opportunities" badge (pulsing green dot)
- Name title, subtitle, and typewriter-style role rotator cycling through 6 IT roles
- Value proposition paragraph and 6 domain badges (Mobile, Software, Game Dev, Cybersecurity, Networking, IT Support)
- CTA buttons: "View Projects" (scrolls to `#projects`) and "Download Resume" (local `resume.pdf`)
- Highlights list: ISO 25010 Validated Capstone, Civil Service Professional, Dean's Lister x4
- Background SVG visual with radial gradient accent
- Staggered `slideFade` entrance via CSS `--reveal-order` custom property

### 3. About Section
- Split layout: bio + quick facts rotator on the left, tech-stack visual on the right (hidden on tablet/mobile)
- **Quick facts rotator**: 6 slides cycling every 3200ms with progress dots, hover/focus pause, `.is-paused` class, reduced-motion fallback
- **Intro stats strip**: GPA 3.7/4.0 and Dean's Lister 4x with scroll-triggered count-up animation
- **3 experience cards** with distinct accent colors (gold FDC, green PLV, blue VCRoad), staggered entrance via IntersectionObserver
- **8 achievement cards** with full-bleed background images, gradient-overlaid info panels, and colored category tags (Dean's List x4, Civil Service Professional, Kuya Win Scholar, People's Choice Award, Excellence in HCI)
- Descriptive alt text on all images; focus-visible rings on interactive cards

### 4. Skills Section
- **6 filter tabs** (All, Programming, Dev Tools, Networking, Hardware, Professional) with animated stagger transitions
- **Featured card**: Frameworks & Platforms spans 2 columns, gold left border, "Core Specialization" badge
- **6 skill category cards**: Programming Languages, Frameworks & Platforms, Development Tools, Networking, Hardware & Systems, Professional Strengths
- **Skill-item micro-interactions**: hover scale, color shift, padding expansion
- **4 Credly certification badges** in a horizontal strip with "Verified Badges" label, hover effects, external-link icon, staggered entrance animation
- Staggered card entrance via IntersectionObserver

### 5. Projects Section
- **4 project cards** in alternating layout (media-left/content-right, reversed on cards 2 and 4)
- **VCRoad** — Traffic Monitoring Platform (Flutter, Firebase, Google Maps API), **carousel** with 4 screenshots
- **FDC** — OS Deployment Optimization (Clonezilla, ERP), **carousel** with 4 work photos
- **PLV** — Faculty Evaluation System (System Administration), single SVG thumbnail
- **TapTapGo** — Mobile Endless Runner (Unity, C#), animated GIF preview
- **Carousel**: prev/next arrows (show on hover), clickable dots, auto-advance every 4 seconds, pauses on hover/focus
- **Lightbox**: click any image to view full-size overlay (close via button, backdrop, or Escape key)
- **Entrance animation**: staggered fade+slide via IntersectionObserver
- **Bottom CTA** — "Explore all projects on GitHub" pill button
- All cards share a fixed-height media area with uniform image sizing

### 6. Contact Section
- Contact channel cards (GitHub, LinkedIn) with hover-shift effect
- Availability indicator with pulsing green dot
- Contact form with floating labels, client-side validation, simulated submission with status feedback
- Staggered fade+slide entrance

### 7. Footer
- Copyright information and social links (GitHub, LinkedIn)

## Features

- Responsive layout for desktop and mobile screens
- Dynamic section loading via sequential `fetch()` + `insertAdjacentHTML`
- Layered CSS architecture (variables, reset, typography, utilities, animations, layout, components)
- Modular ES module JavaScript with feature-based organization
- Intersection Observer for scroll-triggered reveals, count-up animations, and carousel auto-advance
- Interactive skill category filter with animated stagger transitions
- Image carousels with auto-slide, hover pause, dot navigation, and lightbox
- Accessible contact form with live validation messaging
- Dark mode support via `prefers-color-scheme`
- Full `prefers-reduced-motion` support (every component respects it)
- No build step required; works as a static website

## Tech Stack

- HTML5 for semantic structure
- CSS3 with custom properties, CSS Grid, Flexbox, and keyframe animations
- Vanilla JavaScript (ES modules) with Intersection Observer
- Static file hosting — no framework or build tooling

## Getting Started

Because the page loads section HTML dynamically, preview it through a local web server.

### Option 1: Python

```bash
python -m http.server 8000
```

Then open `http://127.0.0.1:8000/`.

### Option 2: Node.js

```bash
npx http-server -p 8000
```

Then open `http://127.0.0.1:8000/`.

## Customization Guide

### Update site content
Edit HTML files in `sections/`:
- `hero.html` — headline, role rotator text, domain badges, CTA links
- `about.html` — bio, experience cards, achievement cards, quick facts
- `skills.html` — skill categories, filter tabs, credential badges
- `projects.html` — project cards, carousel images, metrics
- `contact.html` — contact details, form labels

### Update styles
Modify files in `css/`:
- `base/variables.css` — colors, spacing, fonts, container width
- `layout/` — section-specific layout and appearance
- `base/animations.css` — keyframe definitions, timing

### Update behavior
Edit JavaScript files in `js/components/`:
- `navbar.js` — nav items, scroll behavior, active detection
- `hero.js` — role rotator timing, type speed
- `about.js` — rotator interval, count-up animation
- `skills.js` — filter logic, badge entrance
- `projects.js` — carousel speed, lightbox behavior
- `contact.js` — validation rules, form messaging

### Replace assets
Add or replace images in `assets/images/` and update the corresponding HTML `src` attributes.

## Notes

- The contact form handles front-end validation and feedback; it does not submit data to a backend service.
- The navbar, hero, and section content are dynamically generated from JavaScript arrays where applicable.
- Certificate badge images are linked to public Credly verification pages.

## Browser Support

Designed for modern browsers with support for ES modules, CSS custom properties, CSS Grid, and Intersection Observer.