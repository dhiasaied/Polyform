# UI/UX Concept Collection

> **Nine products, nine identities.** A curated collection of interactive UI/UX concepts, each designed as if for a different company, with its own palette, typography, components and interaction model.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![three.js](https://img.shields.io/badge/three.js-0.170.0-000000?logo=threedotjs&logoColor=white)
![No build step](https://img.shields.io/badge/build-none-191917)

---

## Table of Contents

1. [Overview](#overview)
2. [Project Objectives](#project-objectives)
3. [Features](#features)
4. [Technologies Used](#technologies-used)
5. [UI/UX Design](#uiux-design)
6. [Project Architecture](#project-architecture)
7. [Installation](#installation)
8. [Getting Started](#getting-started)
9. [Project Structure](#project-structure)
10. [Configuration](#configuration)
11. [Screenshots & Preview](#screenshots--preview)
12. [Video Presentation](#video-presentation)
13. [Performance & Optimization](#performance--optimization)
14. [Responsive Design](#responsive-design)
15. [Security](#security)
16. [Future Improvements](#future-improvements)
17. [Author](#author)
18. [License](#license)

---

## Overview

The **UI/UX Concept Collection** is a static website that brings nine product concepts together under a single home page. Each concept is a working, interactive prototype for a fictional company in a different industry, from hospital operations and fintech to agriculture, automotive and legal tech.

The site is written in plain HTML, CSS and JavaScript. It needs no build step, no framework and no server-side code, and it runs either from a local web server or by opening `index.html` directly from disk.

| # | Concept | Product | Sector | Highlights |
|---|---|---|---|---|
| 01 | **Pulsegrid** | Patient-flow command centre | Hospital operations | Interactive 3D ward floor plan, bed detail cards, discharge queue, transfer assignment, wall-display mode |
| 02 | **Qirsh** | Freelancer earnings wallet | Fintech | Multi-currency balances, live withdrawal calculator, identity checks, invoice builder with live preview, earnings chart |
| 03 | **Saqia** | Offline irrigation planner | AgriTech | Arabic (RTL) / English interface, 3D farm view, watering timer, spoken advice, co-op water quota |
| 04 | **Wayline OS** | EV in-car interface | Automotive HMI | 3D route view, day / night themes, driving and charging states, climate and quick controls |
| 05 | **Hearthline** | Family elder-care hub | CareTech | Family dashboard and simplified tablet view, medication tracking, shared tasks, hold-to-call-for-help |
| 06 | **Qaylula** | Heat-stress safety | Workplace safety | Live site map, crews ranked by risk, heat forecast chart, smartwatch screens, live incident feed |
| 07 | **Plinth** | Spatial design review | Architecture · visionOS | Orbitable 3D building model, annotations, facade materials with live cost, section and sun studies |
| 08 | **Clausewise** | Contract negotiation | LegalTech | Contract outline by risk, tracked and clean views, suggested clause wording, negotiation thread, signature pad |
| 09 | **Mendwell** | Accident claim companion | InsurTech | Step-by-step claim flow, tappable car damage diagram, guided photo capture, claim tracker, service blueprint |

> All company names, people and data in the concepts are fictional.

---

## Project Objectives

- **Showcase range.** Demonstrate how one designer can give each product a distinct, credible identity rather than reuse a single visual style.
- **Design for real contexts.** Shape every interface around its users and conditions: a charge nurse at a ward wall screen, a farmer offline in the field, a driver with seconds to glance, an elderly user who needs large, forgiving controls.
- **Prove ideas through interaction.** Make every concept usable in the browser, so reviewers try the flows instead of reading about them.
- **Keep it simple to run and maintain.** Ship a dependency-free static site with a clear folder structure and one source of truth for the project list.

---

## Features

### Collection website

- **Home page** listing all nine concepts as colour-coded cards, each showing its sector, product summary and four-colour palette.
- **Instant search** across names, products and sectors, with a result count and an empty state. Press <kbd>/</kbd> to focus the search box and <kbd>Esc</kbd> to clear it.
- **Collection navigation bar** on every project page: *All projects*, previous / next concept, position in the collection and the copyright notice.
- **Animated page transitions** between the home page and the projects.
- **Motion design:** headline reveal, staggered card entrance on scroll, palette dots that pop in, hover states, a scroll progress bar, a sticky menu that tracks the current section, and staggered section reveals on each project page.
- **About** section that describes the collection's design principles.

### Concept interactions

Every button, link and menu in the concepts performs an action. Beyond each concept's original behaviour, the site adds:

| Concept | Added behaviour |
|---|---|
| Pulsegrid | Side-menu navigation, queue sorting (likelihood / ready time), muting low-priority alerts, a shift-handover summary you can copy or download as `.txt`, bed-card actions (assign, open chart, start discharge) |
| Qirsh | Menu with scroll tracking, hero shortcuts, withdrawal confirmation that updates balances and activity, identity checks with a local file picker, invoice sending, **PDF tax report** and **CSV export** generated in the browser |
| Saqia | Rain postponement in Arabic and English, working phone tab bar |
| Hearthline | Simulated "Call my family" call, recorded on the family timeline |
| Qaylula | Menu navigation, smartwatch actions, an incident report form that adds to the live feed |
| Clausewise | Share dialog (copy link, invite by email), signed state after signing |

Wayline OS, Plinth and Mendwell were already fully interactive. Calls, invites, withdrawals and incident reports are simulated on screen: nothing is sent anywhere.

---

## Technologies Used

| Technology | Where it is used |
|---|---|
| **HTML5** | Semantic page structure, native `<dialog>` modals, ARIA roles and labels |
| **CSS3** | Custom properties for theming, Grid and Flexbox layouts, keyframe animations, `clip-path` page transitions, `color-mix()`, media queries |
| **JavaScript (ES2020+)** | All behaviour, written without frameworks or libraries |
| **[three.js](https://threejs.org/) 0.170.0** | WebGL 3D scenes in Pulsegrid, Saqia, Wayline OS and Plinth, plus `OrbitControls` in Plinth. Loaded from the jsDelivr CDN through an import map |
| **SVG** | Logos, icons, the Qaylula site map and forecast chart, and the Mendwell car diagram |
| **Canvas 2D** | Clausewise signature pad |
| **Web APIs** | `IntersectionObserver`, Web Animations API, Clipboard API, `Blob` downloads, Web Speech `speechSynthesis` (Saqia), `matchMedia` |
| **Google Fonts** | Space Mono, Instrument Serif, Public Sans, JetBrains Mono, Bricolage Grotesque, DM Mono, Rubik, Noto Sans Arabic, Barlow, Barlow Condensed, Atkinson Hyperlegible, Literata, Archivo, Archivo Narrow, Instrument Sans, Newsreader, Schibsted Grotesk, Figtree |

There is no package manager, bundler or backend. The PDF report is written by a small built-in generator (`js/utils/pdf.js`) rather than a library.

---

## UI/UX Design

**One identity per product.** Each concept has its own palette, type pairing, shape language and interaction model, matched to its audience:

- **Pulsegrid** uses a calm navy and teal palette with monospaced figures for fast scanning, plus a wall-display mode for shared screens.
- **Saqia** is right-to-left Arabic first, with large touch targets, icons and spoken advice for farmers who may not read comfortably.
- **Wayline OS** shows one number per tile so every glance takes under two seconds. Touch targets are at least 56 px, and night mode avoids pure white.
- **Hearthline** gives the elderly user three large actions and no menus. "Help" needs a two-second hold so it can't be pressed by accident.
- **Qaylula** uses high-visibility safety yellow and black, glove-friendly watch buttons, and risk shown by both colour and shape.
- **Mendwell** asks one question per screen, uses calm wording, and lets the driver stop and finish later at every step.

**Shared principles**

- **Flat colour only, no gradients.** Contrast, shape and hierarchy carry the meaning.
- **Not colour alone.** Status is reinforced with symbols, shapes and text labels (for example the Pulsegrid legend, the Clausewise risk shapes and the Qaylula map key).
- **Accessibility:** visible focus outlines, ARIA labels and live regions, keyboard-operable controls, a skip link on the home page, and full support for `prefers-reduced-motion`.
- **Native-feeling additions.** Dialogs and messages take each concept's own colours, font and corner radius, so new features look like part of the original design.

---

## Project Architecture

The site is layered so the original concepts stay untouched while shared behaviour is written once.

```mermaid
flowchart TD
    DATA["js/data/projects.js<br/>project catalogue"] --> HUB["index.html + js/hub.js<br/>home page"]
    DATA --> SHELL["js/components/shell.js<br/>+ css/shared/shell.css"]
    SHELL --> PAGE["projects/&lt;slug&gt;/index.html"]
    ORIG["css/projects/&lt;slug&gt;.css<br/>js/projects/&lt;slug&gt;.js<br/>original concept code"] --> PAGE
    ENH["js/enhancements/&lt;slug&gt;.js<br/>added behaviour"] --> PAGE
    SHELL -. "window.UIUX helpers" .-> ENH
```

| Layer | Responsibility |
|---|---|
| **Catalogue** (`js/data/projects.js`) | Single source of truth: display order, names, sectors, palettes, theme values and reveal settings for each concept |
| **Home page** (`index.html`, `css/hub.css`, `js/hub.js`) | Renders the cards from the catalogue and runs search, reveals and navigation state |
| **Shell** (`css/shared/shell.css`, `js/components/shell.js`) | Page transitions, the collection navigation bar, section reveals, and the `window.UIUX` helpers: `toast`, `modal`, `scrollTo`, `flash`, `flip`, `download`, `copy`, `sectionNav` |
| **Original concepts** (`css/projects/`, `js/projects/`, `projects/`) | Each concept's own markup, styles and scripts, kept separate from the rest |
| **Enhancements** (`js/enhancements/`) | Behaviour for controls the original concepts left without an action, built on the shell helpers |

**Script order on a project page:** the concept's own script → `projects.js` → `shell.js` → (optional) `pdf.js` → the concept's enhancement script.

**3D loading:** the four 3D pages declare an import map for `three`. Their scripts load three.js with dynamic `import()` from a classic script, which keeps the pages working when opened from `file://`. Browsers block external ES module files on `file://`.

**Isolation:** every shared class is prefixed `ux-` and every page is scoped with `data-ux-project` / `data-ux-page` on `<html>`, so the shell never changes how a concept's own components look.

---

## Installation

No dependencies to install. You only need the project folder and a modern web browser.

**Requirements**

- A recent version of Chrome, Edge, Firefox or Safari (with support for ES2020, CSS custom properties, `<dialog>` and import maps)
- An internet connection, which loads Google Fonts and three.js from the CDN
- *Optional:* Python 3 or Node.js, to serve the site locally

**Get the files:** copy or clone the project folder to your machine, then open a terminal in it:

```powershell
cd path\to\Projets
```

---

## Getting Started

### Option 1: open directly

Open `index.html` in your browser. From a terminal on Windows:

```powershell
start index.html
```

### Option 2: local web server (recommended)

With Python 3:

```powershell
python -m http.server 8000
```

Or with Node.js:

```powershell
npx serve .
```

Then visit `http://localhost:8000` (Python) or the address `serve` prints.

### Using the site

1. Browse the concepts on the home page, or press <kbd>/</kbd> and search by name, product or sector.
2. Open a concept and try its controls.
3. Use the bar at the bottom-left to go to the previous or next concept, or back to **All projects**.

---

## Project Structure

```
Projets/
├── index.html                  # Home page
├── README.md
├── assets/
│   └── icons/
│       └── favicon.svg         # Site icon
├── css/
│   ├── hub.css                 # Home page styles and animations
│   ├── shared/
│   │   └── shell.css           # Transitions, navigation bar, toasts, dialogs, reveals
│   └── projects/               # One stylesheet per concept (9 files)
│       ├── pulsegrid.css
│       ├── qirsh.css
│       └── …
├── js/
│   ├── hub.js                  # Home page behaviour
│   ├── data/
│   │   └── projects.js         # Project catalogue
│   ├── components/
│   │   └── shell.js            # Shared behaviour + window.UIUX helpers
│   ├── utils/
│   │   └── pdf.js              # Minimal PDF generator
│   ├── projects/               # Each concept's own script (9 files)
│   └── enhancements/           # Added behaviour: clausewise, hearthline,
│                               # pulsegrid, qaylula, qirsh, saqia
└── projects/
    └── <slug>/index.html       # One page per concept (9 pages)
```

---

## Configuration

The site has no environment variables or build configuration. All settings live in plain files.

### Project catalogue: `js/data/projects.js`

Each entry controls how a concept appears on the home page and in the navigation bar:

| Field | Purpose |
|---|---|
| `slug` | Folder name under `projects/`, and file name in `css/projects/` and `js/projects/` |
| `name`, `summary`, `sector` | Text shown on the card and in the navigation bar |
| `palette` | Four colours shown as dots on the card |
| `bg`, `fg` | Card background and text colours |
| `theme` | `accent`, `onAccent`, `ink`, `surface`, `line`, `font`, `radius`: the look of dialogs and messages on that page |
| `reveal`, `revealMode` | CSS selectors animated in on page load. `'fade'` uses opacity only |

The order of the array is the display order and the previous / next order.

### Adding a concept

1. Create `projects/<slug>/index.html`, using an existing page as a template.
2. Add `css/projects/<slug>.css` and `js/projects/<slug>.js`.
3. Add an entry to `js/data/projects.js`.

The home page, search and navigation update automatically.

### Other settings

| Setting | Location |
|---|---|
| Copyright notice on project pages | `UIUX.copyright` in `js/components/shell.js` |
| Copyright notice on the home page | Footer of `index.html` |
| three.js version | The `<script type="importmap">` block in the four 3D project pages |

---

## Screenshots & Preview

The repository does not include screenshots yet. To add them, save images to `assets/images/` and reference them here, for example:

```markdown
![Home page](assets/images/home.png)
```

To preview the site, run it locally as described in [Getting Started](#getting-started).

---

## Video Presentation

No video presentation is included with the project at this time. When one is recorded, link it in this section.

---

## Performance & Optimization

- **No build, no framework:** the whole site is about 350 KB of source files before the external fonts and three.js.
- **3D only where needed:** three.js loads only on the four pages that use it, and renderers cap the pixel ratio at 2 to limit GPU work on high-density screens.
- **Efficient scrolling:** scroll handlers are passive and throttled with `requestAnimationFrame`, and card reveals use `IntersectionObserver`.
- **Smooth motion:** animations use `transform`, `opacity` and `clip-path`, and reveal classes are removed once an animation ends.
- **Fonts:** Google Fonts load with `display=swap` and `preconnect` hints.
- **Reduced motion:** with `prefers-reduced-motion` on, transitions, reveals and 3D idle animations are turned off.

---

## Responsive Design

Every page adapts from large desktop screens down to small phones. The site was checked at desktop sizes and at 360–390 px wide:

- **Home page:** the card grid flows into as many columns as fit (`auto-fill`, minimum 300 px). The search box takes the full width on phones, and the About section stacks.
- **Concepts:** each concept has its own breakpoints. Pulsegrid's side menu becomes a bottom tab bar, the Saqia and Mendwell phone mock-ups stack above their side panels, Clausewise collapses from three columns to one, and Plinth's floating panels move below the 3D view.
- **Navigation bar:** shortens on small screens to icons and the copyright notice, and sits above Pulsegrid's bottom tab bar.
- **Touch:** on touch devices the home page cards always show their arrow, which only appears on hover elsewhere.

---

## Security

- **Static and client-side only:** no backend, database, accounts, cookies or analytics. Nothing a user types leaves the browser.
- **Simulated actions:** calls, invites, withdrawals and incident reports only update the page. No message or payment is sent.
- **Local files stay local:** in Qirsh's identity checks, the selected file is read only for its name and is never uploaded.
- **Safe rendering:** in the home page, the shell and the enhancement scripts, text from user input or the page is inserted with `textContent` or escaped through `UIUX.esc()` before it reaches HTML.
- **Clipboard:** copying uses the Clipboard API in secure contexts and falls back to a local selection otherwise.
- **External resources:** the only third-party requests go to Google Fonts and jsDelivr (three.js).

---

## Future Improvements

- Add screenshots and a short video walkthrough of each concept.
- Bundle three.js and the fonts locally so the site works fully offline, or add Subresource Integrity to CDN resources.
- Add automated tests (for example end-to-end checks of every interactive control) and accessibility audits.
- Add a dark theme for the home page and a print stylesheet for the concept pages.
- Turn the simulated actions into real integrations where a concept moves toward production.

---

## Author

**Dhia Eddine Saied**

UI/UX design and front-end development of the UI/UX Concept Collection.

---

## License

© 2026 Dhia Eddine Saied. All rights reserved.

No open-source license is included with this project. Do not copy, modify or redistribute it without the author's permission.
