import { lazy, Suspense } from "react";

const SceneViewer3D = lazy(() => import("@/components/SceneViewer3D"));

const KEY_METRICS = [
  { name: "FinBERT LoRA", detail: "Custom test split (n=995; PhraseBank ref 85.0%)", val: "96.28%* · −97.85% params" },
  { name: "Kaggle UMUD Ultrasound", detail: "ResNet34 U-Net + classical geometry (↓ better)", val: "0.29895 LB · 0.1345 LOOCV" },
  { name: "Rare-Event Tabular (17.1:1)", detail: "PyTorch MLP + class-weighted BCE · 5-fold CV", val: "0.8020 ± 0.0194 AUC" },
  { name: "Sentiment Bi-LSTM", detail: "Phrased Word2Vec + attention · 5-fold CV", val: "90.70% ± 0.60% Acc" },
];

export function SceneSection() {
  return (
    <section id="scene-3d" className="sd-section" aria-label="3D Scene and key metrics">
      <div className="sd-wrap">
        <div className="sd-section-head">
          <h2 className="sd-h2">3D Scene</h2>
          <span className="sd-mono-label">Google model-viewer · .glb / .gltf / AR</span>
        </div>

        <Suspense
          fallback={
            <div className="sd-viewer-frame sd-viewer-loading">
              <span className="sd-mono-label">Loading model-viewer...</span>
            </div>
          }
        >
          <SceneViewer3D />
        </Suspense>

        <div className="sd-ledger-block" style={{ marginTop: "2.25rem", paddingTop: "1.5rem" }}>
          <div className="sd-ledger-head">
            <h3 className="sd-mono-label" style={{ margin: 0 }}>
              Verified benchmarks
            </h3>
            <span className="sd-mono-label">Mean ± SD · Separate tasks</span>
          </div>
          <ul className="sd-ledger">
            {KEY_METRICS.map((m) => (
              <li key={m.name} className="sd-ledger-row sd-ledger-static">
                <span className="sd-ledger-title">{m.name}</span>
                <span className="sd-ledger-detail">{m.detail}</span>
                <span className="sd-ledger-tag" style={{ color: "var(--sd-fg)" }}>
                  {m.val}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
