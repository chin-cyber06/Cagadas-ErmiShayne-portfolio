# JSON-Driven Personal Portfolio Website

**IT 110 – Final Project**

**Author:** ERMI SHAYNE P. CAGADAS (BSIT, Caraga State University)

**GitHub repository:** `https://github.com/chin-cyber06/Cagadas-ErmiShayne-portfolio.git`

**Live site (GitHub Pages):** `https://chin-cyber06.github.io/Cagadas-ErmiShayne-portfolio/`

## Description

A personal portfolio for a BSIT student. All portfolio content (profile, about, skills, projects, education, contact links and footer) is stored in `data/portfolio.json`. JavaScript loads that file with `fetch()` and builds the page in the DOM, so editing the JSON updates the website without touching the HTML or the rendering code.

## Technologies

HTML5 · CSS3 (Flexbox, Grid, custom properties, media queries) · Vanilla JavaScript (ES6+) · static JSON · GitHub Pages. No frameworks or libraries are used.

## Features

- JSON → `fetch()` → DOM rendering with `response.ok` check, `response.json()` and `try/catch`
- Visible loading state and a readable error state with a "Try again" button
- Six arrays rendered dynamically: navigation, skill categories (and items), projects (and technologies), education, social links
- Interactions (beyond JSON loading/rendering):
  1. Dark / light mode toggle, saved in `localStorage` and applied before first paint (falls back to the system preference)
  2. Mobile hamburger menu (closes on link click or `Esc`)
  3. Active navigation link that follows the section in view
  4. Project filter generated from the categories in the JSON
  5. Back-to-top button
  6. Smooth scrolling
- Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`), skip link, visible focus styles, alt text on all images
- Responsive layout (desktop, tablet, mobile) with no horizontal overflow

## Folder structure

```
Cagadas_ErmiShayne_CSFV1/
├── index.html
├── README.md
├── data/portfolio.json
├── css/style.css
├── js/script.js
└── images/
    ├── profile.jpg
    ├── project1.jpg  (Gender-Reveal RSVP Website)
    ├── project2.jpg  (Lost and Found Management System)
    ├── project3.jpg  (Kita-Kita Motion Tracker)
    └── project4.jpg  (PALDO – Digital Banking System)

```
