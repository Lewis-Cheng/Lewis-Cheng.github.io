/* ==========================================================================
   Lewis Cheng — Bright Gallery Sans Portfolio Controller (ES Module)
   Motion JS Animations + 4 Interactive Inline SVG Data Graphs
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
    showToast(`Copied ${label}`);
  } catch {
    showToast(`Copy: ${text}`);
  }
}

// ---------- Hero Self-Description + IBM Certifications ----------
function renderHeroProfileAndCerts() {
  const aboutCard = qs("#hero-about-card");
  if (aboutCard) {
    const sd = DATA.profile.selfDescription;
    aboutCard.innerHTML = `
      <div class="dossier-head">
        <span class="dossier-kicker">${esc(sd.eyebrow)}</span>
        <span class="chip chip-gold">CityU Hong Kong</span>
      </div>
      <h2 class="self-desc-title">${esc(sd.title)}</h2>
      <p class="self-desc-lead">${esc(sd.lead)}</p>
      ${sd.paragraphs.map((p) => `<p class="self-desc-p">${esc(p)}</p>`).join("")}
      <div class="self-desc-chips">
        ${sd.chips.map((c, idx) => `<span class="chip ${idx === 0 ? "chip-gold" : idx === 2 ? "chip-purple" : "chip-blue"}">${esc(c)}</span>`).join("")}
      </div>`;
  }

  const certCard = qs("#hero-credentials");
  if (certCard) {
    certCard.innerHTML = `
      <div class="dossier-head">
        <span class="dossier-kicker emerald">Verified Credentials</span>
        <span class="chip chip-emerald">${DATA.certifications.length} IBM Certs</span>
      </div>
      <div class="hero-cert-list">
        ${DATA.certifications
          .map(
            (c) => `
          <div class="hero-cert-item">
            <div class="hero-cert-main">
              <div class="hero-cert-name">${esc(c.title)}</div>
              <div class="hero-cert-meta">${esc(c.issuer)} · ${esc(c.date)} · ID: ${esc(c.credentialId)}</div>
            </div>
            <button class="hero-cert-copy" type="button" data-copy-cred="${esc(c.credentialId)}">Copy</button>
          </div>`
          )
          .join("")}
      </div>`;

    qsa("[data-copy-cred]", certCard).forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-cred"), "Credential ID"));
    });
  }
}

// ---------- Scroll-Activated Blurred ML Pipeline Backdrop Behind #projects ----------
function initProjectsPipelineBackdrop() {
  const bg = qs("#projects-pipeline-bg");
  const projSection = qs("#projects");
  if (!bg || !projSection) return;

  bg.innerHTML = `
    <svg id="pipeline-svg" viewBox="0 0 1440 860" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="pGoldBlue" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#CA8A04"/>
          <stop offset="50%" stop-color="#6D28D9"/>
          <stop offset="100%" stop-color="#2563EB"/>
        </linearGradient>
        <linearGradient id="pPurpleGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6D28D9"/>
          <stop offset="100%" stop-color="#16A34A"/>
        </linearGradient>
      </defs>

      <!-- Subtle grid dots -->
      <pattern id="pipeDots" width="36" height="36" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.4" fill="#CBD5E1"/>
      </pattern>
      <rect width="1440" height="860" fill="url(#pipeDots)" opacity="0.5"/>

      <!-- Main Curved Flow Conduits -->
      <path d="M160 190 C280 190, 290 290, 410 290 C530 290, 560 180, 690 180 C820 180, 860 320, 990 320 C1120 320, 1140 210, 1270 210" stroke="url(#pGoldBlue)" stroke-width="3.5" class="pipe-flow"/>
      <path d="M160 440 C300 440, 300 290, 410 290 C540 290, 550 520, 690 520 C840 520, 850 320, 990 320 C1120 320, 1130 560, 1270 560" stroke="url(#pPurpleGreen)" stroke-width="3" class="pipe-flow"/>
      <path d="M160 660 C290 660, 310 560, 430 560 C560 560, 560 520, 690 520 C840 520, 850 670, 1000 670 C1130 670, 1160 560, 1270 560" stroke="#94A3B8" stroke-width="2.5" class="pipe-flow"/>

      <!-- Stage 1: Raw Inputs -->
      <g transform="translate(50, 140)">
        <rect width="205" height="96" rx="12" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
        <text x="18" y="34" fill="#854D0E" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">01 · RAW INPUTS</text>
        <text x="18" y="58" fill="#374151" font-family="Inter, sans-serif" font-size="13">Consumer Video · Ultrasound</text>
        <text x="18" y="78" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">Financial Text · Mel Audio</text>
      </g>
      <g transform="translate(50, 390)">
        <rect width="205" height="96" rx="12" fill="#F3E8FF" stroke="#6D28D9" stroke-width="2"/>
        <text x="18" y="34" fill="#5B21B6" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">DATA CURATION</text>
        <text x="18" y="58" fill="#374151" font-family="Inter, sans-serif" font-size="13">dHash Duplicate Grouping</text>
        <text x="18" y="78" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">Leak-Free Stratified Splits</text>
      </g>
      <g transform="translate(50, 610)">
        <rect width="205" height="96" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
        <text x="18" y="34" fill="#1D4ED8" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">PREPROCESSING</text>
        <text x="18" y="58" fill="#374151" font-family="Inter, sans-serif" font-size="13">Tokenization · PCA · Scaling</text>
        <text x="18" y="78" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">Camera Calibration &amp; Pose</text>
      </g>

      <!-- Stage 2: Representation -->
      <g transform="translate(335, 240)">
        <rect width="215" height="104" rx="12" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.2"/>
        <text x="18" y="34" fill="#6D28D9" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">02 · EMBEDDINGS</text>
        <text x="18" y="58" fill="#111827" font-family="Inter, sans-serif" font-size="13" font-weight="600">Weaviate RAG · MiniLM</text>
        <text x="18" y="80" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">Phrased W2V · MoCo v2 SSL</text>
      </g>
      <g transform="translate(335, 510)">
        <rect width="215" height="104" rx="12" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.2"/>
        <text x="18" y="34" fill="#2563EB" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">GEOMETRY &amp; PRIORS</text>
        <text x="18" y="58" fill="#111827" font-family="Inter, sans-serif" font-size="13" font-weight="600">Triplanes · Apo Curves</text>
        <text x="18" y="80" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">Hough PA · Joint Orientation</text>
      </g>

      <!-- Stage 3: Core Models -->
      <g transform="translate(615, 128)">
        <rect width="235" height="110" rx="12" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2.4"/>
        <text x="18" y="34" fill="#854D0E" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">03 · MODEL TRAINING</text>
        <text x="18" y="58" fill="#111827" font-family="Inter, sans-serif" font-size="13" font-weight="600">LoRA FinBERT · Conformer</text>
        <text x="18" y="80" fill="#374151" font-family="Inter, sans-serif" font-size="12">ResNet34 U-Net · EG3D Student</text>
      </g>
      <g transform="translate(615, 466)">
        <rect width="235" height="110" rx="12" fill="#F3E8FF" stroke="#6D28D9" stroke-width="2.4"/>
        <text x="18" y="34" fill="#5B21B6" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">LOSSES &amp; TUNING</text>
        <text x="18" y="58" fill="#111827" font-family="Inter, sans-serif" font-size="13" font-weight="600">Optuna · Smooth L1 + VGG16</text>
        <text x="18" y="80" fill="#374151" font-family="Inter, sans-serif" font-size="12">Dual-D L_adv · Label Smoothing</text>
      </g>

      <!-- Stage 4: Evaluation -->
      <g transform="translate(915, 268)">
        <rect width="215" height="106" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/>
        <text x="18" y="34" fill="#15803D" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">04 · HONEST EVAL</text>
        <text x="18" y="58" fill="#111827" font-family="Inter, sans-serif" font-size="13" font-weight="600">5-Fold CV · LOOCV Gate</text>
        <text x="18" y="80" fill="#374151" font-family="Inter, sans-serif" font-size="12">Fair Benchmarks · Ablations</text>
      </g>
      <g transform="translate(915, 616)">
        <rect width="215" height="100" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
        <text x="18" y="34" fill="#1D4ED8" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">ROBUSTNESS CHECK</text>
        <text x="18" y="58" fill="#374151" font-family="Inter, sans-serif" font-size="13">Watermark Threat Tests</text>
        <text x="18" y="78" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">Timing &amp; Pose Consistency</text>
      </g>

      <!-- Stage 5: Deployment -->
      <g transform="translate(1185, 160)">
        <rect width="205" height="100" rx="12" fill="#FFFFFF" stroke="#CA8A04" stroke-width="2.2"/>
        <text x="18" y="34" fill="#854D0E" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">05 · SERVING</text>
        <text x="18" y="58" fill="#111827" font-family="Inter, sans-serif" font-size="13" font-weight="600">Docker Compose · Flask</text>
        <text x="18" y="78" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">59ms Latency · 16.9 QPS</text>
      </g>
      <g transform="translate(1185, 510)">
        <rect width="205" height="100" rx="12" fill="#FFFFFF" stroke="#16A34A" stroke-width="2.2"/>
        <text x="18" y="34" fill="#15803D" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">CI / REPRODUCE</text>
        <text x="18" y="58" fill="#111827" font-family="Inter, sans-serif" font-size="13" font-weight="600">pytest · GitHub Actions</text>
        <text x="18" y="78" fill="#6B7280" font-family="Inter, sans-serif" font-size="12">Public Research Code</text>
      </g>

      <!-- Node Connectors -->
      <circle cx="255" cy="190" r="5" fill="#CA8A04"/>
      <circle cx="255" cy="440" r="5" fill="#6D28D9"/>
      <circle cx="550" cy="290" r="5" fill="#6D28D9"/>
      <circle cx="550" cy="560" r="5" fill="#2563EB"/>
      <circle cx="850" cy="180" r="5" fill="#CA8A04"/>
      <circle cx="850" cy="520" r="5" fill="#6D28D9"/>
      <circle cx="1130" cy="320" r="5" fill="#16A34A"/>
      <circle cx="1130" cy="666" r="5" fill="#2563EB"/>
    </svg>`;

  function updateVisibility() {
    const rect = projSection.getBoundingClientRect();
    const vh = window.innerHeight;
    const inReadingBand = rect.top < vh * 0.65 && rect.bottom > vh * 0.25;
    bg.classList.toggle("is-visible", inReadingBand);
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("resize", updateVisibility, { passive: true });
  updateVisibility();

  const pipeSvg = qs("#pipeline-svg", bg);
  if (!reducedMotion && motion && motion.scroll && pipeSvg) {
    motion.scroll(motion.animate(pipeSvg, { y: [30, -30] }, { ease: "linear" }), {
      target: projSection,
      offset: ["start end", "end start"],
    });
  }
}

// ---------- Flagship Projects Alternating Zig-Zag Spine ----------
function renderFlagshipSpine() {
  const spine = qs("#flagship-spine");
  if (!spine) return;

  const flagships = DATA.flagshipIds
    .map((id) => DATA.projects.find((p) => p.id === id))
    .filter(Boolean);

  const badgeClass = (cat) =>
    cat === "NLP & LLMs" ? "chip-gold" : cat === "CV & 3D" ? "chip-purple" : "chip-blue";

  const stepsHtml = flagships
    .map((p, idx) => {
      const side = idx % 2 === 0 ? "left" : "right";
      const tabs = p.tabs || [];
      return `
      <div class="spine-step ${side} reveal-step">
        <div class="spine-content">
          <article class="card card-accent">
            <div class="quest-meta">
              <span class="quest-num">${esc(p.index)} · ${esc(p.year)}</span>
              <span class="chip ${badgeClass(p.category)}">${esc(p.category)}</span>
            </div>
            <h3 class="quest-title">${esc(p.title)}</h3>
            <p class="quest-desc">${esc(p.oneLiner)}</p>

            ${
              p.kpis
                ? `<div class="mini-kpi-strip">
                    ${p.kpis
                      .map(
                        (k) => `<div class="mini-kpi"><div class="mini-kpi-val">${esc(k.val)}</div><div class="mini-kpi-lbl">${esc(k.lbl)}</div></div>`
                      )
                      .join("")}
                   </div>`
                : ""
            }

            ${
              tabs.length
                ? `<div class="tabbed-panel" data-project-tabs="${esc(p.id)}">
                    <div class="panel-tabs" role="tablist">
                      ${tabs
                        .map(
                          (t, ti) =>
                            `<button class="panel-tab ${ti === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${ti === 0}" data-tab-idx="${ti}">${esc(t.label)}</button>`
                        )
                        .join("")}
                    </div>
                    <pre class="panel-code">${esc(tabs[0].code)}</pre>
                  </div>`
                : ""
            }

            <div class="quest-actions">
              <button class="btn btn-sm btn-primary" type="button" data-open-project="${esc(p.id)}">Technical Brief</button>
              <a class="btn btn-sm btn-secondary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View on GitHub →</a>
            </div>
          </article>
        </div>
        <div class="spine-node" aria-hidden="true"><span class="spine-orb"></span></div>
      </div>`;
    })
    .join("");

  spine.innerHTML = `
    <div class="spine-line-bg" aria-hidden="true"></div>
    <div class="spine-line-fill" id="spine-line-fill" aria-hidden="true"></div>
    ${stepsHtml}
    <div class="spine-cap">ALL 11<br/>REPOS</div>`;

  qsa("[data-project-tabs]", spine).forEach((panel) => {
    const p = DATA.projects.find((item) => item.id === panel.getAttribute("data-project-tabs"));
    const codeEl = qs(".panel-code", panel);
    const tabBtns = qsa(".panel-tab", panel);
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-tab-idx"));
        tabBtns.forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        if (codeEl && p?.tabs?.[idx]) {
          codeEl.textContent = p.tabs[idx].code;
          safeAnimate(codeEl, { opacity: [0.3, 1], y: [3, 0] }, { duration: 0.22 });
        }
      });
    });
  });

  qsa("[data-open-project]", spine).forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")));
  });
}

// ---------- Filterable Full Repository Archive ----------
function renderFilterChips() {
  const wrap = qs("#filter-chips");
  if (!wrap) return;
  wrap.innerHTML = DATA.categories
    .map((cat) => {
      const count = cat === "All" ? DATA.projects.length : DATA.projects.filter((p) => p.category === cat).length;
      return `<button class="chip-filter ${cat === state.category ? "active" : ""}" type="button" data-cat="${esc(cat)}">${esc(cat)} (${count})</button>`;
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
    if (state.category !== "All" && p.category !== state.category) return false;
    if (!q) return true;
    return [p.title, p.oneLiner, p.category, p.repoName, ...p.stack].join(" ").toLowerCase().includes(q);
  });

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">No repositories matched <strong>${esc(state.search)}</strong> in <em>${esc(state.category)}</em>.</div>`;
    return;
  }

  const chipTone = (c) =>
    c === "NLP & LLMs" ? "chip-gold" : c === "CV & 3D" ? "chip-purple" : c === "Speech & DL" ? "chip-emerald" : "chip-blue";

  grid.innerHTML = list
    .map(
      (p) => `
    <article class="card archive-card">
      <div class="quest-meta">
        <span class="quest-num">${esc(p.index)} · ${esc(p.year)}</span>
        <span class="chip ${chipTone(p.category)}">${esc(p.category)}</span>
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
    </article>`
    )
    .join("");

  qsa("[data-open-project]", grid).forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")));
  });

  safeAnimate(
    qsa(".archive-card", grid),
    { opacity: [0.2, 1], y: [10, 0] },
    { duration: 0.28, delay: motion && motion.stagger ? motion.stagger(0.03) : 0 }
  );
}

// ==========================================================================
// 4 INTERACTIVE SVG DATA GRAPHS (#benchmarks)
// ==========================================================================

// Graph 1: Interactive Benchmark Explorer Bar Chart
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
        <div class="bench-fill ${item.highlight ? "highlight" : ""}" data-pct="${Math.max(5, Math.min(100, (item.value / ds.max) * 100)).toFixed(1)}"></div>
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
      motion.animate(bar, { width: ["0%", `${pct}%`] }, { duration: 0.6, delay: 0.05 * i, ease: "circOut" });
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

// Graph 2: FinBERT LoRA Per-Class Grouped Bar Chart + Latency Percentiles
function renderFinbertClassChart() {
  const wrap = qs("#finbert-class-chart");
  const latWrap = qs("#latency-strip");
  if (!wrap) return;

  const rows = DATA.charts.perClassFinbert;
  const W = 500;
  const H = 228;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMin = 85;
  const yMax = 100;
  const yOf = (v) => padT + ((yMax - v) / (yMax - yMin)) * plotH;

  let gridLines = "";
  for (const tick of [85, 90, 95, 100]) {
    const y = yOf(tick).toFixed(1);
    gridLines += `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0" stroke-dasharray="${tick === 85 ? "" : "3 3"}"/>
      <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="#6B7280" font-family="JetBrains Mono, monospace" font-size="10.5">${tick}%</text>`;
  }

  const groupW = plotW / rows.length;
  const barW = 28;
  const gap = 8;
  let bars = "";
  rows.forEach((r, gi) => {
    const center = padL + groupW * (gi + 0.5);
    const startX = center - (barW * 3 + gap * 2) / 2;
    const series = [
      { v: r.precision, c: "#2563EB" },
      { v: r.recall, c: "#6D28D9" },
      { v: r.f1, c: "#CA8A04" },
    ];
    series.forEach((s, si) => {
      const x = startX + si * (barW + gap);
      const y = yOf(s.v);
      const h = padT + plotH - y;
      bars += `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="4" fill="${s.c}"/>
        <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="#111827" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">${s.v.toFixed(1)}</text>`;
    });
    bars += `<text x="${center.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#374151" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">${esc(r.cls)}</text>`;
  });

  wrap.innerHTML = `<svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="FinBERT LoRA per-class precision, recall, and F1 chart">${gridLines}${bars}</svg>`;

  if (latWrap) {
    latWrap.innerHTML = DATA.charts.latencyPercentiles
      .map(
        (l) => `
      <div class="lat-box">
        <div class="lat-lbl">${esc(l.label)}</div>
        <div class="lat-ms" style="color:${esc(l.color)}">${l.ms.toFixed(1)}ms</div>
      </div>`
      )
      .join("");
  }
}

// Graph 3: 5-Fold Cross-Validation Stability Dual Line & Area Chart (Interactive Hover)
function renderFoldCVChart() {
  const wrap = qs("#fold-cv-chart");
  const readout = qs("#cv-readout");
  if (!wrap) return;

  const d = DATA.charts.fiveFoldCV;
  const W = 500;
  const H = 228;
  const padL = 42;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMin = 74;
  const yMax = 96;
  const xOf = (i) => padL + (i / (d.folds.length - 1)) * plotW;
  const yOf = (v) => padT + ((yMax - v) / (yMax - yMin)) * plotH;

  let grid = "";
  for (const t of [75, 80, 85, 90, 95]) {
    const y = yOf(t).toFixed(1);
    grid += `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="#6B7280" font-family="JetBrains Mono, monospace" font-size="10.5">${t}%</text>`;
  }

  const ptsS = d.sentimentAcc.map((v, i) => [xOf(i), yOf(v)]);
  const ptsT = d.tabularAuc.map((v, i) => [xOf(i), yOf(v)]);
  const pathLine = (pts) => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const pathArea = (pts) => `${pathLine(pts)} L${pts[pts.length - 1][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0][0].toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  const xLabels = d.folds
    .map((f, i) => `<text x="${xOf(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#374151" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">${esc(f)}</text>`)
    .join("");

  const meanS = yOf(d.sentimentMean).toFixed(1);
  const meanT = yOf(d.tabularMean).toFixed(1);

  const dotsS = ptsS
    .map(
      (p, i) => `<circle class="cv-dot" data-fold="${i}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.5" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.5" style="cursor:pointer"/>`
    )
    .join("");
  const dotsT = ptsT
    .map(
      (p, i) => `<circle class="cv-dot" data-fold="${i}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.5" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5" style="cursor:pointer"/>`
    )
    .join("");

  wrap.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="5-fold cross-validation stability line chart">
      <defs>
        <linearGradient id="gSent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6D28D9" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#6D28D9" stop-opacity="0.01"/>
        </linearGradient>
        <linearGradient id="gTab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#2563EB" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${grid}
      <line x1="${padL}" y1="${meanS}" x2="${W - padR}" y2="${meanS}" stroke="#6D28D9" stroke-opacity="0.45" stroke-dasharray="4 4"/>
      <line x1="${padL}" y1="${meanT}" x2="${W - padR}" y2="${meanT}" stroke="#2563EB" stroke-opacity="0.45" stroke-dasharray="4 4"/>
      <path d="${pathArea(ptsS)}" fill="url(#gSent)"/>
      <path d="${pathArea(ptsT)}" fill="url(#gTab)"/>
      <path d="${pathLine(ptsS)}" fill="none" stroke="#6D28D9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${pathLine(ptsT)}" fill="none" stroke="#2563EB" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${dotsS}
      ${dotsT}
      ${xLabels}
    </svg>`;

  qsa(".cv-dot", wrap).forEach((dot) => {
    const show = () => {
      const i = Number(dot.getAttribute("data-fold"));
      if (readout) {
        readout.textContent = `${d.folds[i]}: Sentiment ${d.sentimentAcc[i].toFixed(2)}% · Tabular AUC ${d.tabularAuc[i].toFixed(2)}%`;
      }
    };
    dot.addEventListener("pointerenter", show);
    dot.addEventListener("click", show);
  });
}

// Graph 4: Dual Donut Ring Charts (LoRA Parameters + Domain Mix)
function buildDonutSvg(segments, centerBig, centerSub) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const circles = segments
    .map((seg) => {
      const len = (seg.pct / 100) * circ;
      const html = `<circle cx="84" cy="84" r="${r}" fill="none" stroke="${esc(seg.color)}" stroke-width="20" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"/>`;
      offset += len;
      return html;
    })
    .join("");

  const legend = segments
    .map(
      (s) => `
    <div class="donut-leg-row">
      <span class="legend-item"><span class="legend-swatch" style="background:${esc(s.color)}"></span>${esc(s.label)}</span>
      <span class="donut-leg-val">${esc(s.displayVal)}</span>
    </div>`
    )
    .join("");

  return `
    <div class="donut-block">
      <div class="donut-svg-wrap">
        <svg viewBox="0 0 168 168" style="transform:rotate(-90deg)" role="img" aria-label="${esc(centerSub)} donut chart">
          <circle cx="84" cy="84" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="20"/>
          ${circles}
        </svg>
        <div class="donut-center">
          <div class="donut-center-big">${esc(centerBig)}</div>
          <div class="donut-center-sub">${esc(centerSub)}</div>
        </div>
      </div>
      <div class="donut-legend">${legend}</div>
    </div>`;
}

function renderDonutCharts() {
  const wrap = qs("#donuts-grid");
  if (!wrap) return;

  const loraSegs = DATA.charts.loraParams.map((s) => ({
    ...s,
    displayVal: `${s.value}M (${s.pct}%)`,
  }));
  const domSegs = DATA.charts.domainMix.map((s) => ({
    ...s,
    displayVal: `${s.value} ${s.value === 1 ? "repo" : "repos"} (${Math.round(s.pct)}%)`,
  }));

  wrap.innerHTML =
    buildDonutSvg(loraSegs, "2.15%", "LoRA Trainable") +
    buildDonutSvg(domSegs, "11", "Public ML Repos");
}

// ---------- Hub-and-Spoke Architecture ----------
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
      ${DATA.architecture.centerLayers.map((l) => `<div class="hub-layer ${esc(l.tone)}">${esc(l.label)}</div>`).join("")}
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
      if (opening) safeAnimate(body, { opacity: [0, 1], y: [-5, 0] }, { duration: 0.22 });
    });
  });
}

// ---------- Certifications ----------
function renderCertifications() {
  const grid = qs("#certs-grid");
  if (!grid) return;
  grid.innerHTML = DATA.certifications
    .map(
      (c) => `
    <article class="card cert-card">
      <div class="cert-top">
        <span class="chip chip-emerald">Verified · ${esc(c.issuer)}</span>
        <span class="cert-id">${esc(c.date)}</span>
      </div>
      <h4 class="cert-title">${esc(c.title)}</h4>
      <div class="cert-id-row">
        <span class="cert-id">ID: ${esc(c.credentialId)}</span>
        <button class="btn btn-sm btn-ghost" type="button" data-copy-cred="${esc(c.credentialId)}">Copy</button>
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
      <article class="card card-accent">
        <div class="cert-top">
          <span class="chip chip-gold">${esc(e.period)}</span>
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

// ---------- Contact & Dispatch Form ----------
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
          <button class="btn btn-sm btn-ghost" type="button" data-copy-email="${esc(e.address)}">Copy</button>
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

// ---------- Technical Brief Modal ----------
let lastFocus = null;
function openProjectModal(id) {
  const p = DATA.projects.find((item) => item.id === id);
  if (!p) return;
  lastFocus = document.activeElement;
  const content = qs("#modal-content");
  content.innerHTML = `
    <span class="chip chip-gold">${esc(p.category)} · ${esc(p.year)}</span>
    <h2 class="modal-title" id="modal-title">${esc(p.title)}</h2>
    <p class="quest-desc">${esc(p.abstract)}</p>
    <div class="modal-metrics">
      ${p.metrics.map((m) => `<div class="modal-metric"><div class="modal-metric-val">${esc(m.value)}</div><div class="modal-metric-label">${esc(m.label)}</div></div>`).join("")}
    </div>
    <div class="modal-sub">Architecture &amp; Methodology</div>
    <ul class="modal-list">${p.methodology.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <div class="modal-sub">Technologies</div>
    <div class="tag-row">${p.stack.map((t) => `<span class="tag-mono">${esc(t)}</span>`).join("")}</div>
    <div class="modal-actions">
      <span class="cert-id">Lewis-Cheng/${esc(p.repoName)}</span>
      <a class="btn btn-md btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Open Repository →</a>
    </div>`;

  const bd = qs("#project-modal");
  bd.classList.add("open");
  bd.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  safeAnimate(qs(".modal-dialog", bd), { opacity: [0, 1], scale: [0.96, 1], y: [10, 0] }, { duration: 0.25 });
  qs("#modal-close")?.focus();
}

function closeModal() {
  const bd = qs("#project-modal");
  if (!bd || !bd.classList.contains("open")) return;
  bd.classList.remove("open");
  bd.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocus?.focus?.();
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

// ---------- Scroll Motion & Nav ----------
function initMotionAndNav() {
  const navbar = qs("#navbar");
  const progress = qs("#scroll-progress");
  const spineFill = qs("#spine-line-fill");
  const sections = qsa("main section[id]");
  const navLinks = qsa(".nav-link");

  if (!reducedMotion && motion && motion.scroll && progress) {
    motion.scroll(motion.animate(progress, { scaleX: [0, 1] }, { ease: "linear" }));
  }

  const spineWrap = qs("#flagship-spine");
  if (!reducedMotion && motion && motion.scroll && spineFill && spineWrap) {
    motion.scroll(motion.animate(spineFill, { scaleY: [0, 1] }, { ease: "linear" }), {
      target: spineWrap,
      offset: ["start 70%", "end 70%"],
    });
  } else if (spineFill) {
    spineFill.style.transform = "translateX(-50%) scaleY(1)";
  }

  function onScroll() {
    const y = window.scrollY;
    navbar?.classList.toggle("scrolled", y > 16);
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

// ---------- Bright Airy 3D Point-Cloud Hero Canvas ----------
function initHeroCanvas() {
  const canvas = qs("#hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0;
  const N = 110;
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
      s: 1.6 + (i % 4) * 0.55,
      tone: i % 4 === 0 ? "gold" : i % 3 === 0 ? "purple" : "blue",
    };
  });

  let angle = 0, mx = 0, my = 0;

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
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.45;
    my = (e.clientY / window.innerHeight - 0.5) * 0.3;
  }, { passive: true });
  resize();

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const cosY = Math.cos(angle + mx), sinY = Math.sin(angle + mx);
    const cosX = Math.cos(0.24 + my), sinX = Math.sin(0.24 + my);
    const cx = w * 0.5, cy = h * 0.45;
    const scale = Math.min(w, h) * 0.44;
    const fov = 3.2;

    const proj = pts.map((p) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      const persp = fov / (fov + z2 + 1.1);
      return { sx: cx + x1 * scale * persp, sy: cy + y2 * scale * persp, z: z2, s: p.s * persp, tone: p.tone };
    });

    ctx.lineWidth = 0.7;
    for (let i = 0; i < proj.length; i += 3) {
      const a = proj[i];
      for (let j = i + 1; j < Math.min(i + 8, proj.length); j++) {
        const b = proj[j];
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < 92) {
          ctx.strokeStyle = `rgba(148, 163, 184, ${((1 - d / 92) * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    for (const p of proj) {
      const a = Math.max(0.14, Math.min(0.42, (1.4 - p.z) * 0.24));
      const rgb = p.tone === "gold" ? "202, 138, 4" : p.tone === "purple" ? "109, 40, 217" : "37, 99, 235";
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
renderHeroProfileAndCerts();
renderFlagshipSpine();
renderFilterChips();
renderArchiveGrid();
renderBenchmarks();
renderFinbertClassChart();
renderFoldCVChart();
renderDonutCharts();
renderHubArchitecture();
renderExperienceAndEducation();
renderContact();
initModal();
initMotionAndNav();
initProjectsPipelineBackdrop();
initHeroCanvas();

qs("#archive-search")?.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderArchiveGrid();
});

const yearEl = qs("#footer-year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
