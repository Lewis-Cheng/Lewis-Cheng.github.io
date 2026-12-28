import { CopyButton } from "@/components/ui/copy-button";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function AboutSection() {
  return (
    <section id="about-profile" className="sd-section" aria-label="About and certifications">
      <div className="sd-wrap">
        <div className="sd-two-col">
          <div>
            <h2 className="sd-h2" style={{ marginBottom: "1rem" }}>
              About
            </h2>
            <p className="sd-bio-lead">
              CityU Data Science graduate (Top 10% Capstone) researching sparse 3D/4D motion recovery and digital watermarking.
            </p>
            <p className="sd-bio-p">
              I focus on leak-free validation, plain failure diagnosis, and reproducible pipelines for health, vision, and applied AI.
            </p>
            <div className="sd-tag-line">
              {PORTFOLIO_DATA.profile.selfDescription.chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>

          <div>
            <div className="sd-ledger-head" style={{ marginBottom: "0.25rem" }}>
              <h2 className="sd-h2" style={{ fontSize: "1.2rem" }}>
                Certifications
              </h2>
              <span className="sd-mono-label">{PORTFOLIO_DATA.certifications.length} IBM</span>
            </div>
            <div>
              {PORTFOLIO_DATA.certifications.map((c) => (
                <div key={c.credentialId} className="sd-cert-item">
                  <div style={{ minWidth: 0 }}>
                    <div className="sd-cert-title">{c.title}</div>
                    <div className="sd-cert-meta">
                      {c.date} · {c.credentialId}
                    </div>
                  </div>
                  <CopyButton
                    text={c.credentialId}
                    label="Copy"
                    copiedLabel="Copied"
                    aria-label={`Copy credential ID ${c.credentialId}`}
                    variant="outline"
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
