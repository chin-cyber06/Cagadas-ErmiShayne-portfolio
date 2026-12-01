"use strict";

const DATA_URL = "data/portfolio.json"; // relative path: works under a GitHub Pages sub-path
const THEME_KEY = "portfolio-theme";

/* ---------- Small DOM helpers ---------- */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat()) {
    if (child === undefined || child === null || child === false) continue;
    node.append(child);
  }
  return node;
}

const $ = (selector, root = document) => root.querySelector(selector);

const isNonEmptyArray = (value) => Array.isArray(value) && value.length > 0;
const isExternal = (url) => /^https?:\/\//i.test(url || "");

/** Build an <a>; external http(s) links open in a new tab safely. */
function link(url, props = {}, ...children) {
  const attrs = { href: url, ...props };
  if (isExternal(url)) {
    attrs.target = "_blank";
    attrs.rel = "noopener noreferrer";
  }
  return el("a", attrs, ...children);
}

/* ---------- Icons (interface icons only; not portfolio content) ---------- */

const SVG_NS = "http://www.w3.org/2000/svg";

const ICONS = {
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>'
};

function icon(name, size = 22) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = ICONS[name] || ICONS.link; // static strings defined above, never user data
  return svg;
}

/* ---------- Section heading helper ---------- */

function sectionHeader(id, title, intro) {
  return el(
    "header",
    { class: "section-header" },
    el("h2", { id: `${id}-heading`, text: title }),
    intro ? el("p", { class: "section-intro", text: intro }) : null
  );
}

/* ---------- Renderers (one per section) ---------- */

function renderBrand(data) {
  const brand = $("#brand");
  const text = data.site?.brand || data.personalInfo?.fullName || "";
  brand.replaceChildren(el("span", { class: "brand-mark", "aria-hidden": "true" }), el("span", { text }));
  brand.setAttribute("aria-label", `${data.personalInfo?.fullName || text} – home`);
}

function renderNav(data) {
  const list = $("#nav-list");
  list.replaceChildren(
    ...(data.navigation || []).map((item) =>
      el("li", {}, el("a", { href: `#${item.id}`, "data-section": item.id, text: item.label }))
    )
  );
}

function renderHero(data) {
  const info = data.personalInfo;
  if (!info) return;

  const cta = (conf, cls) =>
    conf ? el("a", { class: `btn ${cls}`, href: `#${conf.target}`, text: conf.label }) : null;

  const text = el(
    "div",
    { class: "hero-text" },
    info.role ? el("p", { class: "role-pill", text: info.role }) : null,
    el("h1", { id: "hero-name", text: info.fullName }),
    info.degree ? el("p", { class: "degree", text: info.degree }) : null,
    info.tagline ? el("p", { class: "tagline", text: info.tagline }) : null,
    el("div", { class: "hero-actions" }, cta(info.ctaPrimary, "btn-primary"), cta(info.ctaSecondary, "btn-outline"))
  );

  const photo = info.profileImage
    ? el(
        "figure",
        { class: "avatar" },
        el("img", {
          src: info.profileImage,
          alt: info.profileImageAlt || `Profile photo of ${info.fullName}`,
          width: "720",
          height: "720",
          decoding: "async"
        })
      )
    : null;

  $("#hero-content").replaceChildren(text, photo);
}

function renderAbout(data) {
  const about = data.about;
  if (!about) return;

  const story = el(
    "div",
    { class: "about-story" },
    ...(about.paragraphs || []).map((p) => el("p", { text: p }))
  );

  const side = el(
    "aside",
    { class: "about-side" },
    isNonEmptyArray(about.interests)
      ? el(
          "div",
          { class: "panel" },
          el("h3", { text: about.interestsHeading || "Interests" }),
          el("ul", { class: "check-list" }, ...about.interests.map((i) => el("li", { text: i })))
        )
      : null,
    about.goal
      ? el(
          "div",
          { class: "panel panel-accent" },
          el("h3", { text: about.goalHeading || "Goal" }),
          el("p", { text: about.goal })
        )
      : null
  );

  $("#about-content").replaceChildren(
    sectionHeader("about", about.heading || "About"),
    el("div", { class: "about-grid" }, story, side)
  );
}

function renderSkills(data) {
  const skills = data.skills;
  if (!skills) return;

  const cards = (skills.categories || []).map((cat) =>
    el(
      "article",
      { class: "card skill-card" },
      el("h3", { text: cat.name }),
      cat.description ? el("p", { class: "muted", text: cat.description }) : null,
      el("ul", { class: "chips" }, ...(cat.items || []).map((item) => el("li", { text: item })))
    )
  );

  $("#skills-content").replaceChildren(
    sectionHeader("skills", skills.heading || "Skills", skills.intro),
    el("div", { class: "skills-grid" }, ...cards),
    skills.disclaimer ? el("p", { class: "note", text: skills.disclaimer }) : null
  );
}

/* ---------- Project cards + full-size image viewer ---------- */

let viewerCloseLabel = "Close";

/** Lazily build one shared <dialog> used to show a project's full image (e.g. an infographic). */
function getViewer() {
  let dialog = document.getElementById("viewer");
  if (dialog) return dialog;

  const closeBtn = el("button", { class: "icon-btn", type: "button", "aria-label": viewerCloseLabel });
  closeBtn.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  const openLink = el("a", {
    id: "viewer-open",
    class: "text-link",
    href: "#",
    target: "_blank",
    rel: "noopener noreferrer"
  });

  dialog = el(
    "dialog",
    { id: "viewer", class: "viewer", "aria-labelledby": "viewer-title" },
    el(
      "div",
      { class: "viewer-bar" },
      el("h3", { id: "viewer-title" }),
      el("div", { class: "viewer-tools" }, openLink, closeBtn)
    ),
    el("div", { class: "viewer-body" }, el("img", { id: "viewer-img", alt: "" }))
  );

  closeBtn.addEventListener("click", () => dialog.close());
  // Clicking the dark backdrop (the dialog element itself) closes it.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => document.documentElement.classList.remove("no-scroll"));

  document.body.append(dialog);
  return dialog;
}

function openViewer(project) {
  const dialog = getViewer();
  $("#viewer-title", dialog).textContent = project.title;
  const img = $("#viewer-img", dialog);
  img.src = project.fullImage;
  img.alt = project.fullImageAlt || `${project.title} (full image)`;
  const open = $("#viewer-open", dialog);
  open.href = project.fullImage;
  open.replaceChildren(el("span", { text: "Open in new tab" }), icon("external", 15));
  document.documentElement.classList.add("no-scroll");
  dialog.showModal();
}

function createProjectCard(project) {
  const hasFull = Boolean(project.fullImage);
  const figure = el("figure", { class: "card-media" });

  if (project.image) {
    const img = el("img", {
      src: project.image,
      alt: project.imageAlt || `${project.title} screenshot`,
      width: "1200",
      height: "889",
      loading: "lazy",
      decoding: "async"
    });

    let mediaNode = img;
    if (hasFull) {
      // The preview image itself is a button that opens the full-size image.
      mediaNode = el(
        "button",
        { class: "media-btn", type: "button", "aria-label": `${project.fullImageLabel || "View full image"}: ${project.title}` },
        img,
        el("span", { class: "zoom-hint", "aria-hidden": "true" }, icon("expand", 18))
      );
      mediaNode.addEventListener("click", () => openViewer(project));
    }

    // Graceful fallback if an image path is wrong or the file is missing.
    img.addEventListener("error", () => {
      mediaNode.remove();
      figure.classList.add("is-missing");
      figure.append(el("span", { text: "Image unavailable" }));
    });
    figure.append(mediaNode);
  } else {
    figure.classList.add("is-missing");
    figure.append(el("span", { text: "No image" }));
  }

  // Buttons: full-image viewer (if any), the main link, then any extra links.
  const actions = [];
  if (hasFull) {
    const viewBtn = el(
      "button",
      { class: "btn btn-outline btn-sm", type: "button" },
      el("span", { text: project.linkLabel || "View Full Image" }),
      icon("expand", 16)
    );
    viewBtn.addEventListener("click", () => openViewer(project));
    actions.push(viewBtn);
  }
  if (project.link && !(hasFull && project.link === project.fullImage)) {
    actions.push(
      link(project.link, { class: "btn btn-outline btn-sm" }, el("span", { text: project.linkLabel || "View Project" }), icon("external", 16))
    );
  }
  (project.extraLinks || []).forEach((extra) => {
    if (!extra || !extra.url) return;
    actions.push(
      link(extra.url, { class: "btn btn-outline btn-sm" }, el("span", { text: extra.label || "Open link" }), icon("external", 16))
    );
  });

  const body = el(
    "div",
    { class: "card-body" },
    project.category || project.badge
      ? el(
          "div",
          { class: "card-meta" },
          project.category ? el("p", { class: "tag", text: project.category }) : null,
          project.badge ? el("p", { class: "badge", text: project.badge }) : null
        )
      : null,
    el("h3", { text: project.title }),
    el("p", { class: "muted", text: project.description }),
    isNonEmptyArray(project.technologies)
      ? el("ul", { class: "chips", "aria-label": "Technologies used" }, ...project.technologies.map((t) => el("li", { text: t })))
      : null,
    actions.length ? el("div", { class: "card-actions" }, ...actions) : null
  );

  return el("article", { class: "card project-card", "data-category": project.category || "" }, figure, body);
}

function renderProjects(data) {
  const projects = data.projects;
  if (!projects) return;
  const items = projects.items || [];
  viewerCloseLabel = projects.closeLabel || viewerCloseLabel;

  // Filter buttons are generated from whatever categories exist in the JSON.
  const categories = [...new Set(items.map((p) => p.category).filter(Boolean))];
  const allLabel = projects.filterAllLabel || "All";

  const grid = el("div", { class: "projects-grid" }, ...items.map(createProjectCard));
  const children = [sectionHeader("projects", projects.heading || "Projects", projects.intro)];

  if (categories.length > 1) {
    const bar = el("div", { class: "filters", role: "group", "aria-label": "Filter projects by category" });
    ["", ...categories].forEach((cat) => {
      const btn = el("button", {
        class: "filter-btn",
        type: "button",
        "data-filter": cat,
        "aria-pressed": cat === "" ? "true" : "false",
        text: cat === "" ? allLabel : cat
      });
      bar.append(btn);
    });
    bar.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      bar.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const wanted = btn.dataset.filter;
      grid.querySelectorAll(".project-card").forEach((card) => {
        card.hidden = wanted !== "" && card.dataset.category !== wanted;
      });
    });
    children.push(bar);
  }

  children.push(grid);
  $("#projects-content").replaceChildren(...children);
}

function renderEducation(data) {
  const edu = data.education;
  if (!edu) return;

  const entries = (edu.items || []).map((item) =>
    el(
      "li",
      { class: "timeline-item" },
      el(
        "article",
        { class: "card edu-card" },
        el(
          "div",
          { class: "edu-top" },
          item.period ? el("p", { class: "tag", text: item.period }) : null,
          item.status ? el("p", { class: "status-badge", text: item.status }) : null
        ),
        el("h3", { text: item.institution }),
        item.college ? el("p", { class: "edu-college", text: item.college }) : null,
        item.program ? el("p", { class: "edu-program", text: item.program }) : null,
        item.description ? el("p", { class: "muted", text: item.description }) : null,
        item.link
          ? link(item.link, { class: "text-link" }, el("span", { text: item.linkLabel || "Learn more" }), icon("external", 15))
          : null
      )
    )
  );

  $("#education-content").replaceChildren(
    sectionHeader("education", edu.heading || "Education"),
    el("ol", { class: "timeline" }, ...entries)
  );
}

function renderContact(data) {
  const contact = data.contact || {};
  const links = (data.socialLinks || []).map((s) =>
    el(
      "li",
      {},
      link(
        s.url,
        { class: "contact-card", "aria-label": `${s.name}: ${s.value || s.url}` },
        el("span", { class: "contact-icon" }, icon(s.icon, 22)),
        el("span", { class: "contact-text" }, el("strong", { text: s.name }), el("span", { text: s.value || s.url }))
      )
    )
  );

  $("#contact-content").replaceChildren(
    el(
      "div",
      { class: "contact-wrap" },
      sectionHeader("contact", contact.heading || "Contact", contact.intro),
      el("ul", { class: "contact-list" }, ...links)
    )
  );
}

function renderFooter(data) {
  const footer = data.footer;
  if (!footer) return;

  $("#footer-content").replaceChildren(
    el(
      "div",
      { class: "footer-bottom" },
      el("p", { text: footer.copyright }),
      footer.tagline ? el("p", { text: footer.tagline }) : null
    )
  );
  $("#site-footer").hidden = false;

  if (footer.backToTopLabel) $("#back-to-top").setAttribute("aria-label", footer.backToTopLabel);
}

function renderAll(data) {
  document.title = data.site?.title || data.personalInfo?.fullName || document.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && data.site?.description) desc.setAttribute("content", data.site.description);

  renderBrand(data);
  renderNav(data);
  renderHero(data);
  renderAbout(data);
  renderSkills(data);
  renderProjects(data);
  renderEducation(data);
  renderContact(data);
  renderFooter(data);

  document.querySelectorAll("main > section").forEach((section) => {
    section.hidden = !section.firstElementChild || section.firstElementChild.childElementCount === 0;
  });
}

/* ---------- Loading + error state ---------- */

async function loadPortfolio() {
  const response = await fetch(DATA_URL, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`The server answered with ${response.status} ${response.statusText}.`);
  }
  return response.json();
}

function showLoading() {
  $("#loader").hidden = false;
  $("#error").hidden = true;
}

function showError(error) {
  $("#loader").hidden = true;
  const hint =
    location.protocol === "file:"
      ? "Browsers block loading JSON from a file. Run a local server (for example: python -m http.server) and open http://localhost:8000."
      : "Check that data/portfolio.json exists, is valid JSON, and that the path is correct.";
  $("#error-message").textContent = `${error.message} ${hint}`;
  $("#error").hidden = false;
}

async function init() {
  showLoading();
  try {
    const data = await loadPortfolio();
    renderAll(data);
    $("#loader").hidden = true;
    startInteractions();
  } catch (error) {
    console.error("Portfolio failed to load:", error);
    showError(error);
  }
}

/* ---------- Interactions ---------- */

let interactionsStarted = false;

function startInteractions() {
  if (interactionsStarted) return;
  interactionsStarted = true;
  setupMobileMenu();
  setupActiveNav();
  setupBackToTop();
}

/* 1. Dark / light theme (set up immediately; it does not depend on the JSON) */
function setupThemeToggle() {
  const root = document.documentElement;
  const button = $("#theme-toggle");

  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    button.setAttribute("aria-pressed", String(!isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  };

  apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  button.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-transition");
    apply(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {
      /* storage blocked: theme still switches for this visit */
    }
    window.setTimeout(() => root.classList.remove("theme-transition"), 350);
  });
}

/* 2. Mobile menu */
function setupMobileMenu() {
  const header = $("#site-header");
  const toggle = $("#menu-toggle");
  const list = $("#nav-list");

  const setOpen = (open) => {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  list.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 821px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

/* 3. Active navigation link while scrolling */
function setupActiveNav() {
  const links = [...document.querySelectorAll("#nav-list a[data-section]")];
  const sections = links.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    links.forEach((a) => {
      const active = a.dataset.section === id;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

/* 4. Back-to-top button (+ header shadow once scrolled) */
function setupBackToTop() {
  const button = $("#back-to-top");
  const header = $("#site-header");
  let ticking = false;

  const update = () => {
    button.hidden = window.scrollY < 600;
    header.classList.toggle("scrolled", window.scrollY > 8);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  update();
}

/* 5. Project filter lives in renderProjects(); 6. smooth scrolling is handled in CSS. */

$("#retry").addEventListener("click", init);
setupThemeToggle();
init();
