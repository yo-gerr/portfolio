# Roger Cabaylo - Portfolio

Personal portfolio for Roger Cabaylo, an IT and Mobile Solutions Engineer. The site presents experience, skills, verified credentials, selected projects, and contact links in a modular static site built with vanilla HTML, CSS, and JavaScript.

Live site: [rogercabaylo.web.app](https://rogercabaylo.web.app)

## Features

- Modular section loading for the navbar, hero, about, skills, projects, contact, and footer sections
- Hero role rotator, staggered reveal animations, opportunity status, domain badges, and rotating quick facts
- Hanko seal stamp brand mark (`RC` monogram) in the hero and footer, with tokenized sizing and a stamped hover interaction that respects reduced motion
- About section with professional experience cards and an auto-playing achievements filmstrip for milestones and professional recognition — Civil Service eligibility, Dean's Lister honors, scholarships, awards, and future professional certifications (e.g. CCNA) — shown as lightbox-viewable certificates
- Skills section with six filter categories, six skill cards, a featured Flutter and Firebase specialization, and an auto-playing strip of upskilling completion certificates — Cisco Networking Academy, TESDA Online Program, and IBM SkillsBuild — presented as platform-tagged tiles that open in the image lightbox
- Projects section featuring VCRoad, FDC OS deployment, and TapTapGo
- Project image carousels with autoplay, previous/next controls, dot navigation, hover/focus pause, and reduced-motion support
- Image lightbox for project, achievement, and certificate media
- Contact links for GitHub and LinkedIn, plus a Firestore-backed contact form
- Private Firestore contact inbox at `admin.html`, protected by Firebase Email/Password Authentication
- Custom themed `404.html` recovery page with portfolio navigation and theme toggle
- Five-minute submission cooldown and five successful submissions per browser per day
- Responsive 12-column bento layout that becomes single-column on smaller screens
- Desktop navigation with active-section detection and a fixed mobile bottom navigation bar with Home, About, Skills, Work, Contact, and theme controls
- Responsive navigation reserves space for the mobile bar, including device safe-area insets, so content remains accessible above it
- Manual light/dark theme toggle persisted with `localStorage`, with a `prefers-color-scheme` fallback and single-tap mobile support
- Semantic HTML, JSON-LD metadata, focus-visible styles, ARIA labels, live status regions, lazy-loaded images, reduced-motion support, and color tokens tuned for WCAG AA contrast in both themes
- Firebase Hosting deployment with no build step

## Design System

The interface uses a **neo-brutalist, neo-pop** visual direction: flat high-contrast surfaces, thick black borders, offset shadows, bento-grid composition, and patterned backgrounds. The palette deliberately combines a warm neutral base with bright pop accents:

| Token | Light theme | Dark theme |
|---|---|---|
| Background | `#FFFBF0` | `#111111` |
| Surface | `#FFFFFF` | `#1E1E1E` |
| Primary ink | `#111111` | `#F2EFEA` |
| Accent | `#E89A1E` | `#FFE600` |
| Accent text | `#B45309` | `#FFE600` |
| Error | `#C6003C` | `#FF3B5C` |
| Success | `#007A55` | `#2EE6A6` |
| Yellow | `#FFE600` | `#FFE600` |
| Pink | `#E0284A` | `#E0284A` |
| Blue | `#2B5BFF` | `#3B4FD8` |
| Mint | `#0AE8A8` | `#0AE8A8` |
| Orange | `#FF6B00` | `#FF6B00` |

Typography uses Outfit for display headings, Karla for body copy, and IBM Plex Mono for metadata and technical labels. Design tokens, color themes, spacing, radii, shadows, and background patterns are defined in `css/base/variables.css`.

Pop accent colors (yellow, pink, blue, mint, orange) are intentionally identical in both themes by design. Their panels keep fixed `#111111` outlines and panel-matched text so nothing resolves to white-on-bright in dark mode, while neutral surface cards carry the inverted white outlines. Body text and accent text are tuned to meet WCAG AA contrast (4.5:1) in both themes.

## Architecture

```text
index.html                  # Public static shell, metadata, and section loader
404.html                   # Branded missing-route recovery page
admin.html                 # Private contact inbox entry point
firebase.json              # Firebase Hosting and Firestore deployment configuration
firestore.rules            # Firestore authorization and field validation rules
firestore.indexes.json     # Firestore composite index configuration (schema scaffold)
├── sections/               # HTML partials injected into shell containers
├── css/
│   ├── main.css            # CSS entry point; imports all partials
│   ├── base/               # Variables, reset, typography, utilities, animations
│   ├── layout/             # Section-specific responsive styles
│   └── components/         # Shared buttons, cards, and admin layout
├── js/
│   ├── main.js             # Component bootloader
│   ├── firebase.js         # Firebase Web SDK initialization
│   ├── components/         # Navbar, theme, hero, about, skills, projects, contact, admin
│   ├── animations/         # IntersectionObserver reveal behavior
│   └── utils/               # Shared helper functions
└── assets/                 # Images, certificates, and project media
```

### Runtime flow

1. An inline script applies the saved theme before the page renders.
2. `index.html` requests the seven HTML partials in parallel with `Promise.all()`.
3. Loaded markup is inserted into `#navbar-root`, `#page-sections`, and `#footer-root`.
4. The shell dispatches `portfolio:sections-loaded`.
5. `js/main.js` initializes navigation, theme controls, section interactions, carousels, lightbox behavior, and reveal observers once.
6. The public contact component validates and writes submissions to Firestore. `admin.html` separately authenticates the owner and reads the inbox.

The desktop navigation is used above 768px. At 768px and below, it is replaced by a fixed bottom navigation bar and the page adds matching bottom padding for touch access and safe-area insets.

## UI/UX and Layout

The site uses a responsive 12-column bento layout on desktop and a single-column flow on smaller screens. Sections are organized for scanning: a role-focused hero, professional background, filtered skills, project evidence, and a direct contact workflow.

The visual language is intentionally neo-brutalist and neo-pop: high-contrast flat surfaces, strong borders, offset shadows, compact technical labels, colorful section accents, and patterned backgrounds. Buttons and controls have visible focus states, touch-friendly dimensions, and predictable hover behavior. Navigation becomes a fixed mobile bottom bar with safe-area padding. The contact form exposes inline validation and live status feedback, while the admin inbox provides loading, empty, error, sign-in, sign-out, refresh, and archive states.

The custom 404 page keeps the same brand mark, typography, colors, pattern, theme persistence, and recovery actions as the main site. It is standalone so it remains useful even when other application assets or JavaScript modules cannot be loaded.

## Project Media

The current portfolio includes:

- **VCRoad** - 17 screenshots
- **FDC OS deployment** - 20 work photos
- **TapTapGo Delivery Rider** - 5 animated GIFs (filenames predate the 10-level build; card alt text describes current tap-to-turn delivery gameplay)

The repository ignores `assets/`, `resume.pdf`, `favicon.svg`, `project/Build/`, and `project/StreamingAssets/`. A complete local preview therefore requires those files to be restored in their expected paths. Firebase Hosting serves the project root (`public: "."`), so those files must be present when deploying.

### TapTapGo play page restore

The play page source (`project/taptapgodelivery.html`, `.css`, `.js`) and `project/taptapgo-assets/` are versioned. The Unity WebGL build output and demo video are not — restore them locally:

- `project/Build/` — build the game for WebGL (Build Profiles → `webbuild`) and copy the output here.
- `project/StreamingAssets/` — copy `demo-ttd.mp4` from the game project's `StreamingAssets` folder.

Without them, the play page loads but reports its built-in "BUILD NOT FOUND" status, and the demo dialog reports the video as unavailable.

## Local Development

This is a static site and does not require a package manager or build tool. Because the page loads HTML partials with `fetch()`, use a local HTTP server instead of opening `index.html` directly.

```bash
git clone https://github.com/yo-gerr/portfolio.git
cd portfolio

# Restore assets/, resume.pdf, and favicon.svg if they are not included locally.

python -m http.server 8000
# or: npx http-server -p 8000
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in a browser.

## Deployment

The Firebase target is `rogercabaylo`, mapped to the `portfoliohub-89725` project. After installing and authenticating with the Firebase CLI, deploy the hosting site with:

```bash
firebase.cmd deploy --only firestore:rules,hosting:rogercabaylo --project portfoliohub-89725
```

## Firebase Contact Inbox Setup

The contact form writes to the `contactSubmissions` Firestore collection. The public site cannot read, update, or delete those documents. The separate `admin.html` page uses Firebase Email/Password Authentication and Firestore rules to limit inbox access to one Firebase Auth user.

Before deploying:

1. In Firebase Console for project `portfoliohub-89725`, create a Web App and enable Firestore.
2. Enable Email/Password under Authentication > Sign-in method and add your hosting domain under Authentication > Settings > Authorized domains.
3. Copy the Web App configuration into `js/firebase.js`, replacing each `REPLACE_...` value.
4. Create your single admin user under Authentication > Users, copy its Firebase Auth UID, and replace `REPLACE_WITH_YOUR_FIREBASE_AUTH_UID` in `firestore.rules`.
5. Deploy the rules and hosting with `firebase.cmd deploy --only firestore:rules,hosting:rogercabaylo --project portfoliohub-89725` on Windows, or `firebase deploy --only firestore:rules,hosting:rogercabaylo --project portfoliohub-89725` on other platforms.

The form applies a five-minute cooldown and a five-successful-submissions-per-day limit using browser storage. These limits deter accidental repeat submissions but can be bypassed by clearing storage or using another browser. Strict public abuse prevention requires a trusted backend such as a Cloud Function; Firestore rules cannot count submissions by IP or enforce time windows. The Firebase Web App configuration is safe to expose in browser code; never put service-account credentials or private keys in this repository. Client-side validation improves the experience, but Firestore rules enforce the actual data limits and authorization.

## Security Model

- Firestore permits public creation only for documents with the expected fields, string types, allowed lengths, `new` status, and a server timestamp.
- Public clients cannot read, update, or delete contact submissions.
- Only the configured Firebase Auth UID can read submissions or change their status between `new` and `archived`.
- The admin page has no public signup or password-reset UI and is marked `noindex, nofollow`.
- Submission text is rendered with `textContent`, not HTML injection, in the admin inbox.
- Browser-side rate limits are convenience and abuse-friction controls, not authoritative security controls.
- No service-account credentials, private keys, or administrator tokens belong in the frontend repository.

## Planned Improvements

- Add optional email notifications through a trusted Firebase Function
- Add focused automated tests for carousels, lightbox behavior, filters, and theme persistence
- Improve keyboard interaction for image lightboxes and carousel controls
- Add optional Filipino/English content support
- Add a lightweight production optimization step if deployment size requires it

## License

All Rights Reserved. Copyright 2026 Roger Cabaylo.

This project and its contents, including design, code, images, and documentation, are the intellectual property of Roger Cabaylo. You may view and reference the code for inspiration, but you may not copy, redistribute, or use any portion of this project for commercial or personal purposes without explicit written permission.
