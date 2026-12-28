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
  color: string;
}

function CvSubplot({
  ds,
  yMin,
  yMax,
  shortName,
  onSelect,
}: {
  ds: CvDataset;
  yMin: number;
  yMax: number;
  shortName: string;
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
    <div className="cv-subplot">
      <div className="cv-subplot-head">
        <span className="cv-subplot-title">{ds.title}</span>
        <span className="cv-subplot-stat">
          {ds.mean.toFixed(2)}% ± {ds.sd.toFixed(2)}%
        </span>
      </div>
      <svg className="svg-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${ds.title} 5-fold bar chart`}>
        {ticks.map((t) => {
          const y = yOf(t);
          return (
            <g key={t}>
              <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="var(--chart-grid)" strokeDasharray="2 3" />
              <text x={padL - 5} y={y + 3.5} textAnchor="end" fill="var(--sd-muted-fg)" fontFamily="JetBrains Mono, monospace" fontSize="9">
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
          fill={ds.color}
          opacity="0.18"
        />
        <line x1={padL} y1={yOf(ds.mean)} x2={W - padR} y2={yOf(ds.mean)} stroke={ds.color} strokeWidth="1.5" strokeDasharray="4 3" />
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
              <rect x={bx} y={by} width="22" height={bh} rx="3" fill={ds.color} opacity="0.92" />
              <text x={bx + 11} y={by - 4} textAnchor="middle" fill="var(--chart-text)" fontFamily="JetBrains Mono, monospace" fontSize="8.2" fontWeight="600">
                {v.toFixed(1)}
              </text>
              <text x={bx + 11} y={H - 10} textAnchor="middle" fill="var(--chart-sub)" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">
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
    <div className="donut-block">
      <div className="donut-svg-wrap">
        <svg viewBox="0 0 168 168" style={{ transform: "rotate(-90deg)" }} role="img" aria-label={`${centerSub} donut chart`}>
          <circle cx="84" cy="84" r={r} fill="none" stroke="var(--chart-grid)" strokeWidth="20" />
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
                strokeWidth="20"
                strokeDasharray={`${len.toFixed(2)} ${(circ - len).toFixed(2)}`}
                strokeDashoffset={dashOffset.toFixed(2)}
              />
            );
          })}
        </svg>
        <div className="donut-center">
          <div className="donut-center-big">{centerBig}</div>
          <div className="donut-center-sub">{centerSub}</div>
        </div>
      </div>
      <div className="donut-legend">
        {segments.map((s) => (
          <div key={s.label} className="donut-leg-row">
            <span className="legend-item">
              <span className="legend-swatch" style={{ background: s.color }} />
              {s.label}
            </span>
            <span className="donut-leg-val">{s.displayVal}</span>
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

  const loraSegs = PORTFOLIO_DATA.charts.loraParams.map((s) => ({
    ...s,
    displayVal: `${s.value}M (${s.pct}%)`,
  }));
  const domainSegs = PORTFOLIO_DATA.charts.domainMix.map((s) => ({
    ...s,
    displayVal: `${s.value} ${s.value === 1 ? "repo" : "repos"} (${Math.round(s.pct)}%)`,
  }));

  return (
    <section className="section section-surface" id="benchmarks">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="section-kicker">03 · Empirical Evidence</span>
            <h2 className="section-title">Benchmarks.</h2>
          </div>
          <p className="section-subtitle">
            Reported transparently with dataset context, sample standard deviations, and baseline references—never mixing unrelated tasks on one curve.
          </p>
        </div>

        <div className="graphs-dashboard">
          <div className="panel graph-card-full">
            <div className="graph-head">
              <div>
                <h3 className="graph-title">Benchmark Explorer</h3>
                <p className="graph-sub">Switch between qualified task scores, LoRA footprint &amp; serving telemetry, and dataset scale.</p>
              </div>
              <div id="bench-switcher">
                <SegmentedControl<BenchKey>
                  aria-label="Benchmark dimension"
                  value={benchKey}
                  onValueChange={(v) => { if (v) setBenchKey(v); }}
                  size="sm"
                >
                  <SegmentedControlItem value="accuracy">Task Scores</SegmentedControlItem>
                  <SegmentedControlItem value="efficiency">LoRA Footprint</SegmentedControlItem>
                  <SegmentedControlItem value="scale">Corpus Scale</SegmentedControlItem>
                </SegmentedControl>
              </div>
            </div>

            <div className="bench-bars">
              {ds.items.map((item) => {
                const pct = Math.max(5, Math.min(100, (item.value / ds.max) * 100));
                return (
                  <div key={item.label} className="bench-row">
                    <div className="bench-name">{item.label}</div>
                    <div className="bench-track">
                      <div className={`bench-fill${item.highlight ? " highlight" : ""}`} style={{ width: `${pct.toFixed(1)}%` }} />
                    </div>
                    <div className="bench-val">{item.display}</div>
                  </div>
                );
              })}
            </div>
            <p className="graph-note">{ds.note}</p>
          </div>

          <div className="panel">
            <div className="graph-head">
              <div>
                <h3 className="graph-title">FinBERT LoRA Per-Class Scores</h3>
                <p className="graph-sub">Custom expanded tech-sentiment test split (n = 995; PhraseBank ref: 85.0%). Serving: 16.91 QPS.</p>
              </div>
              <div className="legend-row">
                <span className="legend-item">
                  <span className="legend-swatch" style={{ background: "#CA8A04" }} />
                  Precision
                </span>
                <span className="legend-item">
                  <span className="legend-swatch" style={{ background: "#C084FC" }} />
                  Recall
                </span>
                <span className="legend-item">
                  <span className="legend-swatch" style={{ background: "#22C55E" }} />
                  F1
                </span>
              </div>
            </div>

            <svg className="svg-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="FinBERT LoRA per-class metrics chart">
              {[85, 90, 95, 100].map((t) => {
                const y = yOf(t);
                return (
                  <g key={t}>
                    <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="var(--chart-grid)" strokeDasharray={t === 85 ? undefined : "3 3"} />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fill="var(--sd-muted-fg)" fontFamily="JetBrains Mono, monospace" fontSize="11">
                      {t}%
                    </text>
                  </g>
                );
              })}
              {finRows.map((r, gi) => {
                const center = padL + (plotW / finRows.length) * (gi + 0.5);
                const startX = center - 50;
                const series = [
                  { k: "p", v: r.precision, c: "#CA8A04" },
                  { k: "r", v: r.recall, c: "#C084FC" },
                  { k: "f", v: r.f1, c: "#22C55E" },
                ];
                return (
                  <g key={r.cls}>
                    {series.map((s, si) => {
                      const x = startX + si * 36;
                      const y = yOf(s.v);
                      return (
                        <g key={s.k}>
                          <rect x={x} y={y} width="28" height={padT + plotH - y} rx="4" fill={s.c} />
                          <text x={x + 14} y={y - 5} textAnchor="middle" fill="var(--chart-text)" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600">
                            {s.v.toFixed(1)}
                          </text>
                        </g>
                      );
                    })}
                    <text x={center} y={H - 10} textAnchor="middle" fill="var(--chart-sub)" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600">
                      {r.cls}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="latency-strip">
              {PORTFOLIO_DATA.charts.latencyPercentiles.map((l) => (
                <div key={l.label} className="lat-box">
                  <div className="lat-lbl">{l.label}</div>
                  <div className="lat-ms" style={{ color: l.color }}>
                    {l.ms.toFixed(1)}ms
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="graph-head">
              <div>
                <h3 className="graph-title">5-Fold CV Distribution (Mean ± SD)</h3>
                <p className="graph-sub">Discrete bar plots per unordered fold on independent axes. Hover or tap any bar for exact delta.</p>
              </div>
              <span className="cv-readout" aria-live="polite">
                {cvReadout}
              </span>
            </div>

            <div className="cv-subplots">
              <CvSubplot ds={PORTFOLIO_DATA.charts.cvTabular} yMin={72} yMax={86} shortName="Tabular AUC" onSelect={setCvReadout} />
              <CvSubplot ds={PORTFOLIO_DATA.charts.cvSentiment} yMin={86} yMax={94} shortName="Sentiment Acc" onSelect={setCvReadout} />
            </div>
          </div>

          <div className="panel graph-card-full">
            <div className="graph-head">
              <div>
                <h3 className="graph-title">Parameter Efficiency &amp; Domain Mix</h3>
                <p className="graph-sub">LoRA trainable adapter footprint (109.48M base BERT) and domain distribution across 12 public GitHub repositories.</p>
              </div>
            </div>
            <div className="donuts-grid">
              <Donut segments={loraSegs} centerBig="2.15%" centerSub="LoRA Trainable" />
              <Donut segments={domainSegs} centerBig="12" centerSub="Public ML Repos" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
