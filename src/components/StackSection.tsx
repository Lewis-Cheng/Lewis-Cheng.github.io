import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@/components/ui/accordion";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function StackSection() {
  const { leftPillars, rightPillars } = PORTFOLIO_DATA.architecture;

  return (
    <section id="architecture" className="sd-section" aria-label="Technical stack">
      <div className="sd-wrap">
        <div className="sd-section-head">
          <h2 className="sd-h2">Stack</h2>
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
      </div>
    </section>
  );
}
