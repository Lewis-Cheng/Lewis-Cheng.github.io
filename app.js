/* ==========================================================================
   Lewis Cheng — Portfolio Controller (ES Module)
   QuestUI Design System × GelData Architecture × Motion for Vanilla JS
   ========================================================================== */

const DATA = window.PORTFOLIO_DATA;
const state = {
  category: "All",
  search: "",
  benchKey: "accuracy",
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Load official Motion JS from jsDelivr with safe graceful fallback
let motion = null;
try {
  motion = await import("https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm");
} catch {
  motion = null;
}

function safeAnimate(target, keyframes, options = {}) {
  if (reducedMotion || !motion || !motion.animate) return null;
  try {
    return motion.animate(target, keyframes, options);
  } catch {
    return null;
  }
}

// ---------- Toast & Clipboard ----------
let toastTimer;
function showToast(msg) {
  const el = qs("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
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
    showToast(`Copied ${label}`);
  } catch {
    showToast(`Copy: ${text}`);
  }
}

// ---------- Hero Stats + Motion Number Counters ----------
function renderHeroStats() {
  const wrap = qs("#hero-stats");
  if (!wrap) return;
  wrap.innerHTML = DATA.profile.stats
    .map(
      (s, i) => `
    <div class="stat-card">
      <div class="stat-num" id="stat-num-${i}">0${esc(s.suffix)}</div>
      <div class="stat-label">${esc(s.label)}</div>
    </div>`
    )
    .join("");

  DATA.profile.stats.forEach((s, i) => {
    const el = qs(`#stat-num-${i}`);
    if (!el) return;
    if (reducedMotion || !motion || !motion.animate) {
      el.textContent = s.target.toFixed(s.decimals) + s.suffix;
      return;
    }
    motion.animate(0, s.target, {
      duration: 1.25,
      delay: 0.12 * i,
      ease: "circOut",
      onUpdate: (latest) => {
        el.textContent = latest.toFixed(s.decimals) + s.suffix;
      },
    });
  });
}

// ---------- GelData Zig-Zag Flagship Projects ----------
function renderFlagshipSpine() {
  const spine = qs("#flagship-spine");
  if (!spine) return;

  const flagships = DATA.flagshipIds
    .map((id) => DATA.projects.find((p) => p.id === id))
    .filter(Boolean);

  const stepsHtml = flagships
    .map((p, idx) => {
      const side = idx % 2 === 0 ? "left" : "right";
      const tabs = p.tabs || [];
      const chipCls = p.rarity === "LEGENDARY" ? "chip-legendary" : "chip-warning";
      return `
      <div class="spine-step ${side} reveal-step">
        <div class="spine-content">
          <article class="q-card-elevated quest-card">
            <div class="quest-meta">
              <span class="quest-num">PROJECT ${esc(p.index)} · ${esc(p.category)}</span>
              <span class="chip ${chipCls}">${esc(p.rarity)}</span>
            </div>
            <h3 class="quest-title">${esc(p.title)}</h3>
            <p class="quest-desc">${esc(p.oneLiner)}</p>

            ${
              tabs.length
                ? `
              <div class="tabbed-panel" data-project-tabs="${esc(p.id)}">
                <div class="panel-tabs" role="tablist">
                  ${tabs
                    .map(
                      (t, tIdx) =>
                        `<button class="panel-tab ${tIdx === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${tIdx === 0}" data-tab-idx="${tIdx}">${esc(t.label)}</button>`
                    )
                    .join("")}
                </div>
                <pre class="panel-code">${esc(tabs[0].code)}</pre>
              </div>`
                : ""
            }

            <div class="quest-actions">
              <button class="btn btn-sm btn-primary" type="button" data-open-project="${esc(p.id)}">Technical Brief</button>
              <a class="btn btn-sm btn-secondary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
                View on GitHub →
              </a>
            </div>
          </article>
        </div>
        <div class="spine-node" aria-hidden="true">
          <span class="spine-orb"></span>
        </div>
      </div>`;
    })
    .join("");

  spine.innerHTML = `
    <div class="spine-line-bg" aria-hidden="true"></div>
    <div class="spine-line-fill" id="spine-line-fill" aria-hidden="true"></div>
    ${stepsHtml}
    <div class="spine-cap">ALL 11<br/>REPOS</div>`;

  // Bind interactive tab switching inside each flagship card
  qsa("[data-project-tabs]", spine).forEach((panel) => {
    const pid = panel.getAttribute("data-project-tabs");
    const project = DATA.projects.find((item) => item.id === pid);
    const codeEl = qs(".panel-code", panel);
    const tabBtns = qsa(".panel-tab", panel);
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-tab-idx"));
        tabBtns.forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        if (codeEl && project?.tabs?.[idx]) {
          codeEl.textContent = project.tabs[idx].code;
          safeAnimate(codeEl, { opacity: [0.2, 1], y: [4, 0] }, { duration: 0.25 });
        }
      });
    });
  });

  qsa("[data-open-project]", spine).forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")));
  });
}

// ---------- Filterable Full Repository Archive (All 11) ----------
function renderFilterChips() {
  const wrap = qs("#filter-chips");
  if (!wrap) return;
  wrap.innerHTML = DATA.categories
    .map((cat) => {
      const count =
        cat === "All"
          ? DATA.projects.length
          : DATA.projects.filter((p) => p.category === cat).length;
      return `<button class="chip chip-filter ${cat === state.category ? "active" : ""}" type="button" data-cat="${esc(cat)}">${esc(cat)} (${count})</button>`;
    })
    .join("");

  qsa(".chip-filter", wrap).forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.getAttribute("data-cat");
      renderFilterChips();
      renderArchiveGrid();
    });
  });
}

function renderArchiveGrid() {
  const grid = qs("#archive-grid");
  if (!grid) return;

  const q = state.search.trim().toLowerCase();
  const list = DATA.projects.filter((p) => {
    const catOk = state.category === "All" || p.category === state.category;
    if (!catOk) return false;
    if (!q) return true;
    return [p.title, p.oneLiner, p.category, p.repoName, ...p.stack]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">No repositories matched <strong>${esc(state.search)}</strong> in <em>${esc(state.category)}</em>.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const rarityCls =
        p.rarity === "LEGENDARY"
          ? "chip-legendary"
          : p.rarity === "RARE"
          ? "chip-warning"
          : "chip-success";
      return `
      <article class="q-card archive-card">
        <div class="quest-meta">
          <span class="quest-num">${esc(p.index)} · ${esc(p.category)}</span>
          <span class="chip ${rarityCls}">${esc(p.year)}</span>
        </div>
        <h4 class="archive-card-title">${esc(p.title)}</h4>
        <span class="archive-metric">${esc(p.metricHeadline)}</span>
        <p class="archive-desc">${esc(p.oneLiner)}</p>
        <div class="tag-row">
          ${p.stack.slice(0, 4).map((t) => `<span class="tag-mono">${esc(t)}</span>`).join("")}
        </div>
        <div class="archive-footer">
          <button class="btn btn-sm btn-ghost" type="button" data-open-project="${esc(p.id)}">Technical Brief</button>
          <a class="announce-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">GitHub →</a>
        </div>
      </article>`;
    })
    .join("");

  qsa("[data-open-project]", grid).forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")));
  });

  safeAnimate(
    qsa(".archive-card", grid),
    { opacity: [0, 1], y: [14, 0] },
    {
      duration: 0.32,
      delay: motion && motion.stagger ? motion.stagger(0.035) : 0,
    }
  );
}

// ---------- GelData Hub-and-Spoke Architecture ----------
function renderHubArchitecture() {
  const leftEl = qs("#hub-left");
  const centerEl = qs("#hub-center");
  const rightEl = qs("#hub-right");
  if (!leftEl || !centerEl || !rightEl) return;

  const makePill = (p, openFirst = false) => `
    <div class="accordion-pill ${openFirst ? "open" : ""}">
      <button class="accordion-trigger" type="button" aria-expanded="${openFirst}">
        <span>${esc(p.title)}</span>
        <span class="acc-icon">${openFirst ? "−" : "+"}</span>
      </button>
      <div class="accordion-body">
        <ul class="accordion-list">
          ${p.items.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      </div>
    </div>`;

  leftEl.innerHTML = DATA.architecture.leftPillars.map((p, i) => makePill(p, i === 0)).join("");
  rightEl.innerHTML = DATA.architecture.rightPillars.map((p, i) => makePill(p, i === 0)).join("");

  centerEl.innerHTML = `
    <div class="hub-emblem">Lewis Cheng · Core Stack</div>
    <div class="hub-layers">
      ${DATA.architecture.centerLayers
        .map(
          (l) =>
            `<div class="hub-layer ${l.tone === "gold" ? "gold" : l.tone === "crimson" ? "crimson" : ""}">${esc(l.label)}</div>`
        )
        .join("")}
    </div>`;

  qsa(".accordion-pill").forEach((pill) => {
    const trigger = qs(".accordion-trigger", pill);
    const body = qs(".accordion-body", pill);
    const icon = qs(".acc-icon", pill);
    trigger.addEventListener("click", () => {
      const opening = !pill.classList.contains("open");
      pill.classList.toggle("open", opening);
      trigger.setAttribute("aria-expanded", String(opening));
      icon.textContent = opening ? "−" : "+";
      if (opening) {
        safeAnimate(body, { opacity: [0, 1], y: [-6, 0] }, { duration: 0.25 });
      }
    });
  });
}

// ---------- GelData Interactive Benchmarks Bar Chart ----------
function renderBenchmarks() {
  const wrap = qs("#bench-bars");
  const noteEl = qs("#bench-note");
  const select = qs("#bench-select");
  if (!wrap || !noteEl) return;

  const ds = DATA.benchmarks[state.benchKey] || DATA.benchmarks.accuracy;
  noteEl.textContent = ds.note;

  wrap.innerHTML = ds.items
    .map(
      (item) => `
    <div class="bench-row">
      <div class="bench-name">${esc(item.label)}</div>
      <div class="bench-track">
        <div class="bench-fill ${item.highlight ? "highlight" : ""}" data-pct="${Math.max(6, Math.min(100, (item.value / ds.max) * 100)).toFixed(1)}"></div>
      </div>
      <div class="bench-val">${esc(item.display)}</div>
    </div>`
    )
    .join("");

  qsa(".bench-fill", wrap).forEach((bar, i) => {
    const pct = bar.getAttribute("data-pct");
    if (reducedMotion || !motion || !motion.animate) {
      bar.style.width = `${pct}%`;
    } else {
      motion.animate(bar, { width: ["0%", `${pct}%`] }, { duration: 0.65, delay: 0.06 * i, ease: "circOut" });
    }
  });

  if (select && !select.dataset.bound) {
    select.dataset.bound = "1";
    select.addEventListener("change", (e) => {
      state.benchKey = e.target.value;
      renderBenchmarks();
    });
  }
}

// ---------- Certifications ----------
function renderCertifications() {
  const grid = qs("#certs-grid");
  if (!grid) return;
  grid.innerHTML = DATA.certifications
    .map(
      (c) => `
    <article class="q-card cert-card">
      <div class="cert-top">
        <span class="chip chip-success">Verified · ${esc(c.issuer)}</span>
        <span class="cert-id">${esc(c.date)}</span>
      </div>
      <h4 class="cert-title">${esc(c.title)}</h4>
      <div class="cert-id-row">
        <span class="cert-id">ID: ${esc(c.credentialId)}</span>
        <button class="btn btn-sm btn-secondary" type="button" data-copy-cred="${esc(c.credentialId)}">Copy</button>
      </div>
    </article>`
    )
    .join("");

  qsa("[data-copy-cred]", grid).forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-cred"), "Credential ID"));
  });
}

// ---------- Bottom Experience & Education ----------
function renderExperienceAndEducation() {
  const eduEl = qs("#education-list");
  if (eduEl) {
    eduEl.innerHTML = DATA.education
      .map(
        (e) => `
      <article class="q-card-elevated">
        <div class="cert-top">
          <span class="chip chip-warning">${esc(e.period)}</span>
          <span class="cert-id">${esc(e.location)}</span>
        </div>
        <h4 class="edu-degree">${esc(e.degree)}</h4>
        <div class="edu-school">${esc(e.institution)}</div>
        <p class="exp-desc">${esc(e.details)}</p>
      </article>`
      )
      .join("");
  }

  const expEl = qs("#experience-list");
  if (expEl) {
    expEl.innerHTML = DATA.experience
      .map(
        (ex) => `
      <article class="exp-row">
        <div class="exp-row-top">
          <h4 class="exp-role">${esc(ex.role)}</h4>
          <span class="exp-period">${esc(ex.period)}</span>
        </div>
        <div class="exp-org">${esc(ex.organization)}${ex.localName ? ` · ${esc(ex.localName)}` : ""} · ${esc(ex.type)} · ${esc(ex.location)}</div>
        <p class="exp-desc">${esc(ex.description)}</p>
        <div class="tag-row">
          ${ex.skills.map((s) => `<span class="tag-mono">${esc(s)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }
}

// ---------- Contact Emails & Quick Message Form ----------
function renderContact() {
  const emailsEl = qs("#contact-emails");
  if (emailsEl) {
    emailsEl.innerHTML = DATA.profile.emails
      .map(
        (e) => `
      <div class="email-row">
        <div>
          <div class="email-label">${esc(e.label)}</div>
          <div class="email-addr">${esc(e.address)}</div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0">
          <button class="btn btn-sm btn-secondary" type="button" data-copy-email="${esc(e.address)}">Copy</button>
          <a class="btn btn-sm btn-primary" href="mailto:${esc(e.address)}">Mail</a>
        </div>
      </div>`
      )
      .join("");

    qsa("[data-copy-email]", emailsEl).forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-email"), "Email"));
    });
  }

  const form = qs("#contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = qs("#cf-name").value.trim();
      const email = qs("#cf-email").value.trim();
      const msg = qs("#cf-msg").value.trim();
      const err = qs("#cf-error");
      if (!name || !email || !msg || !email.includes("@")) {
        err.textContent = "Please enter your name, a valid email address, and a message.";
        return;
      }
      err.textContent = "";
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
      window.location.href = `mailto:dataworkch@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening email client…");
      form.reset();
    });
  }
}

// ---------- Ornate Technical Brief Modal ----------
let lastFocus = null;
function openProjectModal(id) {
  const p = DATA.projects.find((item) => item.id === id);
  if (!p) return;
  lastFocus = document.activeElement;
  const content = qs("#modal-content");
  const chipCls = p.rarity === "LEGENDARY" ? "chip-legendary" : "chip-warning";
  content.innerHTML = `
    <span class="chip ${chipCls}">${esc(p.rarity)} · ${esc(p.category)} · ${esc(p.year)}</span>
    <h2 class="modal-title" id="modal-title">${esc(p.title)}</h2>
    <p class="quest-desc">${esc(p.abstract)}</p>
    <div class="modal-metrics">
      ${p.metrics
        .map(
          (m) => `
        <div class="modal-metric">
          <div class="modal-metric-val">${esc(m.value)}</div>
          <div class="modal-metric-label">${esc(m.label)}</div>
        </div>`
        )
        .join("")}
    </div>
    <div class="modal-sub">Architecture &amp; Methodology</div>
    <ul class="modal-list">
      ${p.methodology.map((step) => `<li>${esc(step)}</li>`).join("")}
    </ul>
    <div class="modal-sub">Technologies</div>
    <div class="tag-row">
      ${p.stack.map((t) => `<span class="tag-mono">${esc(t)}</span>`).join("")}
    </div>
    <div class="modal-actions">
      <span class="cert-id">Lewis-Cheng/${esc(p.repoName)}</span>
      <a class="btn btn-md btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Open Repository →</a>
    </div>`;

  const bd = qs("#project-modal");
  const dialog = qs(".modal-dialog", bd);
  bd.classList.add("open");
  bd.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  safeAnimate(dialog, { opacity: [0, 1], scale: [0.96, 1], y: [10, 0] }, { duration: 0.28, ease: "easeOut" });
  qs("#modal-close")?.focus();
}

function closeModal() {
  const bd = qs("#project-modal");
  if (!bd || !bd.classList.contains("open")) return;
  bd.classList.remove("open");
  bd.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
}

function initModal() {
  qs("#modal-close")?.addEventListener("click", closeModal);
  qs("#project-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// ---------- Scroll-Linked Motion & Navigation ----------
function initMotionAndNav() {
  const navbar = qs("#navbar");
  const progress = qs("#scroll-progress");
  const spineFill = qs("#spine-line-fill");
  const sections = qsa("main section[id]");
  const navLinks = qsa(".nav-link");

  // Scroll-linked top bar using Motion if available, fallback otherwise
  if (!reducedMotion && motion && motion.scroll && progress) {
    motion.scroll(motion.animate(progress, { scaleX: [0, 1] }, { ease: "linear" }));
  }

  // Scroll-linked golden zig-zag spine beam inside #projects
  const spineWrap = qs("#flagship-spine");
  if (!reducedMotion && motion && motion.scroll && spineFill && spineWrap) {
    motion.scroll(motion.animate(spineFill, { scaleY: [0, 1] }, { ease: "linear" }), {
      target: spineWrap,
      offset: ["start 70%", "end 70%"],
    });
  } else if (spineFill) {
    spineFill.style.transform = "translateX(-50%) scaleY(1)";
  }

  // In-view dignified reveal for zig-zag steps
  if (!reducedMotion && motion && motion.inView) {
    qsa(".reveal-step").forEach((el) => {
      motion.inView(
        el,
        () => {
          safeAnimate(el, { opacity: [0.15, 1], y: [18, 0] }, { duration: 0.42, ease: "easeOut" });
        },
        { amount: 0.08 }
      );
    });
  }

  function onScroll() {
    const y = window.scrollY;
    navbar?.classList.toggle("scrolled", y > 20);
    if (!motion || !motion.scroll) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && max > 0) progress.style.transform = `scaleX(${Math.min(1, y / max)})`;
    }
    let current = "";
    for (const s of sections) {
      if (y + 180 >= s.offsetTop) current = s.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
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
}

// ---------- Subtle 3D Golden / Royal-Purple Point Cloud Hero Canvas ----------
function initHeroCanvas() {
  const canvas = qs("#hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const N = 120;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const pts = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const j = 0.9 + Math.sin(i * 9.31) * 0.12;
    return {
      x: Math.cos(theta) * r * j,
      y: y * j,
      z: Math.sin(theta) * r * j,
      s: 1.5 + (i % 4) * 0.5,
      tone: i % 5 === 0 ? "purple" : i % 3 === 0 ? "crimson" : "gold",
    };
  });

  let angle = 0;
  let mx = 0;
  let my = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = Math.max(320, rect.width);
    h = Math.max(420, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  window.addEventListener(
    "pointermove",
    (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 0.5;
      my = (e.clientY / window.innerHeight - 0.5) * 0.35;
    },
    { passive: true }
  );
  resize();

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const cosY = Math.cos(angle + mx);
    const sinY = Math.sin(angle + mx);
    const cosX = Math.cos(0.24 + my);
    const sinX = Math.sin(0.24 + my);
    const cx = w * 0.5;
    const cy = h * 0.46;
    const scale = Math.min(w, h) * 0.44;
    const fov = 3.2;

    const proj = pts.map((p) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      const persp = fov / (fov + z2 + 1.1);
      return { sx: cx + x1 * scale * persp, sy: cy + y2 * scale * persp, z: z2, s: p.s * persp, tone: p.tone, persp };
    });

    ctx.lineWidth = 0.7;
    for (let i = 0; i < proj.length; i += 3) {
      const a = proj[i];
      for (let j = i + 1; j < Math.min(i + 9, proj.length); j++) {
        const b = proj[j];
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < 92) {
          ctx.strokeStyle = `rgba(202, 138, 4, ${((1 - d / 92) * 0.16).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    for (const p of proj) {
      const a = Math.max(0.14, Math.min(0.65, (1.4 - p.z) * 0.36));
      const rgb = p.tone === "purple" ? "147, 51, 234" : p.tone === "crimson" ? "185, 28, 28" : "202, 138, 4";
      ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, p.s * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reducedMotion) {
      angle += 0.0018;
      requestAnimationFrame(frame);
    }
  }
  frame();
}

// ---------- Boot ----------
renderHeroStats();
renderFlagshipSpine();
renderFilterChips();
renderArchiveGrid();
renderHubArchitecture();
renderBenchmarks();
renderCertifications();
renderExperienceAndEducation();
renderContact();
initModal();
initMotionAndNav();
initHeroCanvas();

qs("#archive-search")?.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderArchiveGrid();
});

const yearEl = qs("#footer-year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
