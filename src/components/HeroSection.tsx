import { useState } from "react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { CopyButton } from "@/components/ui/copy-button";
import { PORTFOLIO_DATA, type PinnedProject } from "@/data/portfolioData";
import { resetMediaTilt, tiltMedia } from "@/lib/sodium-media-link";

interface HeroSectionProps {
  onOpenProject: (project: PinnedProject) => void;
}

interface CodePlate {
  id: string;
  fig: string;
  file: string;
  meta: string;
  projectId: string;
  title: string;
  lines: { num: string; text: string; accent?: boolean }[];
}

const CODE_PLATES: CodePlate[] = [
  {
    id: "finbert",
    fig: "Fig. 01",
    file: "train_lora_optuna.py",
    meta: "NLP · 96.28%*",
    projectId: "finbert-lora-rag-sentiment",
    title: "FinBERT LoRA & RAG",
    lines: [
      { num: "01", text: "cfg = LoraConfig(r=16, lora_alpha=32)", accent: true },
      { num: "02", text: "ctx = weaviate.retrieve(query, top_k=5)" },
      { num: "03", text: "model = get_peft_model(finbert, cfg)" },
      { num: "04", text: "# 2.36M / 109.48M trainable (-97.85%)" },
      { num: "05", text: "serve(adapter='~9MB', qps=16.91)", accent: true },
    ],
  },
  {
    id: "umud",
    fig: "Fig. 02",
    file: "umud_geometry.py",
    meta: "Medical CV · 0.29895 LB",
    projectId: "kaggle-umud",
    title: "Ultrasound Architecture",
    lines: [
      { num: "01", text: "apo, fasc = unet_r34(scan_384x576)", accent: true },
      { num: "02", text: "pa, fl, mt = extract_geometry(apo, fasc)" },
      { num: "03", text: "splits = dhash_group_split(samples)" },
      { num: "04", text: "# nested MultExp LOOCV S = 0.1345" },
      { num: "05", text: "calibrate_affine(pa, mt, fl='raw')", accent: true },
    ],
  },
  {
    id: "meme",
    fig: "Fig. 03",
    file: "qwen2_qlora.py",
    meta: "VLM · 4-bit NF4",
    projectId: "meme-caption-ai",
    title: "Meme Caption AI",
    lines: [
      { num: "01", text: "vlm = Qwen2VL('7B-Instruct', nf4=4)", accent: true },
      { num: "02", text: "splits = clip_kmeans(k=30, ratio='70/15/15')" },
      { num: "03", text: "loss = sft_loss + humor_scorer(pred)" },
      { num: "04", text: "# 7 linear projections · 6 humor styles" },
      { num: "05", text: "deploy_gradio(profile='L40 | 8GB')", accent: true },
    ],
  },
];

const METRICS = [
  { value: 12, label: "Public repos", suffix: "" },
  { value: 6, label: "Pinned systems", suffix: "" },
  { value: 5, label: "IBM AI certs", suffix: "" },
  { value: 98, label: "LoRA savings", suffix: "%" },
];

export function HeroSection({ onOpenProject }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CODE_PLATES[activeIdx];

  function handleInspect() {
    const found = PORTFOLIO_DATA.pinnedProjects.find((p) => p.id === current.projectId);
    if (found) onOpenProject(found);
  }

  return (
    <section id="top" className="sd-hero" aria-label="Introduction">
      <div className="sd-wrap">
        <div className="sd-hero-grid">
          <div>
            <div className="sd-identity-row">
              <div className="sd-selfie-fade">
                <img
                  src="assets/images/lewis-portrait.jpg"
                  alt="Lewis Cheng"
                  width={84}
                  height={84}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div>
                <h1 className="sd-hero-title">Lewis Cheng</h1>
                <p className="sd-hero-role">Data Science &amp; 3D AI · Hong Kong</p>
              </div>
            </div>

            <p className="sd-hero-lead-short">
              CityU Data Science (Top 10% Capstone) &amp; Research Assistant — 3D vision, medical imaging, and applied AI.
            </p>

            <ul className="sd-disciplines" aria-label="Core disciplines">
              <li>3D Vision</li>
              <li>Medical CV</li>
              <li>Multimodal AI</li>
            </ul>

            <div className="sd-hero-actions">
              <a href="#projects" className="sd-pill-cta">
                <span>View work</span>
                <span aria-hidden="true">↓</span>
              </a>

              <span className="sd-email-inline">
                <a href={`mailto:${PORTFOLIO_DATA.profile.email}`}>{PORTFOLIO_DATA.profile.email}</a>
                <CopyButton
                  text={PORTFOLIO_DATA.profile.email}
                  aria-label="Copy email address"
                  variant="ghost"
                  size="icon"
                />
              </span>
            </div>
          </div>

          {/* Interactive Optical Source-Code Stage (zero pipeline graphs) */}
          <div
            className="sd-stage sd-code-stage"
            role="group"
            aria-label="Featured architecture snapshot"
            onPointerMove={tiltMedia}
            onPointerLeave={resetMediaTilt}
            onPointerCancel={resetMediaTilt}
          >
            <div className="sd-stage-top">
              <span>{current.fig} · {current.file}</span>
              <span>{current.meta}</span>
            </div>

            <span className="sd-crosshair sd-crosshair-left" aria-hidden="true">+</span>
            <span className="sd-crosshair sd-crosshair-right" aria-hidden="true">+</span>

            <div className="sd-code-body" aria-live="polite">
              {current.lines.map((line, idx) => (
                <div key={line.num} className={`sd-code-line${line.accent ? " is-accent" : ""}`}>
                  <span className="sd-code-ln">{line.num}</span>
                  <code>
                    {line.text}
                    {idx === current.lines.length - 1 && (
                      <span className="sd-code-cursor" aria-hidden="true" />
                    )}
                  </code>
                </div>
              ))}
            </div>

            <div className="sd-stage-bottom">
              <button type="button" className="sd-stage-inspect" onClick={handleInspect}>
                <span>{current.title}</span>
                <span aria-hidden="true">↗</span>
              </button>

              <div className="sd-stage-stepper" role="tablist" aria-label="Select featured snapshot">
                {CODE_PLATES.map((plate, idx) => (
                  <button
                    key={plate.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    aria-label={plate.title}
                    className={`sd-step-btn${idx === activeIdx ? " active" : ""}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="sd-metrics-strip" aria-label="Summary metrics">
          {METRICS.map((m) => (
            <div key={m.label} className="sd-metric-cell">
              <div className="sd-metric-num">
                <AnimatedNumber value={m.value} label={m.label} suffix={m.suffix} />
              </div>
              <div className="sd-metric-lbl">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
