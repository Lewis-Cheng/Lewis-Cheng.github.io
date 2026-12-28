import { useEffect, useRef } from "react";
import { buttonAttrs } from "@/components/ui/button";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 100;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const j = 0.9 + Math.sin(i * 9.31) * 0.12;
      return {
        x: Math.cos(theta) * r * j,
        y: y * j,
        z: Math.sin(theta) * r * j,
        s: 1.6 + (i % 4) * 0.5,
        tone: i % 4 === 0 ? "gold" : i % 3 === 0 ? "purple" : "amber",
      };
    });

    let w = 0;
    let h = 0;
    let angle = 0;
    let mx = 0;
    let my = 0;
    let raf = 0;

    function resize() {
      if (!canvas?.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(320, rect.width);
      h = Math.max(420, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e: PointerEvent) {
      mx = (e.clientX / window.innerWidth - 0.5) * 0.42;
      my = (e.clientY / window.innerHeight - 0.5) * 0.28;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    function frame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      const cosY = Math.cos(angle + mx);
      const sinY = Math.sin(angle + mx);
      const cosX = Math.cos(0.24 + my);
      const sinX = Math.sin(0.24 + my);
      const cx = w * 0.76;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.54;
      const fov = 3.2;

      const proj = pts.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const persp = fov / (fov + z2 + 1.1);
        return { sx: cx + x1 * scale * persp, sy: cy + y2 * scale * persp, z: z2, s: p.s * persp, tone: p.tone };
      });

      ctx.lineWidth = 0.75;
      for (let i = 0; i < proj.length; i += 3) {
        const a = proj[i];
        for (let j = i + 1; j < Math.min(i + 8, proj.length); j++) {
          const b = proj[j];
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (d < 98) {
            ctx.strokeStyle = `rgba(202, 138, 4, ${((1 - d / 98) * 0.24).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (const p of proj) {
        const alpha = Math.max(0.22, Math.min(0.68, (1.4 - p.z) * 0.36));
        const rgb = p.tone === "gold" ? "218, 165, 32" : p.tone === "purple" ? "168, 85, 247" : "202, 138, 4";
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.s * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        angle += 0.0016;
        raf = requestAnimationFrame(frame);
      }
    }

    frame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-stage">
        <img
          className="hero-env-bg"
          src="assets/images/hero-environment.jpg"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
        />
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

        <div className="hero-portrait-wrap">
          <img
            className="hero-portrait-img"
            src="assets/images/lewis-portrait.jpg"
            alt="Portrait of Lewis Cheng by the riverside"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="hero-vignette" aria-hidden="true" />

        <div className="container hero-container">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="hero-rule" aria-hidden="true" />
              <span>Lewis Cheng — Applied AI &amp; Data Science Portfolio</span>
            </div>

            <h1 className="hero-display">
              <span className="hero-line">Data Science</span>
              <span className="hero-plus" aria-hidden="true">+</span>
              <span className="hero-line hero-line-gold">3D &amp; AI Systems</span>
            </h1>

            <p className="hero-lead">
              For medical, public-health, and applied-AI engineering teams in Hong Kong. Every system is built with leak-free validation, honest baselines, and reproducible pipelines—from 3D/4D motion recovery and ultrasound geometry to Qwen2-VL QLoRA and Weaviate RAG.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="hero-cta-link" {...buttonAttrs("primary", "lg")}>
                Explore Selected Work ↓
              </a>
            </div>

            <div className="hero-inline-links" aria-label="Secondary links">
              <a href="cv.html">Printable CV (PDF) ↗</a>
              <a href={PORTFOLIO_DATA.profile.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href={PORTFOLIO_DATA.profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={`mailto:${PORTFOLIO_DATA.profile.email}`}>{PORTFOLIO_DATA.profile.email}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
