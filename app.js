/* ==========================================================================
   Lewis Cheng — Career & HR Polished Portfolio Controller (ES Module)
   Motion JS + Text-Free Blurred Pipeline Backdrop + Proper Statistical Graphs
   ========================================================================== */

const DATA = window.PORTFOLIO_DATA;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const state = {
  benchKey: "accuracy",
  projectFilter: "all",
  motionEnabled: !reducedMotion,
};
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s) =>
  String(s ?? "")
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
  if (!state.motionEnabled || !motion?.animate) return null;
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

// ---------- Open Editorial Self-Description + 5 IBM Certifications ----------
function renderHeroProfileAndCerts() {
  const aboutCard = qs("#hero-about-card");
  if (aboutCard) {
    const sd = DATA.profile.selfDescription;
    aboutCard.innerHTML = `
      <p class="self-desc-lead">${esc(sd.lead)}</p>
      ${sd.paragraphs.map((p) => `<p class="self-desc-p">${esc(p)}</p>`).join("")}
      <div class="self-desc-chips">
        ${sd.chips.map((c, idx) => `<span class="chip ${idx === 0 ? "chip-gold" : idx === 2 ? "chip-purple" : "chip-emerald"}">${esc(c)}</span>`).join("")}
      </div>`;
  }

  const certCard = qs("#hero-credentials");
  if (certCard) {
    certCard.innerHTML = `
      <div class="certs-heading-row">
        <span class="certs-label">Verified Credentials</span>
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
            <button class="hero-cert-copy" type="button" data-copy-cred="${esc(c.credentialId)}" aria-label="Copy credential ID ${esc(c.credentialId)}">Copy ID</button>
          </div>`
          )
          .join("")}
      </div>`;
    qsa("[data-copy-cred]", certCard).forEach((btn) =>
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-cred"), "Credential ID"))
    );
  }
}

// ---------- Abstract Text-Free Blurred Pipeline Backdrop (STRICTLY inside #projects) ----------
function initProjectsPipelineBackdrop() {
  const bg = qs("#projects-pipeline-bg");
  const projSection = qs("#projects");
  if (!bg || !projSection) return;

  // Purely abstract geometric pipeline nodes & flowing dashed conduits (QuestUI dark gold/purple) — ZERO ghost text
  bg.innerHTML = `
    <svg id="pipeline-svg" viewBox="0 0 1440 860" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="pGoldBlue" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#CA8A04"/>
          <stop offset="50%" stop-color="#A855F7"/>
          <stop offset="100%" stop-color="#DAA520"/>
        </linearGradient>
        <linearGradient id="pPurpleGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A855F7"/>
          <stop offset="100%" stop-color="#22C55E"/>
        </linearGradient>
        <pattern id="pipeDots" width="38" height="38" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#5C3D2E"/>
        </pattern>
      </defs>
      <rect width="1440" height="860" fill="url(#pipeDots)" opacity="0.5"/>
      <path d="M180 185 C300 185, 310 295, 430 295 C550 295, 575 180, 710 180 C845 180, 880 325, 1005 325 C1130 325, 1150 215, 1280 215" stroke="url(#pGoldBlue)" stroke-width="3.5" class="pipe-flow"/>
      <path d="M180 435 C315 435, 310 295, 430 295 C560 295, 570 525, 710 525 C855 525, 865 325, 1005 325 C1135 325, 1145 555, 1280 555" stroke="url(#pPurpleGreen)" stroke-width="3" class="pipe-flow"/>
      <path d="M180 655 C305 655, 320 565, 445 565 C570 565, 575 525, 710 525 C855 525, 870 665, 1015 665 C1140 665, 1165 555, 1280 555" stroke="#5C3D2E" stroke-width="2.5" class="pipe-flow"/>

      <!-- Minimal geometric wireframe boxes (no text labels) -->
      <rect x="64" y="140" width="190" height="88" rx="14" fill="#2C1A10" stroke="#CA8A04" stroke-width="2"/>
      <rect x="86" y="166" width="84" height="8" rx="4" fill="#CA8A04" opacity="0.45"/>
      <rect x="86" y="186" width="136" height="6" rx="3" fill="#CA8A04" opacity="0.24"/>

      <rect x="64" y="390" width="190" height="88" rx="14" fill="#2C1A10" stroke="#A855F7" stroke-width="2"/>
      <rect x="86" y="416" width="96" height="8" rx="4" fill="#A855F7" opacity="0.42"/>
      <rect x="86" y="436" width="128" height="6" rx="3" fill="#A855F7" opacity="0.22"/>

      <rect x="64" y="610" width="190" height="88" rx="14" fill="#2C1A10" stroke="#5C3D2E" stroke-width="2"/>
      <rect x="86" y="636" width="76" height="8" rx="4" fill="#DAA520" opacity="0.38"/>
      <rect x="86" y="656" width="142" height="6" rx="3" fill="#5C3D2E"/>

      <rect x="345" y="245" width="205" height="96" rx="14" fill="#3D2517" stroke="#A855F7" stroke-width="2.2"/>
      <rect x="369" y="274" width="102" height="9" rx="4.5" fill="#C084FC" opacity="0.4"/>
      <rect x="369" y="297" width="144" height="6" rx="3" fill="#5C3D2E"/>

      <rect x="345" y="514" width="205" height="96" rx="14" fill="#3D2517" stroke="#CA8A04" stroke-width="2.2"/>
      <rect x="369" y="544" width="110" height="9" rx="4.5" fill="#DAA520" opacity="0.4"/>
      <rect x="369" y="567" width="132" height="6" rx="3" fill="#5C3D2E"/>

      <rect x="625" y="130" width="222" height="102" rx="14" fill="#2C1A10" stroke="#CA8A04" stroke-width="2.4"/>
      <rect x="650" y="160" width="118" height="9" rx="4.5" fill="#DAA520" opacity="0.48"/>
      <rect x="650" y="184" width="154" height="6" rx="3" fill="#CA8A04" opacity="0.25"/>

      <rect x="625" y="470" width="222" height="102" rx="14" fill="#2C1A10" stroke="#A855F7" stroke-width="2.4"/>
      <rect x="650" y="500" width="112" height="9" rx="4.5" fill="#C084FC" opacity="0.42"/>
      <rect x="650" y="524" width="158" height="6" rx="3" fill="#A855F7" opacity="0.22"/>

      <rect x="920" y="274" width="205" height="98" rx="14" fill="#2C1A10" stroke="#22C55E" stroke-width="2.2"/>
      <rect x="945" y="304" width="96" height="9" rx="4.5" fill="#22C55E" opacity="0.45"/>
      <rect x="945" y="328" width="142" height="6" rx="3" fill="#22C55E" opacity="0.24"/>

      <rect x="920" y="618" width="205" height="92" rx="14" fill="#2C1A10" stroke="#5C3D2E" stroke-width="2"/>
      <rect x="945" y="646" width="88" height="8" rx="4" fill="#CA8A04" opacity="0.38"/>
      <rect x="945" y="668" width="136" height="6" rx="3" fill="#5C3D2E"/>

      <rect x="1190" y="166" width="190" height="92" rx="14" fill="#3D2517" stroke="#CA8A04" stroke-width="2.2"/>
      <rect x="1214" y="196" width="92" height="8" rx="4" fill="#DAA520" opacity="0.42"/>
      <rect x="1214" y="218" width="128" height="6" rx="3" fill="#5C3D2E"/>

      <rect x="1190" y="508" width="190" height="92" rx="14" fill="#3D2517" stroke="#22C55E" stroke-width="2.2"/>
      <rect x="1214" y="538" width="98" height="8" rx="4" fill="#22C55E" opacity="0.42"/>
      <rect x="1214" y="560" width="124" height="6" rx="3" fill="#5C3D2E"/>

      <circle cx="254" cy="185" r="6" fill="#CA8A04"/>
      <circle cx="254" cy="435" r="6" fill="#A855F7"/>
      <circle cx="550" cy="295" r="6" fill="#C084FC"/>
      <circle cx="550" cy="565" r="6" fill="#DAA520"/>
      <circle cx="847" cy="180" r="6" fill="#CA8A04"/>
      <circle cx="847" cy="525" r="6" fill="#A855F7"/>
      <circle cx="1125" cy="325" r="6" fill="#22C55E"/>
      <circle cx="1125" cy="665" r="6" fill="#DAA520"/>
    </svg>`;

  function updateVisibility() {
    const rect = projSection.getBoundingClientRect();
    const vh = window.innerHeight;
    bg.classList.toggle("is-visible", rect.top < vh * 0.65 && rect.bottom > vh * 0.25);
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("resize", updateVisibility, { passive: true });
  updateVisibility();

  const pipeSvg = qs("#pipeline-svg", bg);
  if (!reducedMotion && motion?.scroll && pipeSvg) {
    motion.scroll(motion.animate(pipeSvg, { y: [28, -28] }, { ease: "linear" }), {
      target: projSection,
      offset: ["start end", "end start"],
    });
  }
}

// ---------- Project Visuals (Warm Parchment Plate + ARIA Switcher + Zoom) ----------
function renderProjectMedia(p) {
  const hasEmpirical = Boolean(p.empiricalSrc);
  const panelId = `media-panel-${p.id}`;
  const toolbarLeft = hasEmpirical
    ? `<div class="media-switch" role="tablist" aria-label="Visual view switcher for ${esc(p.title)}">
         <button class="media-switch-btn active" type="button" role="tab" id="tab-pipe-${esc(p.id)}" aria-controls="${esc(panelId)}" aria-selected="true" data-media-view="pipeline">Pipeline</button>
         <button class="media-switch-btn" type="button" role="tab" id="tab-emp-${esc(p.id)}" aria-controls="${esc(panelId)}" aria-selected="false" tabindex="-1" data-media-view="empirical">Empirical</button>
       </div>`
    : `<span class="media-label-solo">Architecture pipeline</span>`;

  return `
    <figure class="project-media" data-project-media="${esc(p.id)}">
      <div class="media-toolbar">
        ${toolbarLeft}
        <button class="media-zoom-btn" type="button" data-zoom-media aria-label="Zoom ${esc(p.title)} diagram">⤢ Zoom</button>
      </div>
      <div class="project-media-stage" id="${esc(panelId)}" ${hasEmpirical ? `role="tabpanel" aria-labelledby="tab-pipe-${esc(p.id)}"` : ""}>
        <img
          src="${esc(p.pipelineSrc)}"
          alt="${esc(p.pipelineAlt)}"
          loading="lazy"
          data-zoom-media
        />
      </div>
      <figcaption>${esc(p.pipelineCaption)}</figcaption>
    </figure>`;
}

const PROJECT_DOMAIN_MAP = {
  "cityu-3d-motion-watermarking": "vision",
  "kaggle-umud": "vision",
  "meme-caption-ai": "nlp",
  "finbert-lora-rag-sentiment": "nlp",
  "imbalanced-tabular-classification-pytorch": "ml",
};

function applyProjectFilter(filterKey, animateCards = true) {
  state.projectFilter = filterKey;
  const spine = qs("#flagship-spine");
  if (!spine) return;
  const visible = [];
  qsa(".work-card", spine).forEach((card) => {
    const id = card.getAttribute("data-project-id");
    const match = filterKey === "all" || PROJECT_DOMAIN_MAP[id] === filterKey;
    card.classList.toggle("is-filtered-out", !match);
    if (match) visible.push(card);
  });
  if (animateCards) {
    visible.forEach((card, idx) => {
      safeAnimate(card, { opacity: [0.18, 1], y: [14, 0], scale: [0.985, 1] }, { duration: 0.34, delay: 0.045 * idx, ease: "easeOut" });
    });
  }
}

// ---------- Calm Editorial Case-Study Gallery (1+2x2; specs moved into modal) ----------
function renderFlagshipSpine() {
  const spine = qs("#flagship-spine");
  if (!spine) return;

  const cardsHtml = DATA.flagshipProjects
    .map((p, idx) => {
      const kpiHtml = `<div class="work-metrics-row">${p.kpis
        .map((k) => `<span class="metric-token">${esc(k.lbl)}: <strong>${esc(k.val)}</strong></span>`)
        .join("")}</div>`;
      const footerHtml = `
        <div class="work-footer">
          <a class="editorial-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.urlLabel.replace("→", "↗"))}</a>
          <button class="work-brief-btn" type="button" data-open-project="${esc(p.id)}">Read Case Study <span class="btn-arrow btn-arrow-right" aria-hidden="true">→</span></button>
        </div>`;

      if (idx === 0) {
        return `
        <article class="work-card work-card-featured" data-project-id="${esc(p.id)}">
          <div class="work-card-featured-inner">
            <div class="work-card-copy">
              <div class="quest-meta">
                <span class="quest-num">#${esc(p.index)} · ${esc(p.year)}</span>
                <span class="chip ${esc(p.badgeTone)}">${esc(p.badge)}</span>
              </div>
              <h3 class="quest-title">${esc(p.title)}</h3>
              <p class="quest-desc">${esc(p.oneLiner)}</p>
              ${kpiHtml}
              ${footerHtml}
            </div>
            <div>
              ${renderProjectMedia(p)}
            </div>
          </div>
        </article>`;
      }

      return `
      <article class="work-card" data-project-id="${esc(p.id)}">
        <div class="quest-meta">
          <span class="quest-num">#${esc(p.index)} · ${esc(p.year)}</span>
          <span class="chip ${esc(p.badgeTone)}">${esc(p.badge)}</span>
        </div>
        <h3 class="quest-title">${esc(p.title)}</h3>
        <p class="quest-desc">${esc(p.oneLiner)}</p>
        ${renderProjectMedia(p)}
        ${kpiHtml}
        ${footerHtml}
      </article>`;
    })
    .join("");

  spine.innerHTML = cardsHtml;

  qsa("[data-project-media]", spine).forEach((figure) => {
    const p = DATA.flagshipProjects.find((item) => item.id === figure.getAttribute("data-project-media"));
    if (!p) return;
    const stageEl = qs(".project-media-stage", figure);
    const imgEl = qs("img", figure);
    const capEl = qs("figcaption", figure);
    const switchBtns = qsa("[data-media-view]", figure);
    let currentView = "pipeline";

    function selectMediaTab(btn) {
      const view = btn.getAttribute("data-media-view");
      currentView = view;
      switchBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
        b.setAttribute("tabindex", active ? "0" : "-1");
      });
      if (stageEl && btn.id) stageEl.setAttribute("aria-labelledby", btn.id);
      if (imgEl && capEl) {
        if (view === "empirical" && p.empiricalSrc) {
          imgEl.src = p.empiricalSrc;
          imgEl.alt = p.empiricalAlt || p.title;
          capEl.textContent = p.empiricalCaption || "";
        } else {
          imgEl.src = p.pipelineSrc;
          imgEl.alt = p.pipelineAlt || p.title;
          capEl.textContent = p.pipelineCaption || "";
        }
        safeAnimate(imgEl, { opacity: [0.35, 1] }, { duration: 0.22 });
      }
    }

    switchBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => selectMediaTab(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = switchBtns[(idx + 1) % switchBtns.length];
          selectMediaTab(next);
          next.focus();
        }
      });
    });

    qsa("[data-zoom-media]", figure).forEach((trigger) =>
      trigger.addEventListener("click", () => {
        const isEmp = currentView === "empirical" && p.empiricalSrc;
        openLightbox(
          isEmp ? p.empiricalSrc : p.pipelineSrc,
          isEmp ? p.empiricalAlt || p.title : p.pipelineAlt || p.title,
          isEmp ? p.empiricalCaption || p.title : p.pipelineCaption || p.title
        );
      })
    );
  });

  qsa("[data-open-project]", spine).forEach((btn) =>
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")))
  );
}

// ---------- Open Hairline-Ruled Supporting Repos ----------
function renderMoreRepos() {
  const grid = qs("#more-repos-grid");
  if (!grid) return;
  grid.innerHTML = DATA.moreRepos
    .map(
      (r) => `
    <a class="mini-repo-row" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
      <div class="mini-repo-top">
        <span class="mini-repo-title">${esc(r.title)} ↗</span>
        <span class="mini-repo-tag">${esc(r.tag)}</span>
      </div>
      <div class="mini-repo-note">${esc(r.note)}</div>
    </a>`
    )
    .join("");
}

// ==========================================================================
// 4 STATISTICALLY PROPER DATA GRAPHS
// ==========================================================================

function renderBenchmarks() {
  const wrap = qs("#bench-bars");
  const noteEl = qs("#bench-note");
  const switcher = qs("#bench-switcher");
  if (!wrap || !noteEl) return;

  const ds = DATA.benchmarks[state.benchKey] || DATA.benchmarks.accuracy;
  noteEl.textContent = ds.note;

  if (switcher) {
    qsa("[data-bench]", switcher).forEach((btn) => {
      const active = btn.getAttribute("data-bench") === state.benchKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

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
    if (!state.motionEnabled || !motion?.animate) bar.style.width = `${pct}%`;
    else motion.animate(bar, { width: ["0%", `${pct}%`] }, { duration: 0.52, delay: 0.045 * i, ease: "circOut" });
  });

  if (switcher && !switcher.dataset.bound) {
    switcher.dataset.bound = "1";
    qsa("[data-bench]", switcher).forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextKey = btn.getAttribute("data-bench");
        if (!nextKey || nextKey === state.benchKey) return;
        state.benchKey = nextKey;
        renderBenchmarks();
        safeAnimate(btn, { scale: [0.94, 1] }, { duration: 0.24, ease: "easeOut" });
      });
    });
  }
}

function renderFinbertClassChart() {
  const wrap = qs("#finbert-class-chart");
  const latWrap = qs("#latency-strip");
  if (!wrap) return;

  const rows = DATA.charts.perClassFinbert;
  const W = 500, H = 228, padL = 42, padR = 16, padT = 18, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const yOf = (v) => padT + ((100 - v) / 15) * plotH;

  let grid = "";
  for (const t of [85, 90, 95, 100]) {
    const y = yOf(t).toFixed(1);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#3D2517" stroke-dasharray="${t === 85 ? "" : "3 3"}"/>
      <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="#BFA98A" font-family="JetBrains Mono, monospace" font-size="11">${t}%</text>`;
  }

  let bars = "";
  rows.forEach((r, gi) => {
    const center = padL + (plotW / rows.length) * (gi + 0.5);
    const startX = center - 50;
    [{ v: r.precision, c: "#CA8A04" }, { v: r.recall, c: "#C084FC" }, { v: r.f1, c: "#22C55E" }].forEach((s, si) => {
      const x = startX + si * 36;
      const y = yOf(s.v);
      bars += `<rect x="${x}" y="${y.toFixed(1)}" width="28" height="${(padT + plotH - y).toFixed(1)}" rx="4" fill="${s.c}"/>
        <text x="${x + 14}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="#F5E6D3" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">${s.v.toFixed(1)}</text>`;
    });
    bars += `<text x="${center}" y="${H - 10}" text-anchor="middle" fill="#DFCBB0" font-family="Inter, sans-serif" font-size="12" font-weight="600">${esc(r.cls)}</text>`;
  });

  wrap.innerHTML = `<svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="FinBERT LoRA per-class metrics chart">${grid}${bars}</svg>`;

  if (latWrap) {
    latWrap.innerHTML = DATA.charts.latencyPercentiles
      .map((l) => `<div class="lat-box"><div class="lat-lbl">${esc(l.label)}</div><div class="lat-ms" style="color:${esc(l.color)}">${l.ms.toFixed(1)}ms</div></div>`)
      .join("");
  }
}

// Statistically Proper Discrete Bar Subplots with Mean ± Sample SD Band
function buildCvSubplotSvg(ds, yMin, yMax, idPrefix) {
  const W = 240, H = 190, padL = 34, padR = 10, padT = 16, padB = 28;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const yOf = (v) => padT + ((yMax - v) / (yMax - yMin)) * plotH;

  let grid = "";
  const step = yMax - yMin > 12 ? 5 : 4;
  for (let t = Math.ceil(yMin / step) * step; t <= yMax; t += step) {
    const y = yOf(t).toFixed(1);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#3D2517" stroke-dasharray="2 3"/>
      <text x="${padL - 5}" y="${Number(y) + 3.5}" text-anchor="end" fill="#BFA98A" font-family="JetBrains Mono, monospace" font-size="9">${t}%</text>`;
  }

  const sdTop = yOf(ds.mean + ds.sd).toFixed(1);
  const sdH = Math.max(2, yOf(ds.mean - ds.sd) - yOf(ds.mean + ds.sd)).toFixed(1);
  const meanY = yOf(ds.mean).toFixed(1);

  const slotW = plotW / ds.folds.length;
  const bars = ds.values
    .map((v, i) => {
      const bx = padL + slotW * i + (slotW - 22) / 2;
      const by = yOf(v);
      const bh = Math.max(2, padT + plotH - by);
      const delta = (v - ds.mean).toFixed(2);
      const sign = Number(delta) >= 0 ? "+" : "";
      return `
        <rect class="cv-bar" data-prefix="${idPrefix}" data-label="${esc(ds.title)}" data-fold="${esc(ds.folds[i])}" data-val="${v.toFixed(2)}" data-delta="${sign}${delta}" x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="22" height="${bh.toFixed(1)}" rx="3" fill="${ds.color}" opacity="0.9" style="cursor:pointer"/>
        <text x="${(bx + 11).toFixed(1)}" y="${(by - 4).toFixed(1)}" text-anchor="middle" fill="#F5E6D3" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600">${v.toFixed(1)}</text>
        <text x="${(bx + 11).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#DFCBB0" font-family="Inter, sans-serif" font-size="10" font-weight="600">${esc(ds.folds[i])}</text>`;
    })
    .join("");

  return `
    <div class="cv-subplot">
      <div class="cv-subplot-head">
        <span class="cv-subplot-title">${esc(ds.title)}</span>
        <span class="cv-subplot-stat">${ds.mean.toFixed(2)}% ± ${ds.sd.toFixed(2)}%</span>
      </div>
      <svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(ds.title)} 5-fold discrete bar chart">
        ${grid}
        <rect x="${padL}" y="${sdTop}" width="${plotW}" height="${sdH}" fill="${ds.color}" opacity="0.18"/>
        <line x1="${padL}" y1="${meanY}" x2="${W - padR}" y2="${meanY}" stroke="${ds.color}" stroke-width="1.5" stroke-dasharray="4 3"/>
        ${bars}
      </svg>
    </div>`;
}

function renderFoldCVChart() {
  const wrap = qs("#fold-cv-chart");
  const readout = qs("#cv-readout");
  if (!wrap) return;

  wrap.innerHTML =
    buildCvSubplotSvg(DATA.charts.cvTabular, 72, 86, "tab") +
    buildCvSubplotSvg(DATA.charts.cvSentiment, 86, 94, "sent");

  qsa(".cv-bar", wrap).forEach((bar) => {
    const update = () => {
      if (readout) {
        readout.textContent = `${bar.dataset.fold} (${bar.dataset.prefix === "tab" ? "Tabular AUC" : "Sentiment Acc"}): ${bar.dataset.val}% (${bar.dataset.delta}% vs mean)`;
      }
    };
    bar.addEventListener("pointerenter", update);
    bar.addEventListener("click", update);
  });
}

function buildDonutSvg(segments, centerBig, centerSub) {
  const r = 64, circ = 2 * Math.PI * r;
  let offset = 0;
  const circles = segments
    .map((s) => {
      const len = (s.pct / 100) * circ;
      const html = `<circle cx="84" cy="84" r="${r}" fill="none" stroke="${esc(s.color)}" stroke-width="20" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"/>`;
      offset += len;
      return html;
    })
    .join("");
  const legend = segments
    .map((s) => `<div class="donut-leg-row"><span class="legend-item"><span class="legend-swatch" style="background:${esc(s.color)}"></span>${esc(s.label)}</span><span class="donut-leg-val">${esc(s.displayVal)}</span></div>`)
    .join("");
  return `
    <div class="donut-block">
      <div class="donut-svg-wrap">
        <svg viewBox="0 0 168 168" style="transform:rotate(-90deg)" role="img" aria-label="${esc(centerSub)} donut chart">
          <circle cx="84" cy="84" r="${r}" fill="none" stroke="#3D2517" stroke-width="20"/>
          ${circles}
        </svg>
        <div class="donut-center"><div class="donut-center-big">${esc(centerBig)}</div><div class="donut-center-sub">${esc(centerSub)}</div></div>
      </div>
      <div class="donut-legend">${legend}</div>
    </div>`;
}

function renderDonutCharts() {
  const wrap = qs("#donuts-grid");
  if (!wrap) return;
  const loraSegs = DATA.charts.loraParams.map((s) => ({ ...s, displayVal: `${s.value}M (${s.pct}%)` }));
  const domSegs = DATA.charts.domainMix.map((s) => ({ ...s, displayVal: `${s.value} ${s.value === 1 ? "repo" : "repos"} (${Math.round(s.pct)}%)` }));
  wrap.innerHTML = buildDonutSvg(loraSegs, "2.15%", "LoRA Trainable") + buildDonutSvg(domSegs, "12", "Public ML Repos");
}

// ---------- Hub-and-Spoke Architecture ----------
function renderHubArchitecture() {
  const leftEl = qs("#hub-left"), centerEl = qs("#hub-center"), rightEl = qs("#hub-right");
  if (!leftEl || !centerEl || !rightEl) return;

  const makePill = (p, openFirst = false) => `
    <div class="accordion-pill ${openFirst ? "open" : ""}">
      <button class="accordion-trigger" type="button" aria-expanded="${openFirst}">
        <span>${esc(p.title)}</span><span class="acc-icon">${openFirst ? "−" : "+"}</span>
      </button>
      <div class="accordion-body"><ul class="accordion-list">${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>
    </div>`;

  leftEl.innerHTML = DATA.architecture.leftPillars.map((p, i) => makePill(p, i === 0)).join("");
  rightEl.innerHTML = DATA.architecture.rightPillars.map((p, i) => makePill(p, i === 0)).join("");
  centerEl.innerHTML = `<div class="hub-emblem">Lewis Cheng · Core Stack</div><div class="hub-layers">${DATA.architecture.centerLayers.map((l) => `<div class="hub-layer ${esc(l.tone)}">${esc(l.label)}</div>`).join("")}</div>`;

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

// ---------- Bottom Education & Targeted Experience ----------
function renderExperienceAndEducation() {
  const eduEl = qs("#education-list");
  if (eduEl) {
    eduEl.innerHTML = DATA.education
      .map(
        (e) => `
      <article class="edu-item">
        <div class="cert-top"><span class="chip chip-gold">${esc(e.period)}</span><span class="cert-id">${esc(e.location)}</span></div>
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
        <div class="tag-row">${ex.skills.map((s) => `<span class="tag-mono">${esc(s)}</span>`).join("")}</div>
      </article>`
      )
      .join("");
  }
}

// ---------- Contact ----------
function initContact() {
  qs("#copy-main-email")?.addEventListener("click", () => copyText(DATA.profile.email, "Email"));
  const tags = qs("#target-role-tags");
  if (tags) {
    tags.innerHTML = DATA.profile.targetRoles
      .map((r, i) => `<span class="chip ${i === 0 ? "chip-emerald" : i === 1 ? "chip-purple" : "chip-gold"}">${esc(r)}</span>`)
      .join("");
  }
}

// ---------- Modal, Technical Specs ARIA Tabs & Focus Trap ----------
let lastFocus = null;
let lastLightboxFocus = null;

function trapFocus(container, event) {
  if (!container || event.key !== "Tab") return;
  const focusables = qsa(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
    container
  ).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openLightbox(src, alt, caption) {
  const bd = qs("#image-lightbox");
  const img = qs("#lightbox-img");
  const cap = qs("#lightbox-caption");
  if (!bd || !img || !cap) return;
  lastLightboxFocus = document.activeElement;
  img.src = src;
  img.alt = alt || caption || "Pipeline diagram";
  cap.textContent = caption || alt || "";
  bd.classList.add("open");
  bd.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  safeAnimate(qs(".lightbox-dialog", bd), { opacity: [0, 1], scale: [0.97, 1] }, { duration: 0.2 });
  qs("#lightbox-close")?.focus();
}

function closeLightbox() {
  const bd = qs("#image-lightbox");
  if (!bd || !bd.classList.contains("open")) return;
  bd.classList.remove("open");
  bd.setAttribute("aria-hidden", "true");
  const modalOpen = qs("#project-modal")?.classList.contains("open");
  if (!modalOpen) document.body.style.overflow = "";
  lastLightboxFocus?.focus?.();
}

function initLightbox() {
  qs("#lightbox-close")?.addEventListener("click", closeLightbox);
  qs("#image-lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "image-lightbox") closeLightbox();
  });
}

function openProjectModal(id) {
  const p = DATA.flagshipProjects.find((item) => item.id === id);
  if (!p) return;
  lastFocus = document.activeElement;
  const diagramBlock = p.pipelineSrc
    ? `<figure class="modal-diagram">
         <img src="${esc(p.pipelineSrc)}" alt="${esc(p.pipelineAlt || p.title)}" data-modal-zoom />
         <figcaption>
           <span>${esc(p.pipelineCaption || p.title)}</span>
           <button class="media-zoom-btn" type="button" data-modal-zoom>⤢ Zoom</button>
         </figcaption>
       </figure>`
    : "";

  const tabsBlock = p.tabs?.length
    ? `<div class="modal-sub">Technical Specifications</div>
       <div class="tabbed-panel" id="modal-specs-tabs">
         <div class="panel-tabs" role="tablist" aria-label="Technical specs for ${esc(p.title)}">
           ${p.tabs
             .map(
               (t, ti) =>
                 `<button class="panel-tab ${ti === 0 ? "active" : ""}" type="button" role="tab" id="mspec-tab-${ti}" aria-controls="mspec-panel" aria-selected="${ti === 0}" tabindex="${ti === 0 ? 0 : -1}" data-tab-idx="${ti}">${esc(t.label)}</button>`
             )
             .join("")}
         </div>
         <pre class="panel-code" id="mspec-panel" role="tabpanel" aria-labelledby="mspec-tab-0">${esc(p.tabs[0].code)}</pre>
       </div>`
    : "";

  const content = qs("#modal-content");
  content.innerHTML = `
    <span class="chip ${esc(p.badgeTone)}">${esc(p.badge)} · ${esc(p.year)}</span>
    <h2 class="modal-title" id="modal-title">${esc(p.title)}</h2>
    <p class="quest-desc">${esc(p.abstract)}</p>
    ${diagramBlock}
    <div class="modal-metrics">
      ${p.metrics.map((m) => `<div class="modal-metric"><div class="modal-metric-val">${esc(m.value)}</div><div class="modal-metric-label">${esc(m.label)}</div></div>`).join("")}
    </div>
    ${tabsBlock}
    <div class="modal-sub">Architecture &amp; Methodology</div>
    <ul class="modal-list">${p.methodology.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <div class="modal-sub">Technologies</div>
    <div class="tag-row">${p.stack.map((t) => `<span class="tag-mono">${esc(t)}</span>`).join("")}</div>
    <div class="modal-actions">
      <span class="cert-id">${esc(p.category)}</span>
      <a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.urlLabel.replace("→", "↗"))}</a>
    </div>`;

  const tabBtns = qsa("[data-tab-idx]", content);
  const codePanel = qs("#mspec-panel", content);
  function activateSpecTab(btn) {
    const idx = Number(btn.getAttribute("data-tab-idx"));
    tabBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
    if (codePanel && p.tabs[idx]) {
      codePanel.setAttribute("aria-labelledby", btn.id);
      codePanel.textContent = p.tabs[idx].code;
    }
  }
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateSpecTab(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = tabBtns[(idx + 1) % tabBtns.length];
        activateSpecTab(next);
        next.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
        activateSpecTab(prev);
        prev.focus();
      }
    });
  });

  qsa("[data-modal-zoom]", content).forEach((trigger) =>
    trigger.addEventListener("click", () =>
      openLightbox(p.pipelineSrc, p.pipelineAlt || p.title, p.pipelineCaption || p.title)
    )
  );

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
    const lbOpen = qs("#image-lightbox")?.classList.contains("open");
    const mdOpen = qs("#project-modal")?.classList.contains("open");
    if (e.key === "Escape") {
      if (lbOpen) closeLightbox();
      else if (mdOpen) closeModal();
    } else if (e.key === "Tab") {
      if (lbOpen) trapFocus(qs(".lightbox-dialog"), e);
      else if (mdOpen) trapFocus(qs(".modal-dialog"), e);
    }
  });
}

// ---------- Scroll Motion & Nav ----------
function initMotionAndNav() {
  const navbar = qs("#navbar");
  const progress = qs("#scroll-progress");
  const spineFill = qs("#spine-line-fill");
  const sections = qsa("main section[id]");
  const navLinks = qsa(".nav-link");

  if (!reducedMotion && motion?.scroll && progress) {
    motion.scroll(motion.animate(progress, { scaleX: [0, 1] }, { ease: "linear" }));
  }

  const spineWrap = qs("#flagship-spine");
  if (!reducedMotion && motion?.scroll && spineFill && spineWrap) {
    motion.scroll(motion.animate(spineFill, { scaleY: [0, 1] }, { ease: "linear" }), {
      target: spineWrap,
      offset: ["start 70%", "end 70%"],
    });
  } else if (spineFill) {
    spineFill.style.transform = "translateX(-50%) scaleY(1)";
  }

  // Kinetic Motion Studio entrance choreography
  if (!reducedMotion && motion?.animate) {
    qsa(".hero-eyebrow, .hero-display, .hero-lead, .hero-actions").forEach((el, i) => {
      safeAnimate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.55, delay: 0.08 * i, ease: "easeOut" });
    });
  }
  if (!reducedMotion && motion?.inView) {
    qsa(".work-card, .more-repos-section").forEach((el) => {
      motion.inView(el, () => {
        safeAnimate(el, { opacity: [0.35, 1], y: [18, 0] }, { duration: 0.45, ease: "easeOut" });
      }, { amount: 0.05 });
    });
  }

  // Modern Web Guidance: IntersectionObserver for navbar border & scrollspy fallback
  // (Chromium supports native CSS scroll-target-group: auto + :target-current)
  const heroSection = qs("#top");
  if ("IntersectionObserver" in window && heroSection && navbar) {
    new IntersectionObserver(
      ([entry]) => navbar.classList.toggle("scrolled", !entry.isIntersecting),
      { threshold: 0.92 }
    ).observe(heroSection);
  }

  const supportsNativeScrollSpy =
    typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("scroll-target-group", "auto");

  if (!supportsNativeScrollSpy && "IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );
    sections.forEach((s) => spy.observe(s));
  }

  if (!motion?.scroll && progress) {
    window.addEventListener(
      "scroll",
      () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max > 0) progress.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`;
      },
      { passive: true }
    );
  }

  const toggle = qs("#menu-toggle"), drawer = qs("#mobile-drawer");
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

// ---------- Bright Hero Point-Cloud Canvas ----------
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
    return { x: Math.cos(theta) * r * j, y: y * j, z: Math.sin(theta) * r * j, s: 1.6 + (i % 4) * 0.55, tone: i % 4 === 0 ? "gold" : i % 3 === 0 ? "purple" : "blue" };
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
  window.addEventListener("pointermove", (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 0.45; my = (e.clientY / window.innerHeight - 0.5) * 0.3; }, { passive: true });
  resize();

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const cosY = Math.cos(angle + mx), sinY = Math.sin(angle + mx), cosX = Math.cos(0.24 + my), sinX = Math.sin(0.24 + my);
    const cx = w * 0.76, cy = h * 0.50, scale = Math.min(w, h) * 0.56, fov = 3.2;
    const proj = pts.map((p) => {
      const x1 = p.x * cosY - p.z * sinY, z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX, z2 = p.y * sinX + z1 * cosX;
      const persp = fov / (fov + z2 + 1.1);
      return { sx: cx + x1 * scale * persp, sy: cy + y2 * scale * persp, z: z2, s: p.s * persp, tone: p.tone };
    });
    ctx.lineWidth = 0.75;
    for (let i = 0; i < proj.length; i += 3) {
      const a = proj[i];
      for (let j = i + 1; j < Math.min(i + 8, proj.length); j++) {
        const b = proj[j], d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < 98) {
          ctx.strokeStyle = `rgba(202, 138, 4, ${((1 - d / 98) * 0.24).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
        }
      }
    }
    for (const p of proj) {
      const a = Math.max(0.22, Math.min(0.68, (1.4 - p.z) * 0.36));
      const rgb = p.tone === "gold" ? "218, 165, 32" : p.tone === "purple" ? "168, 85, 247" : "202, 138, 4";
      ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(p.sx, p.sy, p.s * 1.25, 0, Math.PI * 2); ctx.fill();
    }
    if (state.motionEnabled) { angle += 0.0018; }
    if (!reducedMotion) { requestAnimationFrame(frame); }
  }
  frame();
}

// ---------- Kinetic Motion Buttons (Magnetic Pull, Spring Press, Filters, Back-to-Top) ----------
function initMotionButtons() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const interactiveBtns = qsa(
    ".btn-primary-hero, .work-brief-btn, .btn-pill, .btn, .motion-btn, .hero-cert-copy, .nav-cv-badge, .floating-top-btn"
  );

  interactiveBtns.forEach((btn) => {
    if (isFinePointer) {
      btn.addEventListener("pointermove", (e) => {
        if (!state.motionEnabled) return;
        const r = btn.getBoundingClientRect();
        const relX = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const relY = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        const tx = Math.max(-1, Math.min(1, relX)) * 5;
        const ty = Math.max(-1, Math.min(1, relY)) * 3;
        btn.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    }
    btn.addEventListener("pointerdown", () => {
      safeAnimate(btn, { scale: 0.95 }, { duration: 0.1, ease: "easeOut" });
    });
    btn.addEventListener("pointerup", () => {
      safeAnimate(btn, { scale: [0.95, 1] }, { duration: 0.28, ease: [0.22, 1.4, 0.36, 1] });
    });
    btn.addEventListener("pointercancel", () => {
      safeAnimate(btn, { scale: 1 }, { duration: 0.18 });
    });
  });

  // Project domain filter buttons
  const filterBar = qs("#project-filters");
  if (filterBar) {
    const filterBtns = qsa("[data-filter]", filterBar);
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-filter") || "all";
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        applyProjectFilter(key, true);
      });
    });
  }

  // Floating spring Back-to-Top button revealed via IntersectionObserver on #top
  const topBtn = qs("#back-to-top-btn");
  const hero = qs("#top");
  if (topBtn && hero) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        ([entry]) => {
          const show = !entry.isIntersecting;
          topBtn.classList.toggle("is-visible", show);
          topBtn.setAttribute("aria-hidden", String(!show));
          topBtn.setAttribute("tabindex", show ? "0" : "-1");
        },
        { threshold: 0.15 }
      ).observe(hero);
    }
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: state.motionEnabled ? "smooth" : "auto" });
    });
  }
}

// ---------- Interactive Cartoon Mascot Guide (Click-Driven + 4s Auto-Close + Closest-Edge Retreat) ----------
function initMascotGuide() {
  const wrap = qs("#mascot-companion");
  const img = qs("#mascot-img");
  const spriteBtn = qs("#mascot-sprite-btn");
  const bubble = qs("#mascot-bubble");
  const bubbleTag = qs("#mascot-bubble-tag");
  const bubbleText = qs("#mascot-bubble-text");
  const sleepBtn = qs("#mascot-sleep-btn");
  if (!wrap || !img || !spriteBtn || !bubble || !bubbleTag || !bubbleText || !sleepBtn) return;

  const PET_SPRITES = {
    "walk-1": "assets/pet/walk-1.webp",
    "walk-2": "assets/pet/walk-2.webp",
    "walk-3": "assets/pet/walk-3.webp",
    wave: "assets/pet/wave.webp",
    camera: "assets/pet/camera.webp",
    sit: "assets/pet/sit.webp",
    jump: "assets/pet/jump.webp",
    wink: "assets/pet/wink.webp",
    stand: "assets/pet/stand.webp",
    sleep: "assets/pet/sleep.webp",
  };
  Object.values(PET_SPRITES).forEach((src) => {
    const pre = new Image();
    pre.src = src;
  });

  const PROJECT_GUIDES = {
    "cityu-3d-motion-watermarking": {
      tag: "01 · 3D Motion & Watermark",
      pose: "camera",
      text: "Plan: recover 3D/4D karate motion from uncalibrated video & test digital watermarking robustness against common manipulations.",
    },
    "kaggle-umud": {
      tag: "02 · Ultrasound CV Plan",
      pose: "camera",
      text: "Idea: pair ResNet34 U-Nets with classical muscle geometry and leak-free LOOCV so offline gains match hidden test transfer.",
    },
    "meme-caption-ai": {
      tag: "03 · Meme VLM Plan",
      pose: "wink",
      text: "Idea: fine-tune Qwen2-VL-7B with 4-bit QLoRA, CLIP K-Means splits to stop template leakage, and a 4-signal HumorScorer.",
    },
    "imbalanced-tabular-classification-pytorch": {
      tag: "04 · Rare-Event ML Plan",
      pose: "sit",
      text: "Plan: handle 17.1:1 skew with RobustScaler, PCA, inverse-weighted BCE loss, and per-fold F1 threshold calibration.",
    },
    "finbert-lora-rag-sentiment": {
      tag: "05 · FinBERT RAG Plan",
      pose: "jump",
      text: "Idea: upgrade FinBERT with Weaviate RAG, a ~9 MB LoRA adapter (2.36M params), Optuna tuning, pytest, and Docker CI/CD.",
    },
  };

  const FILTER_GUIDES = {
    all: {
      tag: "Filter · All 5 Systems",
      pose: "wave",
      text: "Showing all five flagship projects across 3D/medical vision, multimodal VLM/NLP, and rare-event statistical ML.",
    },
    vision: {
      tag: "Filter · 3D & Medical CV",
      pose: "camera",
      text: "Focus on geometric vision: sparse 4D human motion recovery and biomedical ultrasound segmentation pipelines.",
    },
    nlp: {
      tag: "Filter · Multimodal & NLP",
      pose: "wink",
      text: "Focus on parameter-efficient transformers: Qwen2-VL-7B humor QLoRA and FinBERT LoRA with Weaviate RAG.",
    },
    ml: {
      tag: "Filter · Statistical ML",
      pose: "sit",
      text: "Focus on rare-event risk modeling under severe 17.1:1 imbalance using calibrated thresholds instead of raw accuracy.",
    },
  };

  const BENCH_GUIDES = {
    accuracy: {
      tag: "Bench · Task Scores",
      pose: "jump",
      text: "Plan: compare each model against honest dataset-specific baselines instead of mixing unrelated tasks on one curve.",
    },
    efficiency: {
      tag: "Bench · LoRA Footprint",
      pose: "wink",
      text: "Idea: highlight real update & storage savings (97.85% fewer trainable params, ~9 MB adapter) plus serving latency.",
    },
    scale: {
      tag: "Bench · Corpus Scale",
      pose: "stand",
      text: "Context across public mobility, speech, tabular, and NLP datasets ranging from 2.5k days to 100k+ text samples.",
    },
  };

  const SECTION_GUIDES = {
    top: {
      tag: "Welcome",
      pose: "wave",
      text: "Click any project, chart, or section and I'll walk over to explain the plan & idea!",
    },
    projects: {
      tag: "01 · Selected Work",
      pose: "camera",
      text: "Each card maps a real problem to a leak-free pipeline. Click a card to hear its plan, or zoom any diagram!",
    },
    "about-profile": {
      tag: "02 · About & Certs",
      pose: "sit",
      text: "Built around honest validation and plain failure diagnosis—paired with 5 verified IBM AI credentials.",
    },
    benchmarks: {
      tag: "03 · Benchmarks",
      pose: "jump",
      text: "Every fold shows mean ± SD with sample context so claims match real statistical evidence.",
    },
    architecture: {
      tag: "04 · The Stack",
      pose: "wink",
      text: "How the pieces connect: statistical care at the base, deep learning in the middle, health & 3D apps on top.",
    },
    experience: {
      tag: "05 · Experience",
      pose: "stand",
      text: "CityU supervised 3D/4D vision & watermarking research paired with digital analytics work at R-Digital.",
    },
    contact: {
      tag: "06 · Get In Touch",
      pose: "wave",
      text: "Open to Hong Kong public-health, medical CV, and applied AI roles—click Copy Email or grab the printable CV!",
    },
  };

  const WALK_SEQ = ["walk-1", "walk-2", "walk-3", "walk-2"];
  const SPEAK_MS = 4000;
  const WALK_SPEED = 360; // px/sec brisk stroll
  const isMobile = () => window.innerWidth <= 860;
  const spriteSize = () => (isMobile() ? 82 : pet.sleeping ? 82 : 112);

  const pet = {
    sectionId: "top",
    sleeping: false,
    walking: false,
    bubbleOpen: false,
    posX: Math.max(10, window.innerWidth - 122),
    posY: Math.max(92, window.innerHeight - 196),
    targetX: Math.max(10, window.innerWidth - 122),
    targetY: Math.max(92, window.innerHeight - 196),
    walkFrame: 0,
    walkFrameTimer: 0,
    lastTs: 0,
    rafId: 0,
    speakTimer: null,
    actionToken: 0,
    onArrive: null,
  };

  function setPose(key) {
    const src = PET_SPRITES[key] || PET_SPRITES.wave;
    if (img.getAttribute("src") !== src) img.setAttribute("src", src);
  }

  function applyTransform() {
    if (isMobile()) {
      wrap.style.transform = "";
      return;
    }
    wrap.style.transform = `translate3d(${pet.posX.toFixed(1)}px, ${pet.posY.toFixed(1)}px, 0)`;
  }

  function clampPos(x, y) {
    const sz = spriteSize();
    const minX = 10;
    const maxX = Math.max(minX, window.innerWidth - sz - 10);
    const minY = 92; // stay cleanly below sticky 72px navbar
    const maxY = Math.max(minY, window.innerHeight - sz - 24);
    return [Math.max(minX, Math.min(maxX, x)), Math.max(minY, Math.min(maxY, y))];
  }

  function getClosestEdgeTarget(fromX = pet.posX, fromY = pet.posY) {
    const sz = spriteSize();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const goLeft = fromX + sz / 2 < vw / 2;
    const edgeX = goLeft ? 10 : Math.max(10, vw - sz - 10);
    // Avoid overlapping the bottom-right Back-to-Top button when parking on the right edge
    const edgeY = !goLeft && fromY > vh - sz - 84 ? Math.max(92, vh - sz - 84) : fromY;
    const [cx, cy] = clampPos(edgeX, edgeY);
    return { x: cx, y: cy, goLeft };
  }

  function positionBubble() {
    bubble.classList.remove("bubble-align-left", "bubble-align-right", "bubble-below");
    if (isMobile()) {
      bubble.classList.add("bubble-align-left");
      return;
    }
    const vw = window.innerWidth;
    if (pet.posX < 180) bubble.classList.add("bubble-align-left");
    else if (pet.posX > vw - 290) bubble.classList.add("bubble-align-right");
    if (pet.posY < 220) bubble.classList.add("bubble-below");
  }

  function showBubble(guide) {
    bubbleTag.textContent = guide.tag;
    bubbleText.textContent = guide.text;
    positionBubble();
    const wasHidden = bubble.hidden;
    bubble.hidden = false;
    pet.bubbleOpen = true;
    spriteBtn.setAttribute("aria-expanded", "true");
    if (wasHidden || !reducedMotion) {
      safeAnimate(bubble, { opacity: [0, 1], scale: [0.88, 1], y: [8, 0] }, { duration: 0.24, ease: [0.22, 1.35, 0.36, 1] });
    }
  }

  function hideBubble() {
    bubble.hidden = true;
    pet.bubbleOpen = false;
    spriteBtn.setAttribute("aria-expanded", "false");
  }

  function clearPendingTimers() {
    clearTimeout(pet.speakTimer);
    pet.speakTimer = null;
    if (pet.rafId) {
      cancelAnimationFrame(pet.rafId);
      pet.rafId = 0;
    }
  }

  function walkTo(tx, ty, onArrive) {
    const [cx, cy] = clampPos(tx, ty);
    pet.targetX = cx;
    pet.targetY = cy;
    pet.onArrive = onArrive || null;

    if (isMobile() || reducedMotion || Math.hypot(cx - pet.posX, cy - pet.posY) <= 12) {
      if (!isMobile()) {
        pet.posX = cx;
        pet.posY = cy;
        applyTransform();
      }
      pet.walking = false;
      wrap.classList.remove("is-walking");
      if (pet.onArrive) {
        const cb = pet.onArrive;
        pet.onArrive = null;
        cb();
      }
      return;
    }

    wrap.classList.remove("is-idle");
    wrap.classList.add("is-walking");
    pet.walking = true;
    pet.walkFrame = 0;
    pet.walkFrameTimer = 0;
    pet.lastTs = 0;
    setPose(WALK_SEQ[0]);
    if (pet.rafId) cancelAnimationFrame(pet.rafId);
    pet.rafId = requestAnimationFrame(walkStep);
  }

  function walkStep(ts) {
    if (!pet.walking) return;
    if (!pet.lastTs) pet.lastTs = ts;
    const dt = Math.min(0.05, (ts - pet.lastTs) / 1000);
    pet.lastTs = ts;

    const dx = pet.targetX - pet.posX;
    const dy = pet.targetY - pet.posY;
    const dist = Math.hypot(dx, dy);

    if (dist <= 10) {
      pet.posX = pet.targetX;
      pet.posY = pet.targetY;
      applyTransform();
      pet.walking = false;
      wrap.classList.remove("is-walking");
      pet.rafId = 0;
      if (pet.onArrive) {
        const cb = pet.onArrive;
        pet.onArrive = null;
        cb();
      }
      return;
    }

    const step = Math.min(dist, WALK_SPEED * dt);
    pet.posX += (dx / dist) * step;
    pet.posY += (dy / dist) * step;
    applyTransform();

    if (dx < -4) wrap.classList.add("facing-left");
    else if (dx > 4) wrap.classList.remove("facing-left");

    pet.walkFrameTimer += dt * 1000;
    if (pet.walkFrameTimer >= 130) {
      pet.walkFrameTimer = 0;
      pet.walkFrame = (pet.walkFrame + 1) % WALK_SEQ.length;
      setPose(WALK_SEQ[pet.walkFrame]);
    }

    pet.rafId = requestAnimationFrame(walkStep);
  }

  function retreatToClosestEdge(token) {
    if (pet.sleeping || token !== pet.actionToken) return;
    hideBubble();
    if (isMobile()) {
      wrap.classList.remove("is-walking", "facing-left");
      wrap.classList.add("is-idle");
      setPose("stand");
      return;
    }
    const edge = getClosestEdgeTarget(pet.posX, pet.posY);
    walkTo(edge.x, edge.y, () => {
      if (pet.sleeping || token !== pet.actionToken) return;
      wrap.classList.add("is-idle");
      // Face gently inward toward page content while parked on the edge
      wrap.classList.toggle("facing-left", !edge.goLeft);
      setPose("stand");
    });
  }

  function speakAndRetreat(guide, nearX, nearY) {
    if (pet.sleeping) return;
    clearPendingTimers();
    const token = ++pet.actionToken;
    hideBubble();

    const startSpeech = () => {
      if (pet.sleeping || token !== pet.actionToken) return;
      wrap.classList.add("is-idle");
      if (!isMobile()) {
        wrap.classList.toggle("facing-left", pet.posX > window.innerWidth * 0.65);
      }
      setPose(guide.pose || "wave");
      showBubble(guide);
      pet.speakTimer = setTimeout(() => retreatToClosestEdge(token), SPEAK_MS);
    };

    if (isMobile() || nearX == null || nearY == null) {
      startSpeech();
      return;
    }

    const vw = window.innerWidth;
    const offsetX = nearX > vw * 0.5 ? -136 : 42;
    const offsetY = -46;
    walkTo(nearX + offsetX, nearY + offsetY, startSpeech);
  }

  function findVisibleSectionId() {
    const probeY = window.innerHeight * 0.4;
    for (const s of qsa("main section[id]")) {
      const r = s.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) return s.id;
    }
    return pet.sectionId || "top";
  }

  function resolveClickContext(target) {
    if (!target || typeof target.closest !== "function") return null;

    // 1. Opening modal or full-screen lightbox: tuck away at closest edge immediately
    if (target.closest("[data-open-project], [data-zoom-media], .modal-backdrop, .lightbox-backdrop")) {
      return { retreatOnly: true };
    }

    // 2. Project filter buttons
    const filterBtn = target.closest("#project-filters [data-filter]");
    if (filterBtn) {
      const key = filterBtn.getAttribute("data-filter");
      if (FILTER_GUIDES[key]) return { guide: FILTER_GUIDES[key], sectionId: "projects" };
    }

    // 3. Benchmark switcher buttons
    const benchBtn = target.closest("#bench-switcher [data-bench]");
    if (benchBtn) {
      const key = benchBtn.getAttribute("data-bench");
      if (BENCH_GUIDES[key]) return { guide: BENCH_GUIDES[key], sectionId: "benchmarks" };
    }

    // 4. Specific flagship project card
    const projCard = target.closest("[data-project-id]");
    if (projCard) {
      const pid = projCard.getAttribute("data-project-id");
      if (PROJECT_GUIDES[pid]) return { guide: PROJECT_GUIDES[pid], sectionId: "projects" };
    }

    // 5. Supporting open-source repo row
    const repoRow = target.closest(".mini-repo-row");
    if (repoRow) {
      const title = qs(".mini-repo-title", repoRow)?.textContent?.replace("↗", "").trim() || "Open-Source Repo";
      const note = qs(".mini-repo-note", repoRow)?.textContent?.trim() || "";
      return {
        guide: {
          tag: "Supporting Repo",
          pose: "wink",
          text: note ? `${title}: ${note}` : `Opening ${title} on GitHub!`,
        },
        sectionId: "projects",
      };
    }

    // 6. Stack accordion pillar
    const pillar = target.closest(".accordion-pill");
    if (pillar) {
      const title = qs(".accordion-trigger span", pillar)?.textContent?.trim() || "Core Stack";
      return {
        guide: {
          tag: "04 · Stack Pillar",
          pose: "wink",
          text: `${title} — part of Lewis's end-to-end plan connecting statistics, deep learning, and applied AI.`,
        },
        sectionId: "architecture",
      };
    }

    // 7. Any section fallback (never skips a section because it triggers directly from click!)
    const sec = target.closest("main section[id]");
    const secId = sec?.id || findVisibleSectionId();
    return {
      guide: SECTION_GUIDES[secId] || SECTION_GUIDES.top,
      sectionId: secId,
    };
  }

  // Click anywhere on page: walk near the click, explain the plan & idea for 4s, then retreat to closest edge
  document.addEventListener("click", (e) => {
    if (pet.sleeping) return;
    if (e.target.closest("#mascot-companion")) return;
    if (e.target.closest("#back-to-top-btn")) return;

    const modalOpen = qs("#project-modal")?.classList.contains("open");
    const lbOpen = qs("#image-lightbox")?.classList.contains("open");
    if (modalOpen || lbOpen) return;

    const ctx = resolveClickContext(e.target);
    if (!ctx) return;

    if (ctx.retreatOnly) {
      clearPendingTimers();
      const token = ++pet.actionToken;
      retreatToClosestEdge(token);
      return;
    }

    pet.sectionId = ctx.sectionId;
    speakAndRetreat(ctx.guide, e.clientX, e.clientY);
  });

  window.addEventListener("resize", () => {
    const [cx, cy] = clampPos(pet.posX, pet.posY);
    pet.posX = cx;
    pet.posY = cy;
    applyTransform();
    if (pet.bubbleOpen) positionBubble();
  });

  // Sleep / rest button: hide bubble and park peacefully on closest edge
  sleepBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clearPendingTimers();
    ++pet.actionToken;
    pet.sleeping = true;
    pet.walking = false;
    hideBubble();
    wrap.classList.remove("is-walking", "is-idle", "facing-left");
    wrap.classList.add("is-sleeping");
    setPose("sleep");
    if (!isMobile()) {
      const edge = getClosestEdgeTarget(pet.posX, pet.posY);
      pet.posX = edge.x;
      pet.posY = edge.y;
      applyTransform();
    }
    showToast("Guide mascot is resting — click it anytime to wake up!");
  });

  // Click mascot directly: wake up OR hop + explain current visible section for 4s, then retreat
  spriteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (pet.sleeping) {
      pet.sleeping = false;
      wrap.classList.remove("is-sleeping");
      wrap.classList.add("is-idle");
    }
    const secId = findVisibleSectionId();
    pet.sectionId = secId;
    const guide = SECTION_GUIDES[secId] || SECTION_GUIDES.top;
    speakAndRetreat(guide, null, null);
    safeAnimate(img, { y: [0, -12, 0] }, { duration: 0.34, ease: [0.22, 1.4, 0.36, 1] });
  });

  // Initial calm welcome parked on right edge: speaks for 4s, closes bubble, rests facing inward
  const initEdge = getClosestEdgeTarget(window.innerWidth - 122, window.innerHeight - 196);
  pet.posX = initEdge.x;
  pet.posY = initEdge.y;
  wrap.classList.toggle("facing-left", !initEdge.goLeft);
  applyTransform();
  setPose("wave");
  const initToken = ++pet.actionToken;
  setTimeout(() => {
    if (!pet.sleeping && initToken === pet.actionToken) {
      showBubble(SECTION_GUIDES.top);
      pet.speakTimer = setTimeout(() => retreatToClosestEdge(initToken), SPEAK_MS);
    }
  }, 550);
}

// ---------- Boot ----------
renderHeroProfileAndCerts();
renderFlagshipSpine();
renderMoreRepos();
renderBenchmarks();
renderFinbertClassChart();
renderFoldCVChart();
renderDonutCharts();
renderHubArchitecture();
renderExperienceAndEducation();
initContact();
initModal();
initLightbox();
initMotionAndNav();
initProjectsPipelineBackdrop();
initHeroCanvas();
initMotionButtons();
initMascotGuide();

const yearEl = qs("#footer-year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
