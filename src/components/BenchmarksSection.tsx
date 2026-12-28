import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

type BenchKey = "accuracy" | "efficiency" | "scale";

interface CvDataset {
  title: string;
  folds: string[];
  values: number[];
  mean: number;
  sd: number;
}

function CvSubplot({
  ds,
  yMin,
  yMax,
  shortName,
  barColor,
  onSelect,
}: {
  ds: CvDataset;
  yMin: number;
  yMax: number;
  shortName: string;
  barColor: string;
  onSelect: (text: string) => void;
}) {
  const W = 240;
  const H = 190;
  const padL = 34;
  const padR = 10;
  const padT = 16;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yOf = (v: number) => padT + ((yMax - v) / (yMax - yMin)) * plotH;
  const step = yMax - yMin > 12 ? 5 : 4;
  const ticks: number[] = [];
  for (let t = Math.ceil(yMin / step) * step; t <= yMax; t += step) ticks.push(t);
  const slotW = plotW / ds.folds.length;

  return (
    <div className="sd-cv-card">
      <div className="sd-cv-head">
        <span className="sd-cv-title">{ds.title}</span>
        <span className="sd-cv-stat">
          {ds.mean.toFixed(2)}% ± {ds.sd.toFixed(2)}%
        </span>
      </div>
      <svg className="sd-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${ds.title} 5-fold bar chart`}>
        {ticks.map((t) => {
          const y = yOf(t);
          return (
            <g key={t}>
              <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="var(--sd-border)" strokeDasharray="2 3" />
              <text x={padL - 5} y={y + 3.5} textAnchor="end" fill="var(--sd-muted-fg)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                {t}%
              </text>
            </g>
          );
        })}
        <rect
          x={padL}
          y={yOf(ds.mean + ds.sd)}
          width={plotW}
          height={Math.max(2, yOf(ds.mean - ds.sd) - yOf(ds.mean + ds.sd))}
          fill={barColor}
          opacity="0.14"
        />
        <line x1={padL} y1={yOf(ds.mean)} x2={W - padR} y2={yOf(ds.mean)} stroke={barColor} strokeWidth="1.5" strokeDasharray="4 3" />
        {ds.values.map((v, i) => {
          const bx = padL + slotW * i + (slotW - 22) / 2;
          const by = yOf(v);
          const bh = Math.max(2, padT + plotH - by);
          const delta = (v - ds.mean).toFixed(2);
          const sign = Number(delta) >= 0 ? "+" : "";
          const msg = `${ds.folds[i]} (${shortName}): ${v.toFixed(2)}% (${sign}${delta}% vs mean)`;
          return (
            <g
              key={ds.folds[i]}
              style={{ cursor: "pointer" }}
              onPointerEnter={() => onSelect(msg)}
              onClick={() => onSelect(msg)}
            >
              <rect x={bx} y={by} width="22" height={bh} rx="2" fill={barColor} opacity="0.9" />
              <text x={bx + 11} y={by - 4} textAnchor="middle" fill="var(--sd-fg)" fontFamily="IBM Plex Mono, monospace" fontSize="8.2" fontWeight="500">
                {v.toFixed(1)}
              </text>
              <text x={bx + 11} y={H - 10} textAnchor="middle" fill="var(--sd-muted-fg)" fontFamily="IBM Plex Mono, monospace" fontSize="10">
                {ds.folds[i]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Donut({
  segments,
  centerBig,
  centerSub,
}: {
  segments: { label: string; pct: number; color: string; displayVal: string }[];
  centerBig: string;
  centerSub: string;
}) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="sd-donut-card">
      <div className="sd-donut-wrap">
        <svg viewBox="0 0 168 168" style={{ transform: "rotate(-90deg)" }} role="img" aria-label={`${centerSub} donut chart`}>
          <circle cx="84" cy="84" r={r} fill="none" stroke="var(--sd-border)" strokeWidth="18" />
          {segments.map((s) => {
            const len = (s.pct / 100) * circ;
            const dashOffset = -offset;
            offset += len;
            return (
              <circle
                key={s.label}
                cx="84"
                cy="84"
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="18"
                strokeDasharray={`${len.toFixed(2)} ${(circ - len).toFixed(2)}`}
                strokeDashoffset={dashOffset.toFixed(2)}
              />
            );
          })}
        </svg>
        <div className="sd-donut-center">
          <div className="sd-donut-big">{centerBig}</div>
          <div className="sd-donut-sub">{centerSub}</div>
        </div>
      </div>
      <div className="sd-donut-legend">
        {segments.map((s) => (
          <div key={s.label} className="sd-donut-row">
            <span className="sd-legend-item">
              <span className="sd-swatch" style={{ background: s.color }} />
              {s.label}
            </span>
            <span className="sd-donut-val">{s.displayVal}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BenchmarksSection() {
  const [benchKey, setBenchKey] = useState<BenchKey>("accuracy");
  const [cvReadout, setCvReadout] = useState("Hover a fold bar");

  const ds = PORTFOLIO_DATA.benchmarks[benchKey];
  const finRows = PORTFOLIO_DATA.charts.perClassFinbert;

  const W = 500;
  const H = 228;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yOf = (v: number) => padT + ((100 - v) / 15) * plotH;

  // Sodium monochrome + single D-Line amber accent chart palette
  const loraSegs = [
    { label: "Trainable LoRA", pct: 2.15, color: "var(--sd-amber)", displayVal: "2.36M (2.15%)" },
    { label: "Frozen Base BERT", pct: 97.85, color: "var(--sd-muted-fg)", displayVal: "107.12M (97.85%)" },
  ];
  const domColors = ["var(--sd-amber)", "var(--sd-fg)", "var(--sd-muted-fg)", "#5C5850"];
  const domainSegs = PORTFOLIO_DATA.charts.domainMix.map((s, i) => ({
    label: s.label,
    pct: s.pct,
    color: domColors[i % domColors.length],
    displayVal: `${s.value} ${s.value === 1 ? "repo" : "repos"} (${Math.round(s.pct)}%)`,
  }));

  return (
    <section id="benchmarks" className="sd-section" aria-label="Benchmarks">
      <div className="sd-wrap">
        <div className="sd-section-head">
          <div>
            <h2 className="sd-h2">Benchmarks</h2>
            <p className="sd-sub">
              Reported with dataset context, sample standard deviations, and honest baseline references.
            </p>
          </div>
          <div id="bench-switcher">
            <SegmentedControl<BenchKey>
              aria-label="Benchmark dimension"
              value={benchKey}
              onValueChange={(v) => { if (v) setBenchKey(v); }}
              size="sm"
            >
              <SegmentedControlItem value="accuracy">Task scores</SegmentedControlItem>
              <SegmentedControlItem value="efficiency">LoRA footprint</SegmentedControlItem>
              <SegmentedControlItem value="scale">Corpus scale</SegmentedControlItem>
            </SegmentedControl>
          </div>
        </div>

        <div className="sd-bench-grid">
          <div className="sd-panel sd-panel-full">
            <div className="sd-panel-head">
              <div>
                <h3 className="sd-panel-title">Evaluation comparison</h3>
                <p className="sd-panel-sub">Separate benchmarks kept clearly distinct — never mixed on one curve.</p>
              </div>
            </div>
            <div className="sd-bench-list">
              {ds.items.map((item) => {
                const pct = Math.max(4, Math.min(100, (item.value / ds.max) * 100));
                return (
                  <div key={item.label} className="sd-bench-row">
                    <span className="sd-bench-name">{item.label}</span>
                    <div className="sd-bench-track">
                      <div
                        className={`sd-bench-fill${item.highlight ? " is-amber" : ""}`}
                        style={{ width: `${pct.toFixed(1)}%` }}
                      />
                    </div>
                    <span className="sd-bench-val">{item.display}</span>
                  </div>
                );
              })}
            </div>
            <p className="sd-bench-note">{ds.note}</p>
          </div>

          <div className="sd-panel">
            <div className="sd-panel-head">
              <div>
                <h3 className="sd-panel-title">FinBERT LoRA per-class scores</h3>
                <p className="sd-panel-sub">Custom tech-sentiment test split (n = 995; PhraseBank ref: 85.0%).</p>
              </div>
              <div className="sd-legend-row">
                <span className="sd-legend-item">
                  <span className="sd-swatch" style={{ background: "var(--sd-amber)" }} />
                  P
                </span>
                <span className="sd-legend-item">
                  <span className="sd-swatch" style={{ background: "var(--sd-fg)" }} />
                  R
                </span>
                <span className="sd-legend-item">
                  <span className="sd-swatch" style={{ background: "var(--sd-muted-fg)" }} />
                  F1
                </span>
              </div>
            </div>

            <svg className="sd-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="FinBERT LoRA per-class metrics chart">
              {[85, 90, 95, 100].map((t) => {
                const y = yOf(t);
                return (
                  <g key={t}>
                    <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="var(--sd-border)" strokeDasharray={t === 85 ? undefined : "3 3"} />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fill="var(--sd-muted-fg)" fontFamily="IBM Plex Mono, monospace" fontSize="11">
                      {t}%
                    </text>
                  </g>
                );
              })}
              {finRows.map((r, gi) => {
                const center = padL + (plotW / finRows.length) * (gi + 0.5);
                const startX = center - 50;
                const series = [
                  { k: "p", v: r.precision, c: "var(--sd-amber)" },
                  { k: "r", v: r.recall, c: "var(--sd-fg)" },
                  { k: "f", v: r.f1, c: "var(--sd-muted-fg)" },
                ];
                return (
                  <g key={r.cls}>
                    {series.map((s, si) => {
                      const x = startX + si * 36;
                      const y = yOf(s.v);
                      return (
                        <g key={s.k}>
                          <rect x={x} y={y} width="28" height={padT + plotH - y} rx="2" fill={s.c} />
                          <text x={x + 14} y={y - 5} textAnchor="middle" fill="var(--sd-fg)" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="500">
                            {s.v.toFixed(1)}
                          </text>
                        </g>
                      );
                    })}
                    <text x={center} y={H - 10} textAnchor="middle" fill="var(--sd-muted-fg)" fontFamily="IBM Plex Mono, monospace" fontSize="11">
                      {r.cls}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="sd-latency-strip">
              {PORTFOLIO_DATA.charts.latencyPercentiles.map((l) => (
                <div key={l.label} className="sd-lat-cell">
                  <div className="sd-lat-lbl">{l.label}</div>
                  <div className="sd-lat-ms">{l.ms.toFixed(1)}ms</div>
                </div>
              ))}
            </div>
          </div>

          <div className="sd-panel">
            <div className="sd-panel-head">
              <div>
                <h3 className="sd-panel-title">5-fold CV distribution (Mean ± SD)</h3>
                <p className="sd-panel-sub">Discrete bars per unordered fold on independent axes.</p>
              </div>
              <span className="sd-cv-readout" aria-live="polite">
                {cvReadout}
              </span>
            </div>

            <div className="sd-cv-grid">
              <CvSubplot
                ds={PORTFOLIO_DATA.charts.cvTabular}
                yMin={72}
                yMax={86}
                shortName="Tabular AUC"
                barColor="var(--sd-amber)"
                onSelect={setCvReadout}
              />
              <CvSubplot
                ds={PORTFOLIO_DATA.charts.cvSentiment}
                yMin={86}
                yMax={94}
                shortName="Sentiment Acc"
                barColor="var(--sd-fg)"
                onSelect={setCvReadout}
              />
            </div>
          </div>

          <div className="sd-panel sd-panel-full">
            <div className="sd-panel-head">
              <div>
                <h3 className="sd-panel-title">Parameter efficiency &amp; repository mix</h3>
                <p className="sd-panel-sub">LoRA adapter footprint (109.48M base BERT) and domain breakdown across 12 public repos.</p>
              </div>
            </div>
            <div className="sd-donuts-grid">
              <Donut segments={loraSegs} centerBig="2.15%" centerSub="LoRA trainable" />
              <Donut segments={domainSegs} centerBig="12" centerSub="Public repos" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
