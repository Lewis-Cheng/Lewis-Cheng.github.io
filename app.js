/* ==========================================================================
   Lewis Cheng — Career & HR Polished Portfolio Controller (ES Module)
   Motion JS + Text-Free Blurred Pipeline Backdrop + Proper Statistical Graphs
   ========================================================================== */

const DATA = window.PORTFOLIO_DATA;
const state = { benchKey: "accuracy" };

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
  if (reducedMotion || !motion?.animate) return null;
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

// ---------- Hero Self-Description + 5 IBM Certifications ----------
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

  // Purely abstract geometric pipeline nodes & flowing dashed conduits — ZERO ghost text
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
        <pattern id="pipeDots" width="38" height="38" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#CBD5E1"/>
        </pattern>
      </defs>
      <rect width="1440" height="860" fill="url(#pipeDots)" opacity="0.5"/>
      <path d="M180 185 C300 185, 310 295, 430 295 C550 295, 575 180, 710 180 C845 180, 880 325, 1005 325 C1130 325, 1150 215, 1280 215" stroke="url(#pGoldBlue)" stroke-width="3.5" class="pipe-flow"/>
      <path d="M180 435 C315 435, 310 295, 430 295 C560 295, 570 525, 710 525 C855 525, 865 325, 1005 325 C1135 325, 1145 555, 1280 555" stroke="url(#pPurpleGreen)" stroke-width="3" class="pipe-flow"/>
      <path d="M180 655 C305 655, 320 565, 445 565 C570 565, 575 525, 710 525 C855 525, 870 665, 1015 665 C1140 665, 1165 555, 1280 555" stroke="#94A3B8" stroke-width="2.5" class="pipe-flow"/>

      <!-- Minimal geometric wireframe boxes (no text labels) -->
      <rect x="64" y="140" width="190" height="88" rx="14" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
      <rect x="86" y="166" width="84" height="8" rx="4" fill="#CA8A04" opacity="0.45"/>
      <rect x="86" y="186" width="136" height="6" rx="3" fill="#CA8A04" opacity="0.24"/>

      <rect x="64" y="390" width="190" height="88" rx="14" fill="#F3E8FF" stroke="#6D28D9" stroke-width="2"/>
      <rect x="86" y="416" width="96" height="8" rx="4" fill="#6D28D9" opacity="0.4"/>
      <rect x="86" y="436" width="128" height="6" rx="3" fill="#6D28D9" opacity="0.22"/>

      <rect x="64" y="610" width="190" height="88" rx="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
      <rect x="86" y="636" width="76" height="8" rx="4" fill="#2563EB" opacity="0.4"/>
      <rect x="86" y="656" width="142" height="6" rx="3" fill="#2563EB" opacity="0.22"/>

      <rect x="345" y="245" width="205" height="96" rx="14" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.2"/>
      <rect x="369" y="274" width="102" height="9" rx="4.5" fill="#6D28D9" opacity="0.38"/>
      <rect x="369" y="297" width="144" height="6" rx="3" fill="#CBD5E1"/>

      <rect x="345" y="514" width="205" height="96" rx="14" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.2"/>
      <rect x="369" y="544" width="110" height="9" rx="4.5" fill="#2563EB" opacity="0.38"/>
      <rect x="369" y="567" width="132" height="6" rx="3" fill="#CBD5E1"/>

      <rect x="625" y="130" width="222" height="102" rx="14" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2.4"/>
      <rect x="650" y="160" width="118" height="9" rx="4.5" fill="#CA8A04" opacity="0.45"/>
      <rect x="650" y="184" width="154" height="6" rx="3" fill="#CA8A04" opacity="0.25"/>

      <rect x="625" y="470" width="222" height="102" rx="14" fill="#F3E8FF" stroke="#6D28D9" stroke-width="2.4"/>
      <rect x="650" y="500" width="112" height="9" rx="4.5" fill="#6D28D9" opacity="0.42"/>
      <rect x="650" y="524" width="158" height="6" rx="3" fill="#6D28D9" opacity="0.22"/>

      <rect x="920" y="274" width="205" height="98" rx="14" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/>
      <rect x="945" y="304" width="96" height="9" rx="4.5" fill="#16A34A" opacity="0.42"/>
      <rect x="945" y="328" width="142" height="6" rx="3" fill="#16A34A" opacity="0.24"/>

      <rect x="920" y="618" width="205" height="92" rx="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
      <rect x="945" y="646" width="88" height="8" rx="4" fill="#2563EB" opacity="0.38"/>
      <rect x="945" y="668" width="136" height="6" rx="3" fill="#2563EB" opacity="0.2"/>

      <rect x="1190" y="166" width="190" height="92" rx="14" fill="#FFFFFF" stroke="#CA8A04" stroke-width="2.2"/>
      <rect x="1214" y="196" width="92" height="8" rx="4" fill="#CA8A04" opacity="0.4"/>
      <rect x="1214" y="218" width="128" height="6" rx="3" fill="#CBD5E1"/>

      <rect x="1190" y="508" width="190" height="92" rx="14" fill="#FFFFFF" stroke="#16A34A" stroke-width="2.2"/>
      <rect x="1214" y="538" width="98" height="8" rx="4" fill="#16A34A" opacity="0.4"/>
      <rect x="1214" y="560" width="124" height="6" rx="3" fill="#CBD5E1"/>

      <circle cx="254" cy="185" r="6" fill="#CA8A04"/>
      <circle cx="254" cy="435" r="6" fill="#6D28D9"/>
      <circle cx="550" cy="295" r="6" fill="#6D28D9"/>
      <circle cx="550" cy="565" r="6" fill="#2563EB"/>
      <circle cx="847" cy="180" r="6" fill="#CA8A04"/>
      <circle cx="847" cy="525" r="6" fill="#6D28D9"/>
      <circle cx="1125" cy="325" r="6" fill="#16A34A"/>
      <circle cx="1125" cy="665" r="6" fill="#2563EB"/>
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

// ---------- Inline Visual Schematics for Unpublished/Private-Data Flagships ----------
function renderProjectMedia(p) {
  if (p.visualType === "image") {
    return `
      <figure class="project-media">
        <img src="${esc(p.visualSrc)}" alt="${esc(p.visualAlt)}" loading="lazy" />
        <figcaption>${esc(p.visualCaption)}</figcaption>
      </figure>`;
  }
  if (p.visualType === "svg-motion") {
    return `
      <figure class="project-media">
        <svg viewBox="0 0 520 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D human motion recovery and watermarking schematic">
          <rect width="520" height="156" fill="#FAF8F3"/>
          <!-- Sparse camera frames -->
          <rect x="20" y="34" width="58" height="42" rx="6" fill="#FFFFFF" stroke="#6D28D9" stroke-width="1.6"/>
          <rect x="30" y="48" width="58" height="42" rx="6" fill="#FFFFFF" stroke="#6D28D9" stroke-width="1.6"/>
          <rect x="40" y="62" width="58" height="42" rx="6" fill="#F3E8FF" stroke="#6D28D9" stroke-width="1.8"/>
          <text x="59" y="128" text-anchor="middle" fill="#5B21B6" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">Sparse Video</text>
          <!-- Arrow -->
          <path d="M114 78 H162" stroke="#CA8A04" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="162,73 172,78 162,83" fill="#CA8A04"/>
          <!-- 3D stick figure wireframe (kata pose) -->
          <circle cx="222" cy="40" r="8" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2"/>
          <path d="M222 48 V84 M222 58 L196 46 M222 58 L250 66 M222 84 L200 112 M222 84 L246 108" stroke="#111827" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="196" cy="46" r="3" fill="#6D28D9"/><circle cx="250" cy="66" r="3" fill="#6D28D9"/>
          <circle cx="200" cy="112" r="3" fill="#2563EB"/><circle cx="246" cy="108" r="3" fill="#2563EB"/>
          <text x="222" y="132" text-anchor="middle" fill="#374151" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">4D Pose + Timing</text>
          <!-- Branch arrows -->
          <path d="M268 78 H308" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="308,73 318,78 308,83" fill="#2563EB"/>
          <!-- Evaluation & Watermark box -->
          <rect x="326" y="24" width="174" height="46" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/>
          <text x="413" y="44" text-anchor="middle" fill="#15803D" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">TIMING &amp; JOINT EVAL</text>
          <text x="413" y="60" text-anchor="middle" fill="#374151" font-family="Inter, sans-serif" font-size="10">Baseline Audit + Ablations</text>
          <rect x="326" y="84" width="174" height="46" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>
          <text x="413" y="104" text-anchor="middle" fill="#1D4ED8" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">WATERMARK ROBUSTNESS</text>
          <text x="413" y="120" text-anchor="middle" fill="#374151" font-family="Inter, sans-serif" font-size="10">Threat Model &amp; Stress Tests</text>
        </svg>
        <figcaption>${esc(p.visualCaption)}</figcaption>
      </figure>`;
  }
  if (p.visualType === "svg-ultrasound") {
    return `
      <figure class="project-media">
        <svg viewBox="0 0 520 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ultrasound muscle aponeurosis and fascicle geometry diagram">
          <rect width="520" height="156" fill="#0F172A"/>
          <!-- Subtle speckle horizontal texture -->
          <path d="M24 34 Q260 22 496 42" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M24 122 Q260 110 496 116" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Fascicle lines -->
          <line x1="90" y1="117" x2="188" y2="31" stroke="#EAB308" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="170" y1="114" x2="268" y2="29" stroke="#EAB308" stroke-width="2.4"/>
          <line x1="250" y1="112" x2="348" y2="32" stroke="#EAB308" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="330" y1="112" x2="424" y2="37" stroke="#EAB308" stroke-width="2" stroke-dasharray="5 3"/>
          <!-- MT vertical line -->
          <line x1="452" y1="40" x2="452" y2="114" stroke="#22C55E" stroke-width="2.2"/>
          <circle cx="452" cy="40" r="3.5" fill="#22C55E"/>
          <circle cx="452" cy="114" r="3.5" fill="#22C55E"/>
          <!-- Pennation angle arc -->
          <path d="M210 113 A40 40 0 0 0 198 92" stroke="#F43F5E" stroke-width="2" fill="none"/>
          <!-- Labels -->
          <text x="28" y="21" fill="#93C5FD" font-family="JetBrains Mono, monospace" font-size="10">Superficial Aponeurosis (U-Net Map)</text>
          <text x="28" y="142" fill="#93C5FD" font-family="JetBrains Mono, monospace" font-size="10">Deep Aponeurosis · Pennation Angle (pa_deg)</text>
          <text x="234" y="84" fill="#FDE047" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">fl_mm</text>
          <text x="460" y="82" fill="#4ADE80" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">mt_mm</text>
        </svg>
        <figcaption>${esc(p.visualCaption)}</figcaption>
      </figure>`;
  }
  return "";
}

// ---------- 5 Curated Flagship Case Studies ----------
function renderFlagshipSpine() {
  const spine = qs("#flagship-spine");
  if (!spine) return;

  const stepsHtml = DATA.flagshipProjects
    .map((p, idx) => {
      const side = idx % 2 === 0 ? "left" : "right";
      return `
      <div class="spine-step ${side}">
        <div class="spine-content">
          <article class="card card-accent">
            <div class="quest-meta">
              <span class="quest-num">${esc(p.index)} · ${esc(p.year)}</span>
              <span class="chip ${esc(p.badgeTone)}">${esc(p.badge)}</span>
            </div>
            <h3 class="quest-title">${esc(p.title)}</h3>
            <p class="quest-desc">${esc(p.oneLiner)}</p>

            ${renderProjectMedia(p)}

            <div class="mini-kpi-strip">
              ${p.kpis
                .map(
                  (k) => `<div class="mini-kpi"><div class="mini-kpi-val">${esc(k.val)}</div><div class="mini-kpi-lbl">${esc(k.lbl)}</div></div>`
                )
                .join("")}
            </div>

            <div class="tabbed-panel" data-project-tabs="${esc(p.id)}">
              <div class="panel-tabs" role="tablist">
                ${p.tabs
                  .map(
                    (t, ti) =>
                      `<button class="panel-tab ${ti === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${ti === 0}" data-tab-idx="${ti}">${esc(t.label)}</button>`
                  )
                  .join("")}
              </div>
              <pre class="panel-code">${esc(p.tabs[0].code)}</pre>
            </div>

            <div class="quest-actions">
              <button class="btn btn-sm btn-primary" type="button" data-open-project="${esc(p.id)}">Technical Brief</button>
              <a class="btn btn-sm btn-secondary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.urlLabel)}</a>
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
    <div class="spine-cap">5 CORE<br/>STUDIES</div>`;

  qsa("[data-project-tabs]", spine).forEach((panel) => {
    const p = DATA.flagshipProjects.find((item) => item.id === panel.getAttribute("data-project-tabs"));
    const codeEl = qs(".panel-code", panel);
    const tabBtns = qsa(".panel-tab", panel);
    tabBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-tab-idx"));
        tabBtns.forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        if (codeEl && p?.tabs?.[idx]) {
          codeEl.textContent = p.tabs[idx].code;
          safeAnimate(codeEl, { opacity: [0.3, 1], y: [3, 0] }, { duration: 0.2 });
        }
      })
    );
  });

  qsa("[data-open-project]", spine).forEach((btn) =>
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")))
  );
}

// ---------- Compact Additional Open-Source Strip ----------
function renderMoreRepos() {
  const grid = qs("#more-repos-grid");
  if (!grid) return;
  grid.innerHTML = DATA.moreRepos
    .map(
      (r) => `
    <a class="mini-repo-card" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
      <div class="mini-repo-top">
        <span class="chip chip-blue" style="font-size:10.5px;padding:2px 8px">${esc(r.tag)}</span>
        <span style="font-size:12px;color:#6B7280">↗</span>
      </div>
      <div class="mini-repo-title">${esc(r.title)}</div>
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
    if (reducedMotion || !motion?.animate) bar.style.width = `${pct}%`;
    else motion.animate(bar, { width: ["0%", `${pct}%`] }, { duration: 0.55, delay: 0.05 * i, ease: "circOut" });
  });

  if (select && !select.dataset.bound) {
    select.dataset.bound = "1";
    select.addEventListener("change", (e) => {
      state.benchKey = e.target.value;
      renderBenchmarks();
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
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0" stroke-dasharray="${t === 85 ? "" : "3 3"}"/>
      <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="#6B7280" font-family="JetBrains Mono, monospace" font-size="10.5">${t}%</text>`;
  }

  let bars = "";
  rows.forEach((r, gi) => {
    const center = padL + (plotW / rows.length) * (gi + 0.5);
    const startX = center - 50;
    [{ v: r.precision, c: "#2563EB" }, { v: r.recall, c: "#6D28D9" }, { v: r.f1, c: "#CA8A04" }].forEach((s, si) => {
      const x = startX + si * 36;
      const y = yOf(s.v);
      bars += `<rect x="${x}" y="${y.toFixed(1)}" width="28" height="${(padT + plotH - y).toFixed(1)}" rx="4" fill="${s.c}"/>
        <text x="${x + 14}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="#111827" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">${s.v.toFixed(1)}</text>`;
    });
    bars += `<text x="${center}" y="${H - 10}" text-anchor="middle" fill="#374151" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">${esc(r.cls)}</text>`;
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
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0" stroke-dasharray="2 3"/>
      <text x="${padL - 5}" y="${Number(y) + 3.5}" text-anchor="end" fill="#6B7280" font-family="JetBrains Mono, monospace" font-size="9">${t}%</text>`;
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
        <rect class="cv-bar" data-prefix="${idPrefix}" data-label="${esc(ds.title)}" data-fold="${esc(ds.folds[i])}" data-val="${v.toFixed(2)}" data-delta="${sign}${delta}" x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="22" height="${bh.toFixed(1)}" rx="3" fill="${ds.color}" opacity="0.88" style="cursor:pointer"/>
        <text x="${(bx + 11).toFixed(1)}" y="${(by - 4).toFixed(1)}" text-anchor="middle" fill="#111827" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600">${v.toFixed(1)}</text>
        <text x="${(bx + 11).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#374151" font-family="Inter, sans-serif" font-size="10" font-weight="600">${esc(ds.folds[i])}</text>`;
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
        <rect x="${padL}" y="${sdTop}" width="${plotW}" height="${sdH}" fill="${ds.color}" opacity="0.11"/>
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
          <circle cx="84" cy="84" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="20"/>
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
  wrap.innerHTML = buildDonutSvg(loraSegs, "2.15%", "LoRA Trainable") + buildDonutSvg(domSegs, "11", "Public ML Repos");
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
      <article class="card card-accent">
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

// ---------- Modal ----------
let lastFocus = null;
function openProjectModal(id) {
  const p = DATA.flagshipProjects.find((item) => item.id === id);
  if (!p) return;
  lastFocus = document.activeElement;
  qs("#modal-content").innerHTML = `
    <span class="chip ${esc(p.badgeTone)}">${esc(p.badge)} · ${esc(p.year)}</span>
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
      <span class="cert-id">${esc(p.category)}</span>
      <a class="btn btn-md btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.urlLabel)}</a>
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

  function onScroll() {
    const y = window.scrollY;
    navbar?.classList.toggle("scrolled", y > 16);
    if (!motion?.scroll) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && max > 0) progress.style.transform = `scaleX(${Math.min(1, y / max)})`;
    }
    let current = "";
    for (const s of sections) if (y + 180 >= s.offsetTop) current = s.id;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
    const cx = w * 0.5, cy = h * 0.45, scale = Math.min(w, h) * 0.44, fov = 3.2;
    const proj = pts.map((p) => {
      const x1 = p.x * cosY - p.z * sinY, z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX, z2 = p.y * sinX + z1 * cosX;
      const persp = fov / (fov + z2 + 1.1);
      return { sx: cx + x1 * scale * persp, sy: cy + y2 * scale * persp, z: z2, s: p.s * persp, tone: p.tone };
    });
    ctx.lineWidth = 0.7;
    for (let i = 0; i < proj.length; i += 3) {
      const a = proj[i];
      for (let j = i + 1; j < Math.min(i + 8, proj.length); j++) {
        const b = proj[j], d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < 92) {
          ctx.strokeStyle = `rgba(148, 163, 184, ${((1 - d / 92) * 0.24).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
        }
      }
    }
    for (const p of proj) {
      const a = Math.max(0.14, Math.min(0.42, (1.4 - p.z) * 0.24));
      const rgb = p.tone === "gold" ? "202, 138, 4" : p.tone === "purple" ? "109, 40, 217" : "37, 99, 235";
      ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(p.sx, p.sy, p.s * 1.15, 0, Math.PI * 2); ctx.fill();
    }
    if (!reducedMotion) { angle += 0.0018; requestAnimationFrame(frame); }
  }
  frame();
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
initMotionAndNav();
initProjectsPipelineBackdrop();
initHeroCanvas();

const yearEl = qs("#footer-year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
