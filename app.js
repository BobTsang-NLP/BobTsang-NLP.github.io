(() => {
  const data = window.SITE_DATA;
  if (!data) return;

  /* ------------------------------------------------------------------------
     Theme Handling (Light Default / Persistent User Choice)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (_) {}
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("theme");
    } catch (_) {
      return null;
    }
  })();

  if (savedTheme === "dark" || savedTheme === "light") {
    setTheme(savedTheme);
  } else {
    setTheme("light");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ------------------------------------------------------------------------
     Portrait Flip Toggle (Formal <-> Casual Osaka Castle)
     ------------------------------------------------------------------------ */
  const portraitToggle = document.getElementById("portrait-toggle");
  if (portraitToggle) {
    portraitToggle.addEventListener("click", () => {
      const flipped = portraitToggle.classList.toggle("is-flipped");
      portraitToggle.setAttribute("aria-pressed", String(flipped));
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    const labelEl = copyEmailBtn.querySelector(".copy-email-label");
    copyEmailBtn.addEventListener("click", async () => {
      const email = data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      copyEmailBtn.classList.add("copied");
      if (labelEl) labelEl.textContent = "Email copied ✓";
      else copyEmailBtn.textContent = "Email copied ✓";
      setTimeout(() => {
        copyEmailBtn.classList.remove("copied");
        if (labelEl) labelEl.textContent = email;
        else copyEmailBtn.textContent = email;
      }, 2000);
    });
  }

  /* ------------------------------------------------------------------------
     Metrics Strip
     ------------------------------------------------------------------------ */
  const metricsEl = document.getElementById("metrics-strip");
  if (metricsEl) {
    metricsEl.innerHTML = data.profile.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <span class="metric-value">${m.value}</span>
          <span class="metric-label">${m.label}</span>
        </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     News Section (Show top 5 initially with expand toggle)
     ------------------------------------------------------------------------ */
  const newsListEl = document.getElementById("news-list");
  const newsToggleBtn = document.getElementById("news-toggle-btn");
  const INITIAL_NEWS_COUNT = 5;
  let newsExpanded = false;

  function renderNews() {
    if (!newsListEl) return;
    newsListEl.innerHTML = data.news
      .map((item, idx) => {
        const hiddenClass = !newsExpanded && idx >= INITIAL_NEWS_COUNT ? " is-hidden" : "";
        const emojiHtml = item.emoji
          ? `<span class="news-emoji" aria-hidden="true">${item.emoji}</span>`
          : "";
        return `
          <li class="news-item${hiddenClass}">
            <span class="news-date">${item.date}</span>
            <span class="news-text">${emojiHtml}${item.text}</span>
          </li>`;
      })
      .join("");

    if (newsToggleBtn) {
      if (data.news.length <= INITIAL_NEWS_COUNT) {
        newsToggleBtn.style.display = "none";
      } else {
        newsToggleBtn.textContent = newsExpanded
          ? "Show fewer updates"
          : `Show all updates (${data.news.length})`;
      }
    }
  }

  if (newsToggleBtn) {
    newsToggleBtn.addEventListener("click", () => {
      newsExpanded = !newsExpanded;
      renderNews();
    });
  }
  renderNews();

  /* ------------------------------------------------------------------------
     Publications Section (Filter by Scope + Topic, BibTeX Drawer)
     ------------------------------------------------------------------------ */
  const pubContainer = document.getElementById("pub-container");
  const scopeBtns = document.querySelectorAll("[data-scope]");
  const topicBtns = document.querySelectorAll("[data-topic]");

  let activeScope = "all"; // "all" | "selected"
  let activeTopic = "all"; // "all" | "efficiency" | "reasoning" | "multilingual" | "multimodal"

  function formatAuthors(authors) {
    return authors
      .map((a) => {
        const clean = a.replace(/\*$/, "");
        if (clean === "Bo Zeng") {
          return `<span class="me">${a}</span>`;
        }
        return a;
      })
      .join(", ");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const ICONS = {
    paper: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    arxiv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    bibtex: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
  };

  function renderPublications() {
    if (!pubContainer) return;

    const filtered = data.publications.filter((p) => {
      if (activeScope === "selected" && !p.selected) return false;
      if (activeTopic !== "all" && !p.topics.includes(activeTopic)) return false;
      return true;
    });

    if (filtered.length === 0) {
      pubContainer.innerHTML = `<div class="empty-state">No publications match the current filter.</div>`;
      return;
    }

    // Group by year descending
    const byYear = new Map();
    filtered.forEach((pub) => {
      if (!byYear.has(pub.year)) byYear.set(pub.year, []);
      byYear.get(pub.year).push(pub);
    });

    const years = Array.from(byYear.keys()).sort((a, b) => b - a);

    pubContainer.innerHTML = years
      .map((year) => {
        const cards = byYear
          .get(year)
          .map((p) => {
            const primaryUrl = p.links.paper || p.links.arxiv || p.links.code || "";
            const titleHtml = primaryUrl
              ? `<a href="${primaryUrl}" target="_blank" rel="noopener">${p.title}</a>`
              : p.title;
            const actionLinks = [];
            if (p.links.paper) {
              actionLinks.push(
                `<a class="pub-link" href="${p.links.paper}" target="_blank" rel="noopener">${ICONS.paper}Paper</a>`
              );
            }
            if (p.links.arxiv) {
              actionLinks.push(
                `<a class="pub-link" href="${p.links.arxiv}" target="_blank" rel="noopener">${ICONS.arxiv}arXiv</a>`
              );
            }
            if (p.links.code) {
              actionLinks.push(
                `<a class="pub-link" href="${p.links.code}" target="_blank" rel="noopener">${ICONS.github}Code</a>`
              );
            }
            actionLinks.push(
              `<button type="button" class="pub-link bibtex-toggle" data-bib="${p.id}">${ICONS.bibtex}BibTeX</button>`
            );

            const figureHtml = p.figure
              ? `<button type="button" class="pub-thumb-btn" data-fig-src="${p.figure}" data-fig-title="${escapeHtml(p.title)}" aria-label="Enlarge figure for ${escapeHtml(p.title)}">
                  <img src="${p.figure}" alt="Overview figure for ${escapeHtml(p.title)}" loading="lazy" />
                </button>`
              : "";

            return `
              <article class="pub-card${p.figure ? " has-figure" : ""}">
                ${figureHtml}
                <div class="pub-body">
                  <div class="pub-meta-row">
                    <span class="venue-pill ${p.venueType}">${p.venue}</span>
                    ${p.badge ? `<span class="role-badge">${p.badge}</span>` : ""}
                  </div>
                  <h3 class="pub-title">${titleHtml}</h3>
                  <p class="pub-authors">${formatAuthors(p.authors)}</p>
                  <p class="pub-venue-detail">${p.venueDetail}</p>
                  ${p.tldr ? `<p class="pub-tldr">${p.tldr}</p>` : ""}
                  <div class="pub-actions">${actionLinks.join("")}</div>
                </div>
                <div class="bibtex-box" id="bib-${p.id}">
                  <button type="button" class="bibtex-copy-btn" data-copy-bib="${p.id}">Copy</button>
                  <pre>${escapeHtml(p.bibtex)}</pre>
                </div>
              </article>`;
          })
          .join("");

        return `
          <div class="pub-year-group">
            <h3 class="pub-year-heading">${year}</h3>
            <div class="pub-list">${cards}</div>
          </div>`;
      })
      .join("");
  }

  scopeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeScope = btn.getAttribute("data-scope");
      scopeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderPublications();
    });
  });

  topicBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTopic = btn.getAttribute("data-topic");
      topicBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderPublications();
    });
  });

  if (pubContainer) {
    pubContainer.addEventListener("click", async (e) => {
      const figBtn = e.target.closest(".pub-thumb-btn");
      if (figBtn) {
        const src = figBtn.getAttribute("data-fig-src");
        const title = figBtn.getAttribute("data-fig-title") || "";
        if (src && typeof window.openPaperLightbox === "function") {
          window.openPaperLightbox(src, title);
        }
        return;
      }

      const toggleBtn = e.target.closest(".bibtex-toggle");
      if (toggleBtn) {
        const id = toggleBtn.getAttribute("data-bib");
        const box = document.getElementById(`bib-${id}`);
        if (box) {
          const isOpen = box.classList.toggle("open");
          toggleBtn.classList.toggle("active", isOpen);
        }
        return;
      }

      const copyBtn = e.target.closest(".bibtex-copy-btn");
      if (copyBtn) {
        const id = copyBtn.getAttribute("data-copy-bib");
        const pub = data.publications.find((p) => p.id === id);
        if (!pub) return;
        try {
          await navigator.clipboard.writeText(pub.bibtex);
        } catch (_) {
          const tmp = document.createElement("textarea");
          tmp.value = pub.bibtex;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }
        copyBtn.classList.add("copied");
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => {
          copyBtn.classList.remove("copied");
          copyBtn.textContent = "Copy";
        }, 1800);
      }
    });
  }

  // Update dynamic counts on scope buttons
  const allCountEl = document.getElementById("count-all");
  const selCountEl = document.getElementById("count-selected");
  if (allCountEl) allCountEl.textContent = data.publications.length;
  if (selCountEl) selCountEl.textContent = data.publications.filter((p) => p.selected).length;

  renderPublications();

  /* ------------------------------------------------------------------------
     Experience & Education
     ------------------------------------------------------------------------ */
  const expEl = document.getElementById("experience-timeline");
  if (expEl) {
    expEl.innerHTML = data.experience
      .map(
        (item) => `
        <div class="timeline-item">
          <div class="exp-header">
            <h3 class="exp-org">${item.org}</h3>
            <span class="exp-period">${item.period}</span>
          </div>
          <div class="exp-role-line">
            ${item.role}<span class="team"> · ${item.focus}</span>
          </div>
        </div>`
      )
      .join("");
  }

  const internEl = document.getElementById("internships-list");
  if (internEl && Array.isArray(data.internships)) {
    internEl.innerHTML = data.internships
      .map(
        (item) => `
        <div class="edu-item">
          <div>
            <div class="edu-school">${item.org}</div>
            <div class="edu-degree">${item.role} · ${item.focus}</div>
          </div>
          <span class="exp-period">${item.period}</span>
        </div>`
      )
      .join("");
  }

  const eduEl = document.getElementById("education-list");
  if (eduEl) {
    eduEl.innerHTML = data.education
      .map(
        (e) => `
        <div class="edu-item">
          <div>
            <div class="edu-school">${e.school}</div>
            <div class="edu-degree">${e.degree}</div>
          </div>
          <span class="exp-period">${e.period}</span>
        </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Academic Service
     ------------------------------------------------------------------------ */
  const serviceEl = document.getElementById("service-list");
  if (serviceEl && Array.isArray(data.service)) {
    serviceEl.innerHTML = data.service
      .map(
        (s) => `
        <div class="service-card">
          <div class="service-header">
            <h3 class="service-role">${s.role}</h3>
            <span class="exp-period">${s.period}</span>
          </div>
          <div class="service-venues">
            ${s.venues.map((v) => `<span class="service-pill">${v}</span>`).join("")}
          </div>
          ${s.note ? `<p class="service-note">${s.note}</p>` : ""}
        </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Open Source Projects & Honors
     ------------------------------------------------------------------------ */
  const projEl = document.getElementById("projects-grid");
  if (projEl) {
    projEl.innerHTML = data.projects
      .map(
        (p) => `
        <a class="project-card" href="${p.url}" target="_blank" rel="noopener">
          <div>
            <div class="project-top">
              <span class="project-name">${ICONS.github}${p.name}</span>
              <span class="project-tag">${p.tag}</span>
            </div>
            <p class="project-desc">${p.description}</p>
          </div>
        </a>`
      )
      .join("");
  }

  const honorsEl = document.getElementById("honors-list");
  if (honorsEl) {
    honorsEl.innerHTML = data.honors
      .map(
        (h) => `
        <li class="honor-item">
          <span class="honor-year">${h.year}</span>
          <div>
            <div class="honor-title">${h.title}</div>
            <div class="honor-detail">${h.detail}</div>
          </div>
        </li>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Beyond Research: Pet Gallery & Lightbox
     ------------------------------------------------------------------------ */
  const petsGridEl = document.getElementById("pets-grid");
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxName = document.getElementById("lightbox-name");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let activePetIndex = 0;
  let lightboxMode = "pet";

  function hideLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    lightboxEl.classList.remove("is-paper");
    document.body.style.overflow = "";
  }

  window.openPaperLightbox = (src, title) => {
    if (!lightboxEl) return;
    lightboxMode = "paper";
    lightboxEl.classList.add("is-paper");
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxName.textContent = title;
    lightboxCounter.textContent = "";
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
  };

  if (petsGridEl && Array.isArray(data.pets)) {
    petsGridEl.innerHTML = data.pets
      .map(
        (pet, idx) => `
        <button type="button" class="pet-card" data-pet-index="${idx}" aria-label="View photo of ${pet.name}">
          <div class="pet-img-wrap">
            <img src="${pet.src}" alt="${pet.alt}" loading="lazy" />
          </div>
          <span class="pet-name">${pet.name}</span>
        </button>`
      )
      .join("");

    function showLightbox(index) {
      if (!lightboxEl || !data.pets.length) return;
      lightboxMode = "pet";
      lightboxEl.classList.remove("is-paper");
      activePetIndex = (index + data.pets.length) % data.pets.length;
      const pet = data.pets[activePetIndex];
      lightboxImg.src = pet.src;
      lightboxImg.alt = pet.alt;
      lightboxName.textContent = pet.name;
      lightboxCounter.textContent = `${activePetIndex + 1} / ${data.pets.length}`;
      lightboxEl.hidden = false;
      document.body.style.overflow = "hidden";
    }

    petsGridEl.addEventListener("click", (e) => {
      const card = e.target.closest(".pet-card");
      if (!card) return;
      const idx = Number(card.getAttribute("data-pet-index"));
      if (!Number.isNaN(idx)) showLightbox(idx);
    });

    if (lightboxClose) lightboxClose.addEventListener("click", hideLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => {
      if (lightboxMode === "pet") showLightbox(activePetIndex - 1);
    });
    if (lightboxNext) lightboxNext.addEventListener("click", () => {
      if (lightboxMode === "pet") showLightbox(activePetIndex + 1);
    });

    if (lightboxEl) {
      lightboxEl.addEventListener("click", (e) => {
        if (e.target === lightboxEl) hideLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightboxEl || lightboxEl.hidden) return;
      if (e.key === "Escape") hideLightbox();
      else if (lightboxMode === "pet" && e.key === "ArrowLeft") showLightbox(activePetIndex - 1);
      else if (lightboxMode === "pet" && e.key === "ArrowRight") showLightbox(activePetIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     Active Navigation Highlight on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }
})();
