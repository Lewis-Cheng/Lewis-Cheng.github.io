import { Button, buttonAttrs } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import type { FlagshipProject } from "@/data/portfolioData";

interface ProjectDialogProps {
  project: FlagshipProject | null;
  onClose: () => void;
  onZoomDiagram: (src: string, alt: string, caption: string) => void;
}

export function ProjectDialog({ project, onClose, onZoomDiagram }: ProjectDialogProps) {
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="case-dialog">
        {project && (
          <>
            <DialogHeader>
              <span className={`chip ${project.badgeTone}`}>
                {project.badge} · {project.year}
              </span>
              <DialogTitle>{project.title}</DialogTitle>
              <DialogDescription>{project.abstract}</DialogDescription>
            </DialogHeader>

            {project.pipelineSrc && (
              <figure className="modal-diagram">
                <img
                  src={project.pipelineSrc}
                  alt={project.pipelineAlt}
                  onClick={() => onZoomDiagram(project.pipelineSrc, project.pipelineAlt, project.pipelineCaption)}
                />
                <figcaption>
                  <span>{project.pipelineCaption}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onZoomDiagram(project.pipelineSrc, project.pipelineAlt, project.pipelineCaption)}
                  >
                    ⤢ Zoom
                  </Button>
                </figcaption>
              </figure>
            )}

            <div className="modal-metrics">
              {project.metrics.map((m) => (
                <div key={m.label} className="modal-metric">
                  <div className="modal-metric-val">{m.value}</div>
                  <div className="modal-metric-label">{m.label}</div>
                </div>
              ))}
            </div>

            {project.tabs.length > 0 && (
              <>
                <div className="modal-sub">Technical Specifications</div>
                <Tabs defaultValue={project.tabs[0].label}>
                  <TabsList variant="underline" aria-label={`Technical specs for ${project.title}`}>
                    {project.tabs.map((t) => (
                      <TabsTab key={t.label} value={t.label}>
                        {t.label}
                      </TabsTab>
                    ))}
                  </TabsList>
                  {project.tabs.map((t) => (
                    <TabsPanel key={t.label} value={t.label}>
                      <pre className="panel-code">{t.code}</pre>
                    </TabsPanel>
                  ))}
                </Tabs>
              </>
            )}

            <div className="modal-sub">Architecture &amp; Methodology</div>
            <ul className="modal-list">
              {project.methodology.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>

            <div className="modal-sub">Technologies</div>
            <div className="tag-row">
              {project.stack.map((tech) => (
                <span key={tech} className="tag-mono">
                  {tech}
                </span>
              ))}
            </div>

            <DialogFooter>
              <DialogClose variant="outline">Close</DialogClose>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                {...buttonAttrs("primary", "md")}
              >
                {project.urlLabel.replace("→", "↗")}
              </a>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
