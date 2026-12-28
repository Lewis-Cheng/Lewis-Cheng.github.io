import { CopyButton } from "@/components/ui/copy-button";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function AboutSection() {
  const sd = PORTFOLIO_DATA.profile.selfDescription;

  return (
    <section className="section section-ruled" id="about-profile">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="section-kicker">02 · Profile &amp; Credentials</span>
            <h2 className="section-title">About &amp; certs.</h2>
          </div>
          <p className="section-subtitle">
            Research philosophy grounded in honest validation, transparent failure diagnosis, and continuous technical upskilling.
          </p>
        </div>

        <div className="about-spread">
          <article className="about-prose">
            <p className="self-desc-lead">{sd.lead}</p>
            {sd.paragraphs.map((p) => (
              <p key={p} className="self-desc-p">
                {p}
              </p>
            ))}
            <div className="self-desc-chips">
              {sd.chips.map((c, idx) => (
                <span
                  key={c}
                  className={`chip ${idx === 0 ? "chip-gold" : idx === 2 ? "chip-purple" : "chip-emerald"}`}
                >
                  {c}
                </span>
              ))}
            </div>
          </article>

          <article className="certs-ledger">
            <div className="certs-heading-row">
              <span className="certs-label">Verified Credentials</span>
              <span className="chip chip-emerald">{PORTFOLIO_DATA.certifications.length} IBM Certs</span>
            </div>
            <div className="hero-cert-list">
              {PORTFOLIO_DATA.certifications.map((c) => (
                <div key={c.credentialId} className="hero-cert-item">
                  <div className="hero-cert-main">
                    <div className="hero-cert-name">{c.title}</div>
                    <div className="hero-cert-meta">
                      {c.issuer} · {c.date} · ID: {c.credentialId}
                    </div>
                  </div>
                  <CopyButton
                    text={c.credentialId}
                    label="Copy ID"
                    copiedLabel="Copied"
                    aria-label={`Copy credential ID ${c.credentialId}`}
                    variant="outline"
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
