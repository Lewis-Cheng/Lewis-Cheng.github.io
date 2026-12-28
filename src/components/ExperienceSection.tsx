import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const SHORT_EXP: Record<string, string> = {
  "Undergraduate Research Assistant (Supervised Research)":
    "Sparse 3D/4D motion recovery (kata karate), joint-orientation evaluation, and watermarking robustness experiments.",
  "Digital Marketing Intern":
    "Campaign analytics, webpage development, SEO/SEM reporting, and Excel data analysis.",
};

export function ExperienceSection() {
  return (
    <section id="experience" className="sd-section" aria-label="Experience and education">
      <div className="sd-wrap">
        <div className="sd-two-col">
          <div>
            <h2 className="sd-h2" style={{ marginBottom: "1.5rem" }}>
              Experience
            </h2>
            <Timeline orientation="vertical">
              {PORTFOLIO_DATA.experience.map((ex, i) => {
                const isCurrent = i === 0;
                const isLast = i === PORTFOLIO_DATA.experience.length - 1;
                return (
                  <TimelineItem key={ex.role} status={isCurrent ? "current" : "complete"}>
                    <TimelineMarker />
                    {!isLast && <TimelineConnector />}
                    <TimelineTime>{ex.period}</TimelineTime>
                    <TimelineTitle>{ex.role}</TimelineTitle>
                    <TimelineDescription>
                      <div style={{ fontWeight: 500, color: "var(--sd-fg)", marginBottom: "0.25rem" }}>
                        {ex.organization} · {ex.location}
                      </div>
                      <div>{SHORT_EXP[ex.role] ?? ex.description}</div>
                    </TimelineDescription>
                  </TimelineItem>
                );
              })}
            </Timeline>
          </div>

          <div>
            <h2 className="sd-h2" style={{ marginBottom: "1.5rem" }}>
              Education
            </h2>
            {PORTFOLIO_DATA.education.map((e) => (
              <article key={e.degree} className="sd-edu-card">
                <div className="sd-mono-label">
                  {e.period} · {e.location}
                </div>
                <h3>{e.degree}</h3>
                <div className="sd-edu-school">{e.institution}</div>
                <p className="sd-bio-p" style={{ margin: 0 }}>
                  Top-10% Capstone in CV &amp; geometric modeling · 3D Vision, GenAI, LLMs, Statistics.
                </p>
              </article>
            ))}

            <span className="sd-mono-label" style={{ display: "block", marginBottom: "0.5rem" }}>
              Target focus
            </span>
            {PORTFOLIO_DATA.profile.targetRoles.map((r) => (
              <div key={r} className="sd-cap-row">
                <strong>{r}</strong>
                <span className="sd-mono-label">Hong Kong</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
