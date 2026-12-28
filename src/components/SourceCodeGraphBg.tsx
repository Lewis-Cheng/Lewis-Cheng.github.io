import { useEffect, useRef } from "react";

/**
 * Translucent source-code AST & module dependency graph backdrop.
 * Positioned fixed behind page content with radial center-softening so
 * body copy stays crisp and unobstructed.
 */
export function SourceCodeGraphBg() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (!svg) return;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, window.scrollY / max));
        svg.style.transform = `translate3d(0, ${(pct * -48).toFixed(1)}px, 0)`;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sd-code-bg" aria-hidden="true">
      <svg
        ref={svgRef}
        className="sd-code-bg-svg"
        viewBox="0 0 1600 1000"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="codeDotGrid" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" opacity="0.35" />
          </pattern>
        </defs>

        <rect width="1600" height="1000" fill="url(#codeDotGrid)" />

        {/* AST / Source-Code Module Dependency Edges */}
        <g stroke="currentColor" strokeWidth="1.2" opacity="0.5">
          <path d="M230 140 C360 140, 380 250, 500 250" />
          <path d="M230 420 C350 420, 390 250, 500 250" />
          <path d="M230 740 C370 740, 410 610, 540 610" />
          <path d="M720 250 C860 250, 880 180, 1020 180" />
          <path d="M720 250 C860 250, 880 460, 1060 460" />
          <path d="M760 610 C910 610, 930 460, 1060 460" />
          <path d="M760 610 C920 610, 960 790, 1140 790" />
          <path d="M1260 180 C1340 180, 1340 310, 1410 310" />
          <path d="M1300 460 C1370 460, 1360 310, 1410 310" />
          <path d="M1300 460 C1380 460, 1380 650, 1430 650" />
        </g>

        {/* Animated D-Line Amber Signal Pulses along key source edges */}
        <g stroke="var(--sd-amber)" strokeWidth="1.6" className="sd-code-pulse" opacity="0.85">
          <path d="M230 140 C360 140, 380 250, 500 250 C620 250, 880 180, 1020 180" />
          <path d="M230 740 C370 740, 410 610, 540 610 C760 610, 930 460, 1060 460" />
        </g>

        {/* Source-Code AST Nodes (Left Margin) */}
        <g fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="currentColor">
          <rect x="44" y="96" width="186" height="88" rx="6" stroke="currentColor" strokeWidth="1" fill="var(--sd-bg)" fillOpacity="0.45" />
          <circle cx="230" cy="140" r="3.5" fill="var(--sd-amber)" />
          <text x="58" y="118" fill="var(--sd-amber)" opacity="0.95">01 // forecast.py</text>
          <text x="58" y="138" opacity="0.8">def hybrid_arima_lstm(x):</text>
          <text x="58" y="155" opacity="0.65">  res = x - arima.fit(x)</text>
          <text x="58" y="172" opacity="0.65">  return lstm(res) + bsm</text>

          <rect x="36" y="376" width="194" height="88" rx="6" stroke="currentColor" strokeWidth="1" fill="var(--sd-bg)" fillOpacity="0.45" />
          <circle cx="230" cy="420" r="3.5" fill="currentColor" />
          <text x="50" y="398" fill="var(--sd-amber)" opacity="0.95">02 // lora_rag.py</text>
          <text x="50" y="418" opacity="0.8">LoraConfig(r=16, a=32)</text>
          <text x="50" y="435" opacity="0.65">ctx = weaviate.query(q)</text>
          <text x="50" y="452" opacity="0.65">assert params == 2.36e6</text>

          <rect x="44" y="694" width="186" height="92" rx="6" stroke="currentColor" strokeWidth="1" fill="var(--sd-bg)" fillOpacity="0.45" />
          <circle cx="230" cy="740" r="3.5" fill="var(--sd-amber)" />
          <text x="58" y="716" fill="var(--sd-amber)" opacity="0.95">04 // umud_geom.py</text>
          <text x="58" y="736" opacity="0.8">mask = unet34(img_384)</text>
          <text x="58" y="753" opacity="0.65">pa, fl, mt = fit_apo(mask)</text>
          <text x="58" y="770" opacity="0.65">loocv_calibrate(pa, mt)</text>

          {/* Center-Left / Center-Right Subtle Intermediate Graph Nodes */}
          <rect x="500" y="210" width="220" height="80" rx="6" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.65" />
          <circle cx="500" cy="250" r="3" fill="var(--sd-amber)" />
          <circle cx="720" cy="250" r="3" fill="currentColor" />
          <text x="516" y="236" opacity="0.7">ast.Module :: pipeline</text>
          <text x="516" y="256" opacity="0.55">validate_splits(dhash=True)</text>
          <text x="516" y="274" opacity="0.55">export(onnx, glb, metrics)</text>

          <rect x="540" y="572" width="220" height="76" rx="6" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.65" />
          <circle cx="540" cy="610" r="3" fill="var(--sd-amber)" />
          <circle cx="760" cy="610" r="3" fill="currentColor" />
          <text x="556" y="598" opacity="0.7">graph.Tensor :: eval</text>
          <text x="556" y="618" opacity="0.55">folds = StratifiedKFold(5)</text>
          <text x="556" y="636" opacity="0.55">return mean(s), std(s)</text>

          {/* Right Margin Source-Code Nodes */}
          <rect x="1020" y="136" width="240" height="88" rx="6" stroke="currentColor" strokeWidth="1" fill="var(--sd-bg)" fillOpacity="0.45" />
          <circle cx="1020" cy="180" r="3.5" fill="var(--sd-amber)" />
          <text x="1036" y="158" fill="var(--sd-amber)" opacity="0.95">05 // qwen2_qlora.py</text>
          <text x="1036" y="178" opacity="0.8">quant = BitsAndBytes(nf4=4)</text>
          <text x="1036" y="195" opacity="0.65">clusters = KMeans(k=30).fit(clip)</text>
          <text x="1036" y="212" opacity="0.65">loss = sft + humor_scorer(y)</text>

          <rect x="1060" y="416" width="240" height="88" rx="6" stroke="currentColor" strokeWidth="1" fill="var(--sd-bg)" fillOpacity="0.45" />
          <circle cx="1060" cy="460" r="3.5" fill="var(--sd-amber)" />
          <text x="1076" y="438" fill="var(--sd-amber)" opacity="0.95">06 // conformer.py</text>
          <text x="1076" y="458" opacity="0.8">class ConformerBlock(nn.Module):</text>
          <text x="1076" y="475" opacity="0.65">  x = x + 0.5 * ffn_macaron(x)</text>
          <text x="1076" y="492" opacity="0.65">  return attn_stats_pool(x)</text>

          <rect x="1140" y="746" width="236" height="88" rx="6" stroke="currentColor" strokeWidth="1" fill="var(--sd-bg)" fillOpacity="0.45" />
          <circle cx="1140" cy="790" r="3.5" fill="currentColor" />
          <text x="1156" y="768" fill="var(--sd-amber)" opacity="0.95">3D // motion_scene.ts</text>
          <text x="1156" y="788" opacity="0.8">loader.load(&quot;scene.glb&quot;)</text>
          <text x="1156" y="805" opacity="0.65">camera.lookAt(box.center)</text>
          <text x="1156" y="822" opacity="0.65">renderer.render(scene, cam)</text>

          {/* Far Right Endpoint Markers */}
          <rect x="1410" y="282" width="148" height="56" rx="6" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6" />
          <circle cx="1410" cy="310" r="3" fill="var(--sd-amber)" />
          <text x="1424" y="306" opacity="0.75">dist/bundle.js</text>
          <text x="1424" y="324" opacity="0.55">status: 200 OK</text>

          <rect x="1430" y="622" width="136" height="56" rx="6" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6" />
          <circle cx="1430" cy="650" r="3" fill="currentColor" />
          <text x="1444" y="646" opacity="0.75">ci :: pytest</text>
          <text x="1444" y="664" opacity="0.55">0 regressions</text>
        </g>
      </svg>
    </div>
  );
}
