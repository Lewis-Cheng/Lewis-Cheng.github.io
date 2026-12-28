import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function ExperienceSection() {
  return (
    <section className="section section-surface" id="experience">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="section-kicker">05 · Background</span>
            <h2 className="section-title">Background &amp; roles.</h2>
          </div>
          <p className="section-subtitle">
            CityU Data Science training paired with supervised AI research and digital analytics experience.
          </p>
        </div>

        <div className="cv-grid">
          <div>
            <h3 className="cv-heading">Education</h3>
            {PORTFOLIO_DATA.education.map((e) => (
              <article key={e.degree} className="edu-item">
                <div className="cert-top">
                  <span className="chip chip-gold">{e.period}</span>
                  <span className="cert-id">{e.location}</span>
                </div>
                <h4 className="edu-degree">{e.degree}</h4>
                <div className="edu-school">{e.institution}</div>
                <p className="exp-desc">{e.details}</p>
              </article>
            ))}
          </div>

          <div>
            <h3 className="cv-heading">Research &amp; Work Experience</h3>
            {PORTFOLIO_DATA.experience.map((ex) => (
              <article key={ex.role} className="exp-row">
                <div className="exp-row-top">
                  <h4 className="exp-role">{ex.role}</h4>
                  <span className="exp-period">{ex.period}</span>
                </div>
                <div className="exp-org">
                  {ex.organization}
                  {ex.localName ? ` · ${ex.localName}` : ""} · {ex.type} · {ex.location}
                </div>
                <p className="exp-desc">{ex.description}</p>
                <div className="tag-row">
                  {ex.skills.map((s) => (
                    <span key={s} className="tag-mono">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
