import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@/components/ui/accordion";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function StackSection() {
  const { leftPillars, rightPillars, centerLayers } = PORTFOLIO_DATA.architecture;

  return (
    <section id="architecture" className="sd-section" aria-label="Technical stack">
      <div className="sd-wrap">
        <div className="sd-section-head">
          <div>
            <h2 className="sd-h2">Capabilities &amp; stack</h2>
            <p className="sd-sub">Expand any technical pillar to inspect methods, validation protocols, and tooling.</p>
          </div>
        </div>

        <div className="sd-two-col">
          <Accordion defaultValue={[leftPillars[0].title]}>
            {leftPillars.map((p) => (
              <AccordionItem key={p.title} value={p.title}>
                <AccordionTrigger>{p.title}</AccordionTrigger>
                <AccordionPanel>
                  <ul className="sd-stack-list">
                    {p.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>

          <Accordion defaultValue={[rightPillars[0].title]}>
            {rightPillars.map((p) => (
              <AccordionItem key={p.title} value={p.title}>
                <AccordionTrigger>{p.title}</AccordionTrigger>
                <AccordionPanel>
                  <ul className="sd-stack-list">
                    {p.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="sd-cap-ledger">
          <span className="sd-mono-label" style={{ display: "block", marginBottom: "0.75rem" }}>
            Architecture layers
          </span>
          {centerLayers.map((layer, idx) => (
            <div key={layer.label} className="sd-cap-row">
              <strong>0{idx + 1} · {layer.label}</strong>
              <span className="sd-mono-label">{idx === 0 ? "Applied" : idx === 4 ? "Foundation" : "Core"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
