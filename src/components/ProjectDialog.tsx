import { buttonAttrs } from "@/components/ui/button";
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
import type { PinnedProject } from "@/data/portfolioData";

interface ProjectDialogProps {
  project: PinnedProject | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="sd-case-dialog">
        {project && (
          <>
            <DialogHeader>
              <span className="sd-mono-label">
                {project.index} · {project.tag} / {project.year}
              </span>
              <DialogTitle>{project.title}</DialogTitle>
              <DialogDescription>{project.abstract}</DialogDescription>
            </DialogHeader>

            <div className="sd-dialog-metrics">
              {project.metrics.map((m) => (
                <div key={m.label} className="sd-dialog-metric">
                  <div className="sd-dialog-metric-val">{m.value}</div>
                  <div className="sd-dialog-metric-lbl">{m.label}</div>
                </div>
              ))}
            </div>

            {project.tabs.length > 0 && (
              <>
                <p className="sd-mono-label" style={{ margin: "1.25rem 0 0.5rem" }}>
                  Specifications
                </p>
                <Tabs defaultValue={project.tabs[0].label}>
                  <TabsList variant="underline" aria-label={`Specifications for ${project.title}`}>
                    {project.tabs.map((t) => (
                      <TabsTab key={t.label} value={t.label}>
                        {t.label}
                      </TabsTab>
                    ))}
                  </TabsList>
                  {project.tabs.map((t) => (
                    <TabsPanel key={t.label} value={t.label}>
                      <pre className="sd-pre">{t.code}</pre>
                    </TabsPanel>
                  ))}
                </Tabs>
              </>
            )}

            <p className="sd-mono-label" style={{ margin: "1.25rem 0 0.5rem" }}>
              Methodology
            </p>
            <ul className="sd-stack-list">
              {project.methodology.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>

            <div className="sd-tag-line">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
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
                View on GitHub ↗
              </a>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
