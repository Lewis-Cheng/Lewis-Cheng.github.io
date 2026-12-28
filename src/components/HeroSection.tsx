import { AnimatedNumber } from "@/components/ui/animated-number";
import { CopyButton } from "@/components/ui/copy-button";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const METRICS = [
  { value: 12, label: "Public repos", suffix: "" },
  { value: 6, label: "Pinned systems", suffix: "" },
  { value: 5, label: "IBM AI certs", suffix: "" },
  { value: 98, label: "LoRA savings", suffix: "%" },
];

export function HeroSection() {
  return (
    <section id="top" className="sd-hero" aria-label="Introduction">
      <div className="sd-wrap">
        <div className="sd-hero-intro">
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
