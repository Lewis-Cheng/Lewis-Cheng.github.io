import { CopyButton } from "@/components/ui/copy-button";
import { LocalTime } from "@/components/ui/local-time";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function ContactSection() {
  return (
    <section id="contact" className="sd-section" aria-label="Contact">
      <div className="sd-wrap">
        <span className="sd-mono-label">Contact</span>
        <div className="sd-contact-email-row">
          <a className="sd-contact-email" href={`mailto:${PORTFOLIO_DATA.profile.email}`}>
            {PORTFOLIO_DATA.profile.email}
          </a>
          <CopyButton
            text={PORTFOLIO_DATA.profile.email}
            label="Copy"
            copiedLabel="Copied"
            aria-label="Copy email address"
            variant="outline"
            size="sm"
          />
        </div>

        <div className="sd-colophon">
          <div className="sd-colophon-links">
            <a href={PORTFOLIO_DATA.profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={PORTFOLIO_DATA.profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={PORTFOLIO_DATA.profile.gmailCompose} target="_blank" rel="noopener noreferrer">
              Compose in Gmail ↗
            </a>
            <a href="cv.html">Printable CV ↗</a>
          </div>

          <div className="sd-colophon-status">
            <LocalTime timeZone="Asia/Hong_Kong" city="Hong Kong" />
            <StatusIndicator status="success" label="Available for work" />
          </div>
        </div>
      </div>
    </section>
  );
}
