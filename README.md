# Golden Crumb — Bakery Website

A neighbourhood bakery website with an accessible tabbed menu and a pre-order basket calculator with a free-bun reward — plain HTML, CSS and vanilla JavaScript, zero dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/bakery-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![Golden Crumb homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/bakery-website/**

## Overview

Golden Crumb is a fictional three-generation neighbourhood bakery. The site pairs a tabbed daily menu (breads, pastries, cakes) with the feature a bakery actually needs online: a pre-order basket. Customers tap +/− steppers on loaves and buns, see an itemised basket with a live total, and earn a free bun on orders over $25 — all rendered from a JavaScript product catalogue. A story section and validated contact form complete the page.

## Features

- **Tabbed menu** — Breads, Pastries and Cakes (12 items with notes and prices) behind ARIA tabs with arrow-key navigation
- **Pre-order basket** — product cards generated from a JavaScript catalogue, each with −/+ quantity steppers and accessible labels; the basket lists chosen items, quantities and line totals, updates the grand total live, can be cleared in one click, and shows a free-bun reward message once the total passes $25
- **Hero** — CSS-drawn sourdough loaf, croissant and wheat stalks
- **Story section** — "three generations, one oven" with value cards (slow fermentation, local grain, nothing wasted)
- **Visit/contact form** — validated fields with a personalised confirmation message
- **Fully responsive** — layouts adapt below an 880px breakpoint with a hamburger menu
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Catalogue-driven rendering** — products live in a JavaScript array (id, name, note, price); cards are cloned from a template and wired with stepper handlers that mutate a `quantities` state object, then `renderBasket()` re-renders the itemised summary and total from that single source of truth
- **Reward threshold logic** — the basket total is compared against the $25 free-bun threshold on every change and the message updates accordingly
- **Accessible tabs and steppers** — roving `tabindex` with arrow keys for the menu; each stepper button gets an `aria-label` naming its product ("Add one Country sourdough")
- **Warm bakery palette** — cream, amber and crust-brown tokens; all food visuals are CSS shapes

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
bakery-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Menu tabs, pre-order basket state and totals, contact form
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/bakery-website.git
cd bakery-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Browse today's menu across the Breads, Pastries and Cakes tabs.
2. Use the +/− steppers in "Build a pre-order" to fill your basket and watch the total — pass $25 to unlock the free bun.
3. Clear the basket or send a message via the visit form.

## Roadmap

- [ ] Pickup date/time selection with order confirmation emails
- [ ] Custom celebration-cake order form with size/flavour pricing
- [ ] Daily bake schedule with sold-out indicators
- [ ] Wholesale enquiries for cafés and restaurants

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

Golden Crumb is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
