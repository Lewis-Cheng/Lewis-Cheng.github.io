import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, InputClear, InputGroup } from "@/components/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { PORTFOLIO_DATA, type FlagshipProject } from "@/data/portfolioData";

type DomainFilter = "all" | "vision" | "nlp" | "ml";

interface ProjectsSectionProps {
  onOpenProject: (project: FlagshipProject) => void;
  onZoomDiagram: (src: string, alt: string, caption: string) => void;
}

function ProjectCard({
  project,
  featured,
  onOpenProject,
  onZoomDiagram,
}: {
  project: FlagshipProject;
  featured: boolean;
  onOpenProject: (project: FlagshipProject) => void;
  onZoomDiagram: (src: string, alt: string, caption: string) => void;
}) {
  const hasEmpirical = Boolean(project.empiricalSrc);
  const [mediaView, setMediaView] = useState<"pipeline" | "empirical">("pipeline");

  const activeSrc = mediaView === "empirical" && project.empiricalSrc ? project.empiricalSrc : project.pipelineSrc;
  const activeAlt =
    mediaView === "empirical" && project.empiricalAlt ? project.empiricalAlt : project.pipelineAlt;
  const activeCaption =
    mediaView === "empirical" && project.empiricalCaption ? project.empiricalCaption : project.pipelineCaption;

  const mediaNode = (
    <figure className="project-media">
      <div className="media-toolbar">
        {hasEmpirical ? (
          <Tabs
            value={mediaView}
            onValueChange={(v) => setMediaView(v === "empirical" ? "empirical" : "pipeline")}
          >
            <TabsList variant="segmented" aria-label={`Visual view switcher for ${project.title}`}>
              <TabsTab value="pipeline">Pipeline</TabsTab>
              <TabsTab value="empirical">Empirical</TabsTab>
            </TabsList>
            <TabsPanel value="pipeline" hidden />
            <TabsPanel value="empirical" hidden />
          </Tabs>
        ) : (
          <span className="media-label-solo">Architecture pipeline</span>
        )}
        <Button
          variant="outline"
          size="sm"
          aria-label={`Zoom ${project.title} diagram`}
          onClick={() => onZoomDiagram(activeSrc, activeAlt, activeCaption)}
        >
          ⤢ Zoom
        </Button>
      </div>
      <div className="project-media-stage">
        <img
          src={activeSrc}
          alt={activeAlt}
          loading="lazy"
          onClick={() => onZoomDiagram(activeSrc, activeAlt, activeCaption)}
        />
      </div>
      <figcaption>{activeCaption}</figcaption>
    </figure>
  );

  const kpiRow = (
    <div className="work-metrics-row">
      {project.kpis.map((k) => (
        <span key={k.lbl} className="metric-token">
          {k.lbl}: <strong>{k.val}</strong>
        </span>
      ))}
    </div>
  );

  const footer = (
    <div className="work-footer">
      <a className="editorial-link" href={project.url} target="_blank" rel="noopener noreferrer">
        {project.urlLabel.replace("→", "↗")}
      </a>
      <Button variant="accent" size="sm" onClick={() => onOpenProject(project)}>
        Read Case Study →
      </Button>
    </div>
  );

  if (featured) {
    return (
      <article className="work-card work-card-featured" data-project-id={project.id}>
        <div className="work-card-featured-inner">
          <div className="work-card-copy">
            <div className="quest-meta">
              <span className="quest-num">
                #{project.index} · {project.year}
              </span>
              <span className={`chip ${project.badgeTone}`}>{project.badge}</span>
            </div>
            <h3 className="quest-title">{project.title}</h3>
            <p className="quest-desc">{project.oneLiner}</p>
            {kpiRow}
            {footer}
          </div>
          <div>{mediaNode}</div>
        </div>
      </article>
    );
  }

  return (
    <article className="work-card" data-project-id={project.id}>
      <div className="quest-meta">
        <span className="quest-num">
          #{project.index} · {project.year}
        </span>
        <span className={`chip ${project.badgeTone}`}>{project.badge}</span>
      </div>
      <h3 className="quest-title">{project.title}</h3>
      <p className="quest-desc">{project.oneLiner}</p>
      {mediaNode}
      {kpiRow}
      {footer}
    </article>
  );
}

export function ProjectsSection({ onOpenProject, onZoomDiagram }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<DomainFilter>("all");
  const [query, setQuery] = useState("");
  const [backdropVisible, setBackdropVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    function update() {
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      setBackdropVisible(r.top < vh * 0.65 && r.bottom > vh * 0.25);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredFlagship = useMemo(() => {
    return PORTFOLIO_DATA.flagshipProjects.filter((p) => {
      const domainMatch = filter === "all" || p.domain === filter;
      if (!domainMatch) return false;
      if (!normalizedQuery) return true;
      const hay = `${p.title} ${p.badge} ${p.category} ${p.oneLiner} ${p.stack.join(" ")}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [filter, normalizedQuery]);

  const filteredMore = useMemo(() => {
    if (!normalizedQuery) return PORTFOLIO_DATA.moreRepos;
    return PORTFOLIO_DATA.moreRepos.filter((r) =>
      `${r.title} ${r.name} ${r.tag} ${r.note}`.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  return (
    <>
      <div className={`projects-pipeline-bg${backdropVisible ? " is-visible" : ""}`} aria-hidden="true">
        <svg viewBox="0 0 1440 860" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
          <defs>
            <linearGradient id="pGoldBlue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#CA8A04" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#DAA520" />
            </linearGradient>
            <linearGradient id="pPurpleGreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
            <pattern id="pipeDots" width="38" height="38" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#5C3D2E" />
            </pattern>
          </defs>
          <rect width="1440" height="860" fill="url(#pipeDots)" opacity="0.5" />
          <path d="M180 185 C300 185, 310 295, 430 295 C550 295, 575 180, 710 180 C845 180, 880 325, 1005 325 C1130 325, 1150 215, 1280 215" stroke="url(#pGoldBlue)" strokeWidth="3.5" className="pipe-flow" />
          <path d="M180 435 C315 435, 310 295, 430 295 C560 295, 570 525, 710 525 C855 525, 865 325, 1005 325 C1135 325, 1145 555, 1280 555" stroke="url(#pPurpleGreen)" strokeWidth="3" className="pipe-flow" />
          <path d="M180 655 C305 655, 320 565, 445 565 C570 565, 575 525, 710 525 C855 525, 870 665, 1015 665 C1140 665, 1165 555, 1280 555" stroke="#5C3D2E" strokeWidth="2.5" className="pipe-flow" />
          <rect x="64" y="140" width="190" height="88" rx="14" fill="#2C1A10" stroke="#CA8A04" strokeWidth="2" />
          <rect x="64" y="390" width="190" height="88" rx="14" fill="#2C1A10" stroke="#A855F7" strokeWidth="2" />
          <rect x="345" y="245" width="205" height="96" rx="14" fill="#3D2517" stroke="#A855F7" strokeWidth="2.2" />
          <rect x="625" y="130" width="222" height="102" rx="14" fill="#2C1A10" stroke="#CA8A04" strokeWidth="2.4" />
          <rect x="920" y="274" width="205" height="98" rx="14" fill="#2C1A10" stroke="#22C55E" strokeWidth="2.2" />
          <rect x="1190" y="508" width="190" height="92" rx="14" fill="#3D2517" stroke="#22C55E" strokeWidth="2.2" />
        </svg>
      </div>

      <section ref={sectionRef} className="section section-projects" id="projects">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="section-kicker">01 · Selected Work</span>
              <h2 className="section-title">Selected work.</h2>
            </div>
            <p className="section-subtitle">
              Five curated systems across 3D/4D vision, medical ultrasound, multimodal QLoRA, rare-event statistics, and production MLOps. Filter by domain, search stacks, or click any diagram to zoom.
            </p>
          </div>

          <div className="projects-toolbar">
            <div id="project-filters">
              <SegmentedControl<DomainFilter>
                aria-label="Filter projects by domain"
                value={filter}
                onValueChange={(v) => { if (v) setFilter(v); }}
                size="sm"
              >
                <SegmentedControlItem value="all">All (5)</SegmentedControlItem>
                <SegmentedControlItem value="vision">3D &amp; Medical CV</SegmentedControlItem>
                <SegmentedControlItem value="nlp">Multimodal &amp; NLP</SegmentedControlItem>
                <SegmentedControlItem value="ml">Statistical ML</SegmentedControlItem>
              </SegmentedControl>
            </div>

            <div className="projects-search">
              <label htmlFor="project-search-input" className="sr-only">
                Search projects and repositories
              </label>
              <InputGroup>
                <Input
                  id="project-search-input"
                  size="md"
                  placeholder="Search stack, model, or task..."
                  value={query}
                  onValueChange={setQuery}
                />
                {query && <InputClear />}
              </InputGroup>
            </div>
          </div>

          {filteredFlagship.length > 0 ? (
            <div className="work-grid" id="flagship-spine">
              {filteredFlagship.map((p, idx) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  featured={filter === "all" && !normalizedQuery && idx === 0}
                  onOpenProject={onOpenProject}
                  onZoomDiagram={onZoomDiagram}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No flagship case studies match &ldquo;{query}&rdquo; in this category.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFilter("all");
                  setQuery("");
                }}
              >
                Reset filters
              </Button>
            </div>
          )}

          <div className="more-repos-section">
            <div className="more-repos-head">
              <div>
                <h3 className="more-repos-title">Additional Open-Source</h3>
                <p className="more-repos-sub">
                  Seven supporting repositories spanning public-sector data, speech Conformers, 3D distillation, NLP, SSL vision, RecSys, and quant.
                </p>
              </div>
              <a
                className="editorial-link"
                href="https://github.com/Lewis-Cheng?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                View all on GitHub ↗
              </a>
            </div>
            <div className="more-repos-grid" id="more-repos-grid">
              {filteredMore.map((r) => (
                <a
                  key={r.name}
                  className="mini-repo-row"
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="mini-repo-top">
                    <span className="mini-repo-title">{r.title} ↗</span>
                    <span className="mini-repo-tag">{r.tag}</span>
                  </div>
                  <div className="mini-repo-note">{r.note}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
