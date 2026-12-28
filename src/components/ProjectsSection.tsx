import { useMemo, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input, InputClear, InputGroup } from "@/components/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { PORTFOLIO_DATA, type PinnedProject } from "@/data/portfolioData";

type DomainFilter = "all" | "quant" | "nlp" | "vision" | "speech";

interface ProjectsSectionProps {
  onOpenProject: (project: PinnedProject) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<DomainFilter>("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredPinned = useMemo(() => {
    return PORTFOLIO_DATA.pinnedProjects.filter((p) => {
      if (filter !== "all" && p.domain !== filter) return false;
      if (!normalizedQuery) return true;
      return `${p.title} ${p.repoName} ${p.tag} ${p.oneLineDesc} ${p.stack.join(" ")}`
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

  function onRowPointerMove(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
  }

  return (
    <section id="projects" className="sd-section" aria-label="Pinned projects">
      <div className="sd-wrap">
        <div className="sd-section-head">
          <div>
            <h2 className="sd-h2">Pinned projects</h2>
          </div>

          <div className="sd-work-controls">
            <div id="project-filters">
              <SegmentedControl<DomainFilter>
                aria-label="Filter pinned projects"
                value={filter}
                onValueChange={(v) => { if (v) setFilter(v); }}
                size="sm"
              >
                <SegmentedControlItem value="all">All</SegmentedControlItem>
                <SegmentedControlItem value="nlp">NLP &amp; VLM</SegmentedControlItem>
                <SegmentedControlItem value="vision">CV</SegmentedControlItem>
                <SegmentedControlItem value="quant">Quant</SegmentedControlItem>
                <SegmentedControlItem value="speech">Speech</SegmentedControlItem>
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

        {/* Exact GitHub pinned order (01..06): wording only — 1-line topic + 1-line description */}
        {filteredPinned.length > 0 ? (
          <ol className="sd-pinned-grid">
            {filteredPinned.map((p) => (
              <li
                key={p.id}
                className="sd-pinned-card"
                data-project-id={p.id}
                onPointerMove={onRowPointerMove}
              >
                <button
                  type="button"
                  className="sd-pinned-trigger"
                  onClick={() => onOpenProject(p)}
                  aria-label={`${p.title} — open details`}
                >
                  <div className="sd-pinned-topic-row">
                    <span className="sd-pinned-idx">{p.index}</span>
                    <h3 className="sd-pinned-topic">{p.title}</h3>
                    <span className="sd-pinned-meta">{p.tag}</span>
                    <span className="sd-pinned-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p className="sd-pinned-desc">{p.oneLineDesc}</p>
                </button>
              </li>
            ))}
          </ol>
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
              More work &amp; research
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
                  <span className="sd-ledger-detail">{r.note}</span>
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
