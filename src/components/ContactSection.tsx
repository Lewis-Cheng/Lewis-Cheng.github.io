import { buttonAttrs } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="section-kicker">06 · Contact</span>
            <h2 className="section-title">Get in touch.</h2>
          </div>
          <p className="section-subtitle">
            Open to Public-Health &amp; Medical Data Science, Computer Vision, and Applied AI opportunities in Hong Kong SAR.
          </p>
        </div>

        <div className="contact-spread">
          <div>
            <h3 className="cv-heading">Direct Email</h3>
            <a className="contact-email-big" href={`mailto:${PORTFOLIO_DATA.profile.email}`}>
              {PORTFOLIO_DATA.profile.email}
            </a>
            <div className="contact-actions">
              <CopyButton
                text={PORTFOLIO_DATA.profile.email}
                label="Copy Email"
                copiedLabel="Copied!"
                variant="primary"
                size="md"
              />
              <a
                href={PORTFOLIO_DATA.profile.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                {...buttonAttrs("outline", "md")}
              >
                Compose in Gmail ↗
              </a>
              <a href="cv.html" {...buttonAttrs("outline", "md")}>
                Download CV ↗
              </a>
            </div>
          </div>

          <div>
            <h3 className="cv-heading">Target Focus</h3>
            <div className="tag-row">
              {PORTFOLIO_DATA.profile.targetRoles.map((r, i) => (
                <span key={r} className={`chip ${i === 0 ? "chip-emerald" : i === 1 ? "chip-purple" : "chip-gold"}`}>
                  {r}
                </span>
              ))}
            </div>
            <p className="contact-note">
              Whether hiring for Hong Kong public-health analytics (e.g., Department of Health), biomedical/3D computer vision, or applied ML engineering, browse the printable 1-page CV or connect directly on LinkedIn.
            </p>
            <div className="contact-links">
              <a className="editorial-link" href={PORTFOLIO_DATA.profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn Profile ↗
              </a>
              <a className="editorial-link" href={PORTFOLIO_DATA.profile.github} target="_blank" rel="noopener noreferrer">
                GitHub Profile ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
