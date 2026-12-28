import { useState } from "react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { CopyButton } from "@/components/ui/copy-button";
import { PORTFOLIO_DATA, type FlagshipProject } from "@/data/portfolioData";
import { resetMediaTilt, tiltMedia } from "@/lib/sodium-media-link";

interface HeroSectionProps {
  onOpenProject: (project: FlagshipProject) => void;
}

interface StageSlide {
  id: string;
  fig: string;
  meta: string;
  title: string;
  src: string;
  alt: string;
  isLight: boolean;
  isPortrait?: boolean;
  projectId?: string;
}

const STAGE_SLIDES: StageSlide[] = [
  {
    id: "portrait",
    fig: "Fig. 01",
    meta: "Portrait / Hong Kong",
    title: "About Lewis",
    src: "assets/images/lewis-portrait.jpg",
    alt: "Portrait of Lewis Cheng by the riverside",
    isLight: false,
    isPortrait: true,
  },
  {
    id: "motion",
    fig: "Fig. 02",
    meta: "3D Vision / 2025",
    title: "3D/4D Motion & Watermarking",
    src: "assets/pipelines/pipeline-01-cityu-3d-motion.svg",
    alt: "3D/4D human motion recovery and digital watermarking pipeline",
    isLight: true,
    projectId: "cityu-3d-motion-watermarking",
  },
  {
    id: "umud",
    fig: "Fig. 03",
    meta: "Biomedical CV / 2026",
    title: "Ultrasound Muscle Architecture",
    src: "assets/pipelines/pipeline-02-kaggle-umud.svg",
    alt: "Biomedical ultrasound muscle architecture pipeline",
    isLight: true,
    projectId: "kaggle-umud",
  },
  {
    id: "meme",
    fig: "Fig. 04",
    meta: "Multimodal VLM / 2026",
    title: "Meme Caption AI (Qwen2-VL)",
    src: "assets/pipelines/pipeline-03-meme-caption-ai.svg",
    alt: "Humor-aware Qwen2-VL-7B 4-bit QLoRA pipeline",
    isLight: true,
    projectId: "meme-caption-ai",
  },
];

const METRICS = [
  { value: 12, label: "Public ML repositories", suffix: "" },
  { value: 5, label: "Verified IBM AI certs", suffix: "" },
  { value: 98, label: "LoRA param reduction", suffix: "%" },
  { value: 5, label: "Flagship case studies", suffix: "" },
];

export function HeroSection({ onOpenProject }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STAGE_SLIDES[activeIdx];

  function handleInspect() {
    if (current.projectId) {
      const found = PORTFOLIO_DATA.flagshipProjects.find((p) => p.id === current.projectId);
      if (found) {
        onOpenProject(found);
        return;
      }
    }
    document.getElementById("about-profile")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="top" className="sd-hero" aria-label="Introduction">
      <div className="sd-wrap">
        <div className="sd-hero-grid">
          <div>
            <h1 className="sd-hero-title">Lewis Cheng</h1>
            <p className="sd-hero-role">Data Science &amp; 3D AI Engineer in Hong Kong</p>

            <div className="sd-hero-bio">
              <p>
                CityU Data Science graduate (Top 10% Capstone) and Undergraduate Research Assistant building reproducible pipelines for medical imaging, 3D/4D motion recovery, and applied language models.
              </p>
              <p>
                Every system prioritizes leak-free validation, honest baselines, and clear failure diagnosis over headline metrics.
              </p>
            </div>

            <ul className="sd-disciplines" aria-label="Core disciplines">
              <li>3D &amp; 4D Vision</li>
              <li>Biomedical CV</li>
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

          <div
            className={`sd-stage${current.isLight ? " sd-stage-light" : ""}`}
            role="group"
            aria-label="Featured work preview"
            onPointerMove={tiltMedia}
            onPointerLeave={resetMediaTilt}
            onPointerCancel={resetMediaTilt}
          >
            <div className="sd-stage-top">
              <span>{current.fig}</span>
              <span>{current.meta}</span>
            </div>

            <span className="sd-crosshair sd-crosshair-left" aria-hidden="true">+</span>
            <span className="sd-crosshair sd-crosshair-right" aria-hidden="true">+</span>

            <div className="sd-stage-media">
              <img
                src={current.src}
                alt={current.alt}
                className={current.isPortrait ? "is-portrait" : undefined}
              />
            </div>

            <div className="sd-stage-bottom">
              <button type="button" className="sd-stage-inspect" onClick={handleInspect}>
                <span>{current.title}</span>
                <span aria-hidden="true">↗</span>
              </button>

              <div className="sd-stage-stepper" role="tablist" aria-label="Select featured plate">
                {STAGE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    aria-label={slide.title}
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

        <div className="sd-metrics-strip" aria-label="Portfolio summary metrics">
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
