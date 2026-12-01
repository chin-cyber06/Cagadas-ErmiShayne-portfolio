# JSON-Driven Personal Portfolio Website

**IT 110 – Final Project**

**Author:** Ermi Shayne P. Cagadas (BSIT, Caraga State University)

**GitHub repository:** `https://github.com/<your-username>/<your-repository>` *(update after creating the repo)*

**Live site (GitHub Pages):** `https://<your-username>.github.io/<your-repository>/` *(update after deploying)*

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
Cagadas_Ermi_Section/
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

Rename the folder to `Lastname_Firstname_Section` with your real section (for example `Cagadas_Ermi_BSIT3A`) before submitting.

## Run locally

Browsers block `fetch()` on `file://` pages, so use a small local server:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. (VS Code "Live Server" also works.)

## Editing the content

Everything lives in `data/portfolio.json`.

**Add a project** – append an object to `projects.items`:

```json
{
  "title": "My New Project",
  "category": "Web Development",
  "description": "What it does.",
  "image": "images/project5.jpg",
  "imageAlt": "Describe the screenshot",
  "technologies": ["HTML", "CSS"],
  "link": "https://github.com/your-username/your-repo",
  "linkLabel": "View GitHub Repository"
}
```

Required: `title`, `description`, `image`, `technologies`, `link`. Optional: `category`, `imageAlt`, `linkLabel`. Other sections work the same way: add a skill to a category's `items`, a new object to `skills.categories`, `education.items` or `socialLinks` (`icon` can be `email`, `facebook`, `github`, `linkedin`).

**Replace images** – overwrite the files in `images/` (or change the `image` / `profileImage` paths in the JSON). Use relative paths only.

**Update contact placeholders** – in `socialLinks`, replace the Email address and the Facebook `value` / `url` with your real ones.

## Deploy to GitHub Pages

1. Create a public repository and push these files so that `index.html` is in the repository root.
2. Repository **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Choose branch `main`, folder `/(root)`, then save.
4. Open `https://<username>.github.io/<repository>/` and check the console, images and links.

## Screenshots

Add screenshots captured from the deployed site:

- Desktop view: `screenshots/desktop.png`
- Mobile view: `screenshots/mobile.png`

```
![Desktop view](screenshots/desktop.png)
![Mobile view](screenshots/mobile.png)
```

## Acknowledgements

Profile photo and project screenshots are the author's own. Design and code were written for this project; no template was copied.
