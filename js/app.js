(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA || PORTFOLIO_DATA;
  if (!data) return;

  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const state = {
    theme: "dark",
    activeFilter: "All",
    currentProjectIndex: 0,
    currentImageIndex: 0,
    isGalleryZoomed: false,
    lastFocusedEl: null,
  };

  /* ---------------------------
     Utility Helpers
  --------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => {
        toast.hidden = true;
      }, 250);
    }, 2600);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Copied ${label}: ${text}`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  /* ---------------------------
     Theme Management
  --------------------------- */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", state.theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", state.theme === "dark" ? "#0B0B0B" : "#F5F2ED");
    }
    try {
      localStorage.setItem("portfolio-theme", state.theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute(
        "aria-label",
        state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("portfolio-theme");
    } catch {
      saved = null;
    }
    applyTheme(saved || "dark");

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }
  }

  /* ---------------------------
     Header & Mobile Drawer
  --------------------------- */
  function initHeader() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    function setDrawer(open) {
      if (!menuToggle || !drawer) return;
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.classList.toggle("is-open", open);
      drawer.hidden = !open;
    }

    if (menuToggle && drawer) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setDrawer(!isOpen);
      });

      drawer.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", () => setDrawer(false));
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (header) {
          header.classList.toggle("is-scrolled", window.scrollY > 20);
        }
      },
      { passive: true }
    );
  }

  /* ---------------------------
     Render Experience
  --------------------------- */
  function renderExperience() {
    const container = document.getElementById("experience-list");
    if (!container) return;

    container.innerHTML = data.experience
      .map(
        (exp, idx) => `
      <article class="timeline-item reveal">
        <div class="timeline-marker" aria-hidden="true">
          <span class="timeline-dot"></span>
          <span class="timeline-num">0${idx + 1}</span>
        </div>
        <div class="timeline-card">
          <div class="timeline-top">
            <div>
              <span class="timeline-period">${escapeHtml(exp.period)}</span>
              <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
              <p class="timeline-org">${escapeHtml(exp.organization)}</p>
            </div>
            <span class="status-tag">${escapeHtml(exp.badge)}</span>
          </div>
          <ul class="timeline-bullets">
            ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="chip-row">
            ${exp.stack.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  /* ---------------------------
     Render Projects & Filters
  --------------------------- */
  function getFilterCategories() {
    const counts = { All: data.projects.length };
    data.projects.forEach((p) => {
      p.filterGroups.forEach((g) => {
        counts[g] = (counts[g] || 0) + 1;
      });
    });
    const order = ["All", "Power BI", "Tableau", "Python", "SQL & Data Modeling"];
    return order.filter((cat) => counts[cat]).map((cat) => ({ name: cat, count: counts[cat] }));
  }

  function getFilteredProjects() {
    if (state.activeFilter === "All") return data.projects;
    return data.projects.filter((p) => p.filterGroups.includes(state.activeFilter));
  }

  function renderProjectFilters() {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;

    const categories = getFilterCategories();
    filterBar.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeFilter === cat.name}"
        class="filter-btn ${state.activeFilter === cat.name ? "is-active" : ""}"
        data-filter="${escapeHtml(cat.name)}"
      >
        <span>${escapeHtml(cat.name)}</span>
        <span class="filter-count">${cat.count}</span>
      </button>
    `
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter || "All";
        renderProjectFilters();
        renderProjectsGrid();
      });
    });
  }

  function renderProjectsGrid() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const projects = getFilteredProjects();
    grid.innerHTML = projects
      .map((project) => {
        const screensCount = project.gallery ? project.gallery.length : 1;
        const previewMetrics = project.metrics.slice(0, 2);

        return `
        <article class="project-card" data-project-id="${escapeHtml(project.id)}">
          <div class="project-media">
            <img
              src="${escapeHtml(project.coverImage)}"
              alt="${escapeHtml(project.title)} preview"
              class="project-thumb"
              loading="lazy"
            />
            <div class="project-media-overlay" aria-hidden="true"></div>
            <div class="project-media-badges">
              <span class="media-badge-cat">${escapeHtml(project.category)}</span>
              ${
                screensCount > 1
                  ? `<span class="media-badge-count">${screensCount} Screens</span>`
                  : `<span class="media-badge-count">${escapeHtml(project.period)}</span>`
              }
            </div>
          </div>

          <div class="project-body">
            <div class="project-head">
              <span class="project-num">${escapeHtml(project.index)}</span>
              <span class="project-date">${escapeHtml(project.period)}</span>
            </div>

            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-tagline">${escapeHtml(project.tagline)}</p>

            <div class="project-kpis">
              ${previewMetrics
                .map(
                  (m) => `
                <div class="kpi-mini">
                  <span class="kpi-mini-val">${escapeHtml(m.value)}</span>
                  <span class="kpi-mini-lbl">${escapeHtml(m.label)}</span>
                </div>
              `
                )
                .join("")}
            </div>

            <div class="project-footer">
              <div class="chip-row">
                ${project.tools
                  .slice(0, 3)
                  .map((t) => `<span class="chip chip-sm">${escapeHtml(t)}</span>`)
                  .join("")}
              </div>
              <button type="button" class="project-open-btn" data-open-project="${escapeHtml(project.id)}">
                <span>Inspect</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        const id = card.dataset.projectId;
        if (id) openProjectModal(id, e.currentTarget);
      });
    });
  }

  /* ---------------------------
     Render Skills
  --------------------------- */
  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    grid.innerHTML = data.skills
      .map(
        (group) => `
      <article class="skill-card reveal">
        <div class="skill-card-head">
          <span class="skill-num">${escapeHtml(group.number)}</span>
          <h3 class="skill-title">${escapeHtml(group.title)}</h3>
        </div>
        <div class="skill-pills">
          ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");
  }

  /* ---------------------------
     Render Education & Certs
  --------------------------- */
  function renderEducation() {
    const container = document.getElementById("education-layout");
    if (!container) return;

    const edu = data.education;
    container.innerHTML = `
      <article class="edu-card reveal">
        <div class="edu-card-top">
          <span class="status-tag">${escapeHtml(edu.status)}</span>
          <span class="edu-gpa">GPA ${escapeHtml(edu.gpa)}</span>
        </div>
        <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
        <p class="edu-school">${escapeHtml(edu.institution)} · ${escapeHtml(edu.location)}</p>
        <ul class="edu-highlights">
          ${edu.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </article>

      <div class="certs-list reveal">
        ${data.certifications
          .map(
            (cert, idx) => `
          <article class="cert-row">
            <span class="cert-idx">0${idx + 1}</span>
            <div class="cert-main">
              <div class="cert-head">
                <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
                <span class="cert-date">${escapeHtml(cert.date)}</span>
              </div>
              <p class="cert-issuer">${escapeHtml(cert.issuer)} — <span>${escapeHtml(cert.detail)}</span></p>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* ---------------------------
     Project Modal + Gallery
  --------------------------- */
  function renderProjectModalBody() {
    const projects = data.projects;
    const project = projects[state.currentProjectIndex];
    if (!project) return;

    const metaEl = document.getElementById("modal-project-meta");
    const titleEl = document.getElementById("modal-project-title");
    const bodyEl = document.getElementById("modal-project-body");
    if (!metaEl || !titleEl || !bodyEl) return;

    metaEl.textContent = `${project.index} · ${project.category} · ${project.period}`;
    titleEl.textContent = project.title;

    const gallery = project.gallery && project.gallery.length
      ? project.gallery
      : [{ src: project.coverImage, caption: project.title }];

    if (state.currentImageIndex >= gallery.length) state.currentImageIndex = 0;
    const activeSlide = gallery[state.currentImageIndex];

    bodyEl.innerHTML = `
      <div class="modal-gallery ${state.isGalleryZoomed ? "is-zoomed" : ""}">
        <div class="gallery-stage">
          <img
            src="${escapeHtml(activeSlide.src)}"
            alt="${escapeHtml(activeSlide.caption)}"
            class="gallery-main-img"
            id="gallery-main-img"
          />
          ${
            gallery.length > 1
              ? `
            <button type="button" class="gallery-nav gallery-prev" id="gallery-prev" aria-label="Previous screenshot">‹</button>
            <button type="button" class="gallery-nav gallery-next" id="gallery-next" aria-label="Next screenshot">›</button>
          `
              : ""
          }
        </div>

        <div class="gallery-caption-row">
          <p class="gallery-caption">${escapeHtml(activeSlide.caption)}</p>
          <div class="gallery-meta-actions">
            <span class="gallery-counter">${state.currentImageIndex + 1} / ${gallery.length}</span>
            <button type="button" class="gallery-zoom-btn" id="gallery-zoom-btn" title="Toggle full-fit view">
              ${state.isGalleryZoomed ? "Fit View" : "Expand Image"}
            </button>
          </div>
        </div>

        ${
          gallery.length > 1
            ? `
          <div class="gallery-thumbs">
            ${gallery
              .map(
                (item, idx) => `
              <button
                type="button"
                class="thumb-btn ${idx === state.currentImageIndex ? "is-active" : ""}"
                data-thumb-index="${idx}"
                aria-label="View screenshot ${idx + 1}"
              >
                <img src="${escapeHtml(item.src)}" alt="" loading="lazy" />
              </button>
            `
              )
              .join("")}
          </div>
        `
            : ""
        }
      </div>

      <div class="modal-metrics-grid">
        ${project.metrics
          .map(
            (m) => `
          <div class="modal-metric-card">
            <span class="modal-metric-val">${escapeHtml(m.value)}</span>
            <span class="modal-metric-lbl">${escapeHtml(m.label)}</span>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="modal-story-grid">
        <div class="story-block">
          <h3>Business Problem</h3>
          <p>${escapeHtml(project.problem)}</p>
        </div>
        <div class="story-block">
          <h3>Architecture &amp; Solution</h3>
          <p>${escapeHtml(project.solution)}</p>
        </div>
      </div>

      <div class="story-impact">
        <h3>Key Analytical Insights &amp; Outcomes</h3>
        <ul>
          ${project.impact.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-footer-bar">
        <div class="chip-row">
          ${project.tools.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="modal-links">
          <a href="https://github.com/abdullaha97617621-cmd" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub Profile ↗</a>
          <a href="https://www.linkedin.com/in/abdullahmohamed9" target="_blank" rel="noopener noreferrer" class="btn btn-crimson btn-sm">LinkedIn ↗</a>
        </div>
      </div>
    `;

    // Wire gallery controls
    const zoomBtn = document.getElementById("gallery-zoom-btn");
    const mainImg = document.getElementById("gallery-main-img");
    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        state.isGalleryZoomed = !state.isGalleryZoomed;
        renderProjectModalBody();
      });
    }
    if (mainImg) {
      mainImg.addEventListener("click", () => {
        state.isGalleryZoomed = !state.isGalleryZoomed;
        renderProjectModalBody();
      });
    }

    const prevSlide = document.getElementById("gallery-prev");
    const nextSlide = document.getElementById("gallery-next");
    if (prevSlide) {
      prevSlide.addEventListener("click", () => {
        state.currentImageIndex = (state.currentImageIndex - 1 + gallery.length) % gallery.length;
        renderProjectModalBody();
      });
    }
    if (nextSlide) {
      nextSlide.addEventListener("click", () => {
        state.currentImageIndex = (state.currentImageIndex + 1) % gallery.length;
        renderProjectModalBody();
      });
    }

    bodyEl.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentImageIndex = Number(btn.dataset.thumbIndex || 0);
        renderProjectModalBody();
      });
    });
  }

  function openProjectModal(projectId, triggerEl) {
    const idx = data.projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    state.lastFocusedEl = triggerEl || document.activeElement;
    state.currentProjectIndex = idx;
    state.currentImageIndex = 0;
    state.isGalleryZoomed = false;

    const modal = document.getElementById("project-modal");
    if (!modal) return;
    renderProjectModalBody();
    modal.hidden = false;
    document.body.classList.add("modal-open");

    const closeBtn = document.getElementById("modal-close-project");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function stepProject(delta) {
    const len = data.projects.length;
    state.currentProjectIndex = (state.currentProjectIndex + delta + len) % len;
    state.currentImageIndex = 0;
    state.isGalleryZoomed = false;
    renderProjectModalBody();
    const dialog = document.querySelector("#project-modal .modal-body");
    if (dialog) dialog.scrollTop = 0;
  }

  /* ---------------------------
     CV Modal
  --------------------------- */
  function renderStructuredCv() {
    const container = document.getElementById("cv-structured-body");
    if (!container) return;

    const p = data.profile;
    container.innerHTML = `
      <div class="cv-doc-head">
        <h3>${escapeHtml(p.name)}</h3>
        <p>${escapeHtml(p.role)} · ${escapeHtml(p.location)}</p>
        <p class="cv-doc-contact">${escapeHtml(p.email)} · ${escapeHtml(p.phone)} · LinkedIn: /in/abdullahmohamed9</p>
      </div>

      <div class="cv-doc-section">
        <h4>Professional Summary</h4>
        <p>${escapeHtml(p.summary)}</p>
      </div>

      <div class="cv-doc-section">
        <h4>Experience</h4>
        ${data.experience
          .map(
            (e) => `
          <div class="cv-doc-item">
            <div class="cv-doc-row">
              <strong>${escapeHtml(e.role)} — ${escapeHtml(e.organization)}</strong>
              <span>${escapeHtml(e.period)}</span>
            </div>
            <ul>${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="cv-doc-section">
        <h4>Selected Projects</h4>
        ${data.projects
          .map(
            (pr) => `
          <div class="cv-doc-item">
            <div class="cv-doc-row">
              <strong>${escapeHtml(pr.title)} (${escapeHtml(pr.tools.slice(0, 3).join(", "))})</strong>
              <span>${escapeHtml(pr.period)}</span>
            </div>
            <p>${escapeHtml(pr.tagline)}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="cv-doc-section">
        <h4>Education &amp; Certifications</h4>
        <p><strong>${escapeHtml(data.education.degree)}</strong> — ${escapeHtml(data.education.institution)} (${escapeHtml(data.education.status)} · GPA ${escapeHtml(data.education.gpa)})</p>
        <ul>
          ${data.certifications
            .map((c) => `<li><strong>${escapeHtml(c.issuer)}:</strong> ${escapeHtml(c.title)} (${escapeHtml(c.date)})</li>`)
            .join("")}
        </ul>
      </div>
    `;
  }

  function openCvModal(triggerEl) {
    state.lastFocusedEl = triggerEl || document.activeElement;
    const modal = document.getElementById("cv-modal");
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const closeBtn = document.getElementById("modal-close-cv");
    if (closeBtn) closeBtn.focus();
  }

  function closeCvModal() {
    const modal = document.getElementById("cv-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function initModals() {
    const projectModal = document.getElementById("project-modal");
    const cvModal = document.getElementById("cv-modal");

    document.getElementById("modal-close-project")?.addEventListener("click", closeProjectModal);
    document.getElementById("modal-prev-project")?.addEventListener("click", () => stepProject(-1));
    document.getElementById("modal-next-project")?.addEventListener("click", () => stepProject(1));

    projectModal?.addEventListener("click", (e) => {
      if (e.target === projectModal) closeProjectModal();
    });

    ["nav-preview-cv", "mobile-preview-cv", "hero-preview-cv", "contact-preview-cv"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", (e) => openCvModal(e.currentTarget));
    });

    document.getElementById("modal-close-cv")?.addEventListener("click", closeCvModal);
    cvModal?.addEventListener("click", (e) => {
      if (e.target === cvModal) closeCvModal();
    });

    // CV tab switcher
    document.querySelectorAll("[data-cv-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.cvTab;
        document.querySelectorAll("[data-cv-tab]").forEach((t) => {
          const active = t.dataset.cvTab === target;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        const pdfPane = document.getElementById("cv-pane-pdf");
        const structPane = document.getElementById("cv-pane-structured");
        if (pdfPane && structPane) {
          const isPdf = target === "pdf";
          pdfPane.hidden = !isPdf;
          structPane.hidden = isPdf;
          pdfPane.classList.toggle("is-active", isPdf);
          structPane.classList.toggle("is-active", !isPdf);
        }
      });
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeCvModal();
      } else if (projectModal && !projectModal.hidden) {
        if (e.key === "ArrowLeft") stepProject(-1);
        if (e.key === "ArrowRight") stepProject(1);
      }
    });
  }

  /* ---------------------------
     Copy Buttons & Scroll Reveal
  --------------------------- */
  function initCopyActions() {
    document.getElementById("copy-email-btn")?.addEventListener("click", (e) => {
      const val = e.currentTarget.dataset.copy;
      if (val) copyText(val, "email");
    });

    document.getElementById("copy-phone-btn")?.addEventListener("click", (e) => {
      const val = e.currentTarget.dataset.copy;
      if (val) copyText(val, "phone");
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ---------------------------
     Initialize App
  --------------------------- */
  function init() {
    initTheme();
    initHeader();
    renderExperience();
    renderProjectFilters();
    renderProjectsGrid();
    renderSkills();
    renderEducation();
    renderStructuredCv();
    initModals();
    initCopyActions();
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
