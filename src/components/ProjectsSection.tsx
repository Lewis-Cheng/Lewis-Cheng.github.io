import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, InputClear, InputGroup } from "@/components/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { PORTFOLIO_DATA, type FlagshipProject } from "@/data/portfolioData";

type DomainFilter = "all" | "vision" | "nlp" | "ml";

const SHORT_SUMMARIES: Record<string, string> = {
  "cityu-3d-motion-watermarking": "Sparse 3D/4D motion recovery & watermarking robustness.",
  "kaggle-umud": "ResNet34 U-Net ultrasound geometry with leak-free LOOCV.",
  "meme-caption-ai": "Qwen2-VL-7B 4-bit QLoRA with CLIP splits & HumorScorer.",
  "imbalanced-tabular-classification-pytorch": "17.1:1 rare-event MLP with weighted BCE & F1 tuning.",
  "finbert-lora-rag-sentiment": "FinBERT LoRA (~9 MB) with Weaviate RAG, pytest & Docker.",
};

const SHORT_REPO_NOTES: Record<string, string> = {
  "hk-border-traffic-analytics": "11,210 daily HK border records (2021–2024).",
  "speaker-recognition-conformer-voxceleb": "Custom 6-layer Conformer on 600 speakers.",
  "nerf-gan-eg3d-distillation-losses": "Smooth L1 + VGG16 distillation atop EG3D.",
  "sentiment-analysis-phrased-w2v-bilstm": "100k-text corpus · 90.70% ± 0.60% 5-fold CV.",
  "flower-classification-moco-resnet50": "MoCo v2 contrastive SSL + 6-fold CV.",
  "llm-esr-sequential-recommendation-toys": "Sequential RecSys with MiniLM embeddings.",
  "aapl-arima-lstm-option-pricing": "Hybrid ARIMA-LSTM & Monte Carlo GBM pricing.",
};

interface ProjectsSectionProps {
  onOpenProject: (project: FlagshipProject) => void;
  onZoomDiagram: (src: string, alt: string, caption: string) => void;
}

export function ProjectsSection({ onOpenProject, onZoomDiagram }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<DomainFilter>("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredFlagship = useMemo(() => {
    return PORTFOLIO_DATA.flagshipProjects.filter((p) => {
      if (filter !== "all" && p.domain !== filter) return false;
      if (!normalizedQuery) return true;
      return `${p.title} ${p.badge} ${p.category} ${p.oneLiner} ${p.stack.join(" ")}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [filter, normalizedQuery]);

  const filteredMore = useMemo(() => {
    if (!normalizedQuery) return PORTFOLIO_DATA.moreRepos;
    return PORTFOLIO_DATA.moreRepos.filter((r) =>
      `${r.title} ${r.name} ${r.tag} ${r.note}`.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  return (
    <section id="projects" className="sd-section" aria-label="Selected work">
      <div className="sd-wrap">
        <div className="sd-section-head">
          <h2 className="sd-h2">Selected work</h2>

          <div className="sd-work-controls">
            <div id="project-filters">
              <SegmentedControl<DomainFilter>
                aria-label="Filter work"
                value={filter}
                onValueChange={(v) => { if (v) setFilter(v); }}
                size="sm"
              >
                <SegmentedControlItem value="all">All</SegmentedControlItem>
                <SegmentedControlItem value="vision">3D &amp; CV</SegmentedControlItem>
                <SegmentedControlItem value="nlp">VLM &amp; NLP</SegmentedControlItem>
                <SegmentedControlItem value="ml">Tabular</SegmentedControlItem>
              </SegmentedControl>
            </div>

            <div className="sd-search-box">
              <label htmlFor="work-search" className="sr-only">
                Search projects
              </label>
              <InputGroup>
                <Input
                  id="work-search"
                  size="sm"
                  placeholder="Search..."
                  value={query}
                  onValueChange={setQuery}
                />
                {query && <InputClear />}
              </InputGroup>
            </div>
          </div>
        </div>

        {filteredFlagship.length > 0 ? (
          <ul className="sd-work-grid">
            {filteredFlagship.map((p, idx) => {
              const isLightPlate = idx % 2 === 0;
              return (
                <li key={p.id} className="sd-work-item" data-project-id={p.id}>
                  <button
                    type="button"
                    className={`sd-work-plate ${isLightPlate ? "is-light" : "is-dark"}`}
                    onClick={() => onOpenProject(p)}
                    aria-label={`Open case study for ${p.title}`}
                  >
                    <img src={p.pipelineSrc} alt={p.pipelineAlt} loading="lazy" />
                  </button>

                  <div className="sd-work-head">
                    <h3 className="sd-work-title">{p.title}</h3>
                    <span className="sd-work-meta">{p.year.slice(-4)}</span>
                  </div>

                  <p className="sd-work-desc">{SHORT_SUMMARIES[p.id] ?? p.oneLiner}</p>

                  <div className="sd-work-actions">
                    <button type="button" className="sd-text-link" onClick={() => onOpenProject(p)}>
                      Case study ↗
                    </button>
                    <button
                      type="button"
                      className="sd-text-link"
                      onClick={() => onZoomDiagram(p.pipelineSrc, p.pipelineAlt, p.pipelineCaption)}
                    >
                      Zoom
                    </button>
                    <a className="sd-text-link" href={p.url} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="sd-empty">
            <p>No matches for &ldquo;{query}&rdquo;.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
            >
              Reset
            </Button>
          </div>
        )}

        <div className="sd-ledger-block">
          <div className="sd-ledger-head">
            <h3 className="sd-mono-label" style={{ margin: 0 }}>
              More repositories
            </h3>
            <a
              className="sd-text-link"
              href="https://github.com/Lewis-Cheng?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
          <ul className="sd-ledger">
            {filteredMore.map((r) => (
              <li key={r.name}>
                <a className="sd-ledger-row" href={r.url} target="_blank" rel="noopener noreferrer">
                  <span className="sd-ledger-title">{r.title} ↗</span>
                  <span className="sd-ledger-detail">{SHORT_REPO_NOTES[r.name] ?? r.note}</span>
                  <span className="sd-ledger-tag">{r.tag}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
