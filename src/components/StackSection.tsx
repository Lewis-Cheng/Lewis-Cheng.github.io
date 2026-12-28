import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@/components/ui/accordion";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function StackSection() {
  const { leftPillars, rightPillars, centerLayers } = PORTFOLIO_DATA.architecture;

  return (
    <section className="section" id="architecture">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="section-kicker">04 · Capabilities</span>
            <h2 className="section-title">The stack.</h2>
          </div>
          <p className="section-subtitle">
            Expand any domain pillar around the core stack to browse validation protocols, frameworks, and research methods.
          </p>
        </div>

        <div className="hub-grid">
          <Accordion defaultValue={[leftPillars[0].title]}>
            {leftPillars.map((p) => (
              <AccordionItem key={p.title} value={p.title}>
                <AccordionTrigger>{p.title}</AccordionTrigger>
                <AccordionPanel>
                  <ul className="hub-list">
                    {p.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="hub-center">
            <div className="hub-emblem">Lewis Cheng · Core Stack</div>
            <div className="hub-layers">
              {centerLayers.map((layer) => (
                <div key={layer.label} className={`hub-layer ${layer.tone}`}>
                  {layer.label}
                </div>
              ))}
            </div>
          </div>

          <Accordion defaultValue={[rightPillars[0].title]}>
            {rightPillars.map((p) => (
              <AccordionItem key={p.title} value={p.title}>
                <AccordionTrigger>{p.title}</AccordionTrigger>
                <AccordionPanel>
                  <ul className="hub-list">
                    {p.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
