import { useState } from "react";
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
  const [mediaView, setMediaView] = useState<"pipeline" | "empirical">("pipeline");

  const activeSrc =
    project && mediaView === "empirical" && project.empiricalSrc
      ? project.empiricalSrc
      : project?.pipelineSrc ?? "";
  const activeAlt =
    project && mediaView === "empirical" && project.empiricalAlt
      ? project.empiricalAlt
      : project?.pipelineAlt ?? "";
  const activeCaption =
    project && mediaView === "empirical" && project.empiricalCaption
      ? project.empiricalCaption
      : project?.pipelineCaption ?? "";

  return (
    <Dialog
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) {
          setMediaView("pipeline");
          onClose();
        }
      }}
    >
      <DialogContent className="sd-case-dialog">
        {project && (
          <>
            <DialogHeader>
              <span className="sd-mono-label">
                {project.badge} / {project.year}
              </span>
              <DialogTitle>{project.title}</DialogTitle>
              <DialogDescription>{project.abstract}</DialogDescription>
            </DialogHeader>

            <figure className="sd-dialog-figure">
              <img
                src={activeSrc}
                alt={activeAlt}
                onClick={() => onZoomDiagram(activeSrc, activeAlt, activeCaption)}
              />
              <figcaption>
                <span>{activeCaption}</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  {project.empiricalSrc && (
                    <Tabs
                      value={mediaView}
                      onValueChange={(v) => setMediaView(v === "empirical" ? "empirical" : "pipeline")}
                    >
                      <TabsList variant="segmented" aria-label="Diagram view">
                        <TabsTab value="pipeline">Pipeline</TabsTab>
                        <TabsTab value="empirical">Empirical</TabsTab>
                      </TabsList>
                      <TabsPanel value="pipeline" hidden />
                      <TabsPanel value="empirical" hidden />
                    </Tabs>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onZoomDiagram(activeSrc, activeAlt, activeCaption)}
                  >
                    Zoom
                  </Button>
                </div>
              </figcaption>
            </figure>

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
                {project.urlLabel.replace("→", "↗")}
              </a>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
