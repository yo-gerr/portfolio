# Roger Cabaylo Portfolio

A modern, modular one-page portfolio website built with plain HTML, CSS, and JavaScript. The site is designed to be easy to maintain, extend, and customize while keeping the content structured by section.

## Overview

This portfolio showcases:
- professional background in IT and software development
- experience in system administration, support, and mobile development
- academic and certification highlights
- a contact section for opportunities and collaborations

The site is intended for recruiters, clients, and collaborators who want a quick overview of technical capabilities and professional experience.

## Website Structure

The project uses a component-style structure for a static site:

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
│   ├── components/             # Navigation, hero, about, skills, contact behavior
│   ├── animations/             # Reveal and motion helpers
│   └── utils/                  # Shared helper functions
├── assets/                     # Images, icons, and other static assets
├── favicon.svg                 # Site favicon
└── README.md                   # Project documentation
```

## Included Sections

### 1. Navigation
- Desktop navigation with animated links
- Bottom mobile-style navigation for smaller screens
- Active section highlighting while scrolling
- Smooth scrolling between sections

### 2. Hero Section
- Introduces the portfolio owner
- Highlights professional identity and current focus
- Includes primary calls to action for viewing work or contacting

### 3. About Section
- Summarizes background and interests
- Presents key professional experience in card-style blocks
- Includes milestone stats such as GPA, uptime, honors, and deployment improvement

### 4. Skills & Certifications
- Displays skill categories in interactive filter tabs
- Includes cards for programming, development tools, networking, hardware, and professional strengths
- Features a certification highlight card and recognition list
- Uses subtle reveal animations for a richer experience

### 5. Projects Section
- A dedicated section for featured work
- Currently structured as a placeholder area for future project cards and case studies

### 6. Contact Section
- Includes contact channels and a contact form
- Supports client-side validation for name, email, subject, and message
- Shows a status message after submission attempts

### 7. Footer
- Displays copyright information and social links

## Features

- Responsive layout for desktop and mobile screens
- Structured, reusable HTML sections for easier editing
- Layered CSS architecture for base, layout, and component styles
- Modular JavaScript with feature-based organization
- Animated reveal effects using Intersection Observer
- Smooth scrolling and section-aware navigation
- Interactive skills filter system
- Accessible form structure with live status messaging
- No build step required; it works as a static website

## Tech Stack

- HTML5 for semantic structure
- CSS3 with custom properties and modular import-based styling
- Vanilla JavaScript with ES modules
- Lightweight progressive enhancements such as Intersection Observer and form validation

## Getting Started

Because the page loads section HTML dynamically, it is best to preview it through a local web server instead of opening the file directly.

### Option 1: Python

```bash
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

### Option 2: Node.js

```bash
npx http-server -p 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

## Customization Guide

### Update site content
Edit the HTML files in the `sections/` folder to change:
- hero message and headline
- about summary and experience cards
- skills and certifications content
- project highlights
- contact details and form messaging

### Update styles
Modify files inside the `css/` folder to change:
- colors and spacing
- typography and layout
- button and card appearance
- animation timing and visual polish

### Update behavior
Edit JavaScript files in the `js/` folder to change:
- navigation behavior
- section reveal interactions
- skill filtering logic
- contact form validation messages

### Replace assets
Add or replace images in `assets/images/` and update the relevant HTML references.

## Notes

- The projects section is currently a placeholder and can be expanded with real portfolio items.
- The contact links and social links may need to be updated with real URLs before publishing.
- The contact form currently handles front-end validation and feedback; it does not yet submit data to a backend service.

## Browser Support

The site is designed for modern browsers with support for ES modules, CSS custom properties, and Intersection Observer.