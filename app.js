/* ==========================================================================
   Lewis Cheng — Portfolio App Controller
   Interactive 3D Point-Cloud Canvas, Filters, Technical Brief Modal & Theme
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const state = {
    category: "All",
    search: "",
    starsByRepo: {},
  };

  // Safe HTML escaping
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Toast ----------
  let toastTimer;
  function showToast(msg) {
    const el = qs("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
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
      showToast(`Copy manually: ${text}`);
    }
  }

  // ---------- Theme ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("lc-theme", theme);
    const btn = qs("#theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to dark mode" : "Switch to light mode"
      );
      btn.innerHTML =
        theme === "light"
          ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`
          : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`;
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("lc-theme");
    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    applyTheme(initial);
    const btn = qs("#theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }
  }

  // ---------- Render Sections ----------
  function renderHeroStats() {
    const container = qs("#hero-stats");
    if (!container) return;
    container.innerHTML = DATA.profile.highlights
      .map(
        (h) => `
      <div class="stat-box">
        <div class="stat-value">${esc(h.value)}</div>
        <div class="stat-label">${esc(h.label)}</div>
      </div>`
      )
      .join("");
  }

  function renderPillars() {
    const grid = qs("#pillars-grid");
    if (!grid) return;
    grid.innerHTML = DATA.researchPillars
      .map(
        (p) => `
      <article class="spotlight-card pillar-card reveal">
        <div class="pillar-index">AREA ${esc(p.index)}</div>
        <h3 class="pillar-title">${esc(p.title)}</h3>
        <p class="pillar-desc">${esc(p.description)}</p>
        <div class="tag-row">
          ${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderFilterTabs() {
    const wrap = qs("#filter-tabs");
    if (!wrap) return;
    wrap.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat === "All"
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.category === cat).length;
        return `<button class="filter-tab ${cat === state.category ? "active" : ""}" data-cat="${esc(cat)}" type="button">${esc(cat)} <span style="opacity:.6;margin-left:4px">${count}</span></button>`;
      })
      .join("");
    qsa(".filter-tab", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat");
        renderFilterTabs();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = qs("#projects-grid");
    if (!grid) return;

    const q = state.search.trim().toLowerCase();
    const list = DATA.projects.filter((p) => {
      const catOk = state.category === "All" || p.category === state.category;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.oneLiner,
        p.category,
        p.metricHeadline,
        p.repoName,
        ...p.stack,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    grid.classList.toggle("all-mode", state.category === "All" && !q);
    grid.classList.toggle("has-featured", state.category !== "All" || Boolean(q));

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">No projects matched <strong>${esc(state.search)}</strong> in <em>${esc(state.category)}</em>. Try clearing the search filter.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((p, idx) => {
        const stars = state.starsByRepo[p.repoName] || 0;
        const makeWide =
          state.category === "All" && !q && (p.id === "finbert-lora-rag-sentiment" || p.id === "kaggle-umud");
        return `
      <article class="spotlight-card project-card ${makeWide ? "featured-wide" : ""} reveal visible" style="transition-delay:${Math.min(idx * 35, 240)}ms">
        <div class="project-top">
          <span class="project-index">${esc(p.index)} · ${esc(p.category)}</span>
          <span class="project-badges">
            ${p.featured ? `<span class="badge-featured">Featured</span>` : ""}
            <span class="project-year">${esc(p.year)}</span>
          </span>
        </div>
        <h3 class="project-title">${esc(p.title)}</h3>
        <span class="project-metric">${esc(p.metricHeadline)}</span>
        <p class="project-desc">${esc(p.oneLiner)}</p>
        <div class="tag-row">
          ${p.stack.slice(0, makeWide ? 6 : 4).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
        <div class="project-footer">
          <button class="btn btn-ghost" type="button" data-open-project="${esc(p.id)}">Technical Brief</button>
          <div style="display:flex;align-items:center;gap:12px">
            ${stars > 0 ? `<span class="project-star" title="GitHub Stars">★ ${stars}</span>` : ""}
            <a class="hero-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(p.repoName)} on GitHub">
              <span>GitHub</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
            </a>
          </div>
        </div>
      </article>`;
      })
      .join("");

    qsa("[data-open-project]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")));
    });
    attachSpotlights(grid);
  }

  function renderEducationAndExperience() {
    const eduWrap = qs("#education-list");
    if (eduWrap) {
      eduWrap.innerHTML = DATA.education
        .map(
          (e) => `
        <article class="spotlight-card edu-card reveal">
          <div class="edu-period">${esc(e.period)} · ${esc(e.location)}</div>
          <h3 class="edu-degree">${esc(e.degree)}</h3>
          <div class="edu-school">${esc(e.institution)}</div>
          <p class="edu-details">${esc(e.details)}</p>
        </article>`
        )
        .join("");
    }

    const expWrap = qs("#experience-list");
    if (expWrap) {
      expWrap.innerHTML = DATA.experience
        .map(
          (ex) => `
        <article class="spotlight-card timeline-item reveal">
          <div class="exp-header">
            <h3 class="exp-role">${esc(ex.role)}</h3>
            <span class="exp-period">${esc(ex.period)}</span>
          </div>
          <div class="exp-org">
            ${esc(ex.organization)}${ex.localName ? ` · ${esc(ex.localName)}` : ""} · ${esc(ex.type)} · ${esc(ex.location)}
          </div>
          <p class="exp-desc">${esc(ex.description)}</p>
          <div class="tag-row">
            ${ex.skills.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
          </div>
        </article>`
        )
        .join("");
    }
  }

  function renderCertifications() {
    const grid = qs("#certs-grid");
    if (!grid) return;
    grid.innerHTML = DATA.certifications
      .map(
        (c) => `
      <article class="spotlight-card cert-card reveal">
        <div class="cert-issuer-row">
          <span class="cert-issuer">${esc(c.issuer)}</span>
          <span class="cert-date">${esc(c.date)}</span>
        </div>
        <h3 class="cert-title">${esc(c.title)}</h3>
        <div class="cert-id-row">
          <span class="cert-id">ID: ${esc(c.credentialId)}</span>
          <button class="copy-mini" type="button" data-copy-cred="${esc(c.credentialId)}">Copy ID</button>
        </div>
      </article>`
      )
      .join("");

    qsa("[data-copy-cred]", grid).forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-cred"), "Credential ID"));
    });
  }

  function renderSkills() {
    const grid = qs("#skills-grid");
    if (!grid) return;
    grid.innerHTML = DATA.skillGroups
      .map(
        (g) => `
      <article class="spotlight-card skill-group reveal">
        <div class="skill-group-header">
          <span class="skill-dot ${esc(g.accent)}"></span>
          <h3 class="skill-group-title">${esc(g.group)}</h3>
        </div>
        <div class="tag-row">
          ${g.items.map((item) => `<span class="skill-pill">${esc(item)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderContactEmails() {
    const wrap = qs("#contact-emails");
    if (!wrap) return;
    wrap.innerHTML = DATA.profile.emails
      .map(
        (e) => `
      <div class="email-card">
        <div>
          <div class="email-label">${esc(e.label)}</div>
          <div class="email-addr">${esc(e.address)}</div>
          <div class="email-note">${esc(e.note)}</div>
        </div>
        <div class="email-actions">
          <button class="copy-mini" type="button" data-copy-email="${esc(e.address)}">Copy</button>
          <a class="copy-mini" href="mailto:${esc(e.address)}">Email</a>
        </div>
      </div>`
      )
      .join("");

    qsa("[data-copy-email]", wrap).forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-email"), "Email"));
    });
  }

  // ---------- Technical Brief Modal ----------
  const modalBackdrop = () => qs("#project-modal");
  let lastFocused = null;

  function openProjectModal(id) {
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;
    lastFocused = document.activeElement;
    const content = qs("#modal-content");
    content.innerHTML = `
      <div class="modal-kicker">Technical Brief · ${esc(p.category)} · ${esc(p.year)}</div>
      <h2 class="modal-title" id="modal-title">${esc(p.title)}</h2>
      <p class="modal-abstract">${esc(p.abstract)}</p>
      <div class="modal-metrics">
        ${p.metrics
          .map(
            (m) => `
          <div class="modal-metric-box">
            <div class="modal-metric-val">${esc(m.value)}</div>
            <div class="modal-metric-label">${esc(m.label)}</div>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal-section-title">Architecture &amp; Methodology</div>
      <ul class="modal-list">
        ${p.methodology.map((step) => `<li>${esc(step)}</li>`).join("")}
      </ul>
      <div class="modal-section-title">Technologies</div>
      <div class="tag-row">
        ${p.stack.map((t) => `<span class="tag tag-gold">${esc(t)}</span>`).join("")}
      </div>
      <div class="modal-actions">
        <span class="cert-id">repo: Lewis-Cheng/${esc(p.repoName)}</span>
        <a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
          View Repository on GitHub
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </a>
      </div>`;
    const bd = modalBackdrop();
    bd.classList.add("open");
    bd.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = qs("#modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const bd = modalBackdrop();
    if (!bd || !bd.classList.contains("open")) return;
    bd.classList.remove("open");
    bd.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function initModal() {
    const bd = modalBackdrop();
    if (!bd) return;
    qs("#modal-close")?.addEventListener("click", closeProjectModal);
    bd.addEventListener("click", (e) => {
      if (e.target === bd) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  // ---------- Spotlight Hover ----------
  function attachSpotlights(root = document) {
    qsa(".spotlight-card", root).forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // ---------- Scroll Effects & Nav ----------
  function initScrollAndNav() {
    const navbar = qs("#navbar");
    const progress = qs("#scroll-progress");
    const sections = qsa("main section[id]");
    const navLinks = qsa(".nav-link");

    function onScroll() {
      const y = window.scrollY;
      navbar?.classList.toggle("scrolled", y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && max > 0) {
        progress.style.width = `${Math.min(100, (y / max) * 100)}%`;
      }
      let current = "";
      for (const sec of sections) {
        if (y + 180 >= sec.offsetTop) current = sec.id;
      }
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const toggle = qs("#menu-toggle");
    const drawer = qs("#mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      qsa("a", drawer).forEach((a) =>
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }

    // Reveal observer
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    qsa(".reveal").forEach((el) => io.observe(el));
  }

  // ---------- Interactive 3D Point-Cloud / Neural Lattice Canvas ----------
  function initHeroCanvas() {
    const canvas = qs("#hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Generate Fibonacci sphere point cloud inspired by 3D Reconstruction / Gaussian Splatting
    const N = 150;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const jitter = 0.88 + Math.sin(i * 12.9898) * 0.14;
      pts.push({
        x: Math.cos(theta) * radiusAtY * jitter,
        y: y * jitter,
        z: Math.sin(theta) * radiusAtY * jitter,
        s: 1.4 + (i % 5) * 0.52,
        tone: i % 7 === 0 ? "gold" : i % 3 === 0 ? "cyan" : "indigo",
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let angle = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(320, rect.width);
      h = Math.max(420, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    resize();

    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.65;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
      },
      { passive: true }
    );

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";

      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      const rotY = angle + mouseX;
      const rotX = 0.28 + mouseY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Anchor cloud slightly to the right on wide screens
      const cx = w > 980 ? w * 0.72 : w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * (w > 980 ? 0.37 : 0.34);
      const fov = 3.1;

      const projected = pts.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const persp = fov / (fov + z2 + 1.1);
        return {
          sx: cx + x1 * scale * persp,
          sy: cy + y2 * scale * persp,
          z: z2,
          persp,
          s: p.s * persp,
          tone: p.tone,
        };
      });

      projected.sort((a, b) => b.z - a.z);

      // Subtle connecting edges (neural mesh aesthetic)
      const edgeMaxDist = w > 980 ? 78 : 62;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < projected.length; i += 2) {
        const a = projected[i];
        if (a.z > 0.7) continue;
        for (let j = i + 1; j < Math.min(i + 10, projected.length); j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < edgeMaxDist) {
            const alpha = (1 - dist / edgeMaxDist) * (isLight ? 0.14 : 0.22) * a.persp;
            ctx.strokeStyle = isLight
              ? `rgba(67, 56, 202, ${alpha.toFixed(3)})`
              : `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw Gaussian-splat-like glowing points
      for (const p of projected) {
        const depthAlpha = Math.max(0.16, Math.min(0.92, (1.4 - p.z) * 0.48));
        const alpha = isLight ? depthAlpha * 0.58 : depthAlpha * 0.78;
        let rgb = isLight ? "67, 56, 202" : "129, 140, 248";
        if (p.tone === "gold") rgb = isLight ? "154, 113, 22" : "217, 184, 91";
        else if (p.tone === "cyan") rgb = isLight ? "3, 105, 161" : "56, 189, 248";

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.s * 1.15, 0, Math.PI * 2);
        ctx.fill();

        if (!isLight && p.z < 0.15) {
          ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.s * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        angle += 0.0022;
        requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();
  }

  // ---------- Optional Non-Blocking GitHub Stars Hydrator ----------
  async function hydrateGitHubStars() {
    try {
      const res = await fetch("https://api.github.com/users/Lewis-Cheng/repos?per_page=100");
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos)) return;
      let anyStars = false;
      for (const r of repos) {
        if (r && r.name && r.stargazers_count > 0) {
          state.starsByRepo[r.name] = r.stargazers_count;
          anyStars = true;
        }
      }
      if (anyStars) renderProjects();
    } catch {
      // Silently ignore offline / rate-limited calls
    }
  }

  // ---------- Boot ----------
  function init() {
    initTheme();
    renderHeroStats();
    renderPillars();
    renderFilterTabs();
    renderProjects();
    renderEducationAndExperience();
    renderCertifications();
    renderSkills();
    renderContactEmails();
    initModal();
    attachSpotlights();
    initScrollAndNav();
    initHeroCanvas();

    const search = qs("#project-search");
    if (search) {
      search.addEventListener("input", (e) => {
        state.search = e.target.value;
        renderProjects();
      });
    }

    const yearEl = qs("#footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    hydrateGitHubStars();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
