import { useEffect, useRef } from "react";

const ASCII_GLYPHS = ["h", "p", "q", "r", "i", "n", "a", "o", ":", ".", "/", "{", "}", "0", "1", "+", ";"];
const CODE_TRACES = [
  { nx: 0.78, ny: 0.14, text: "01 // arima_lstm.fit(x)" },
  { nx: 0.82, ny: 0.44, text: "02 // lora_cfg(r=16, a=32)" },
  { nx: 0.74, ny: 0.72, text: "04 // umud.loocv(0.1345)" },
  { nx: 0.04, ny: 0.86, text: "05 // qwen2_vl.nf4(k=30)" },
];

// 4x4 Bayer ordered dithering threshold matrix (0..1)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Full-viewport generative ASCII & dithered pixel-matrix backdrop inspired by
 * Morphia / Alvaro Studio contour shaders.
 *
 * - Prominent across the open right/upper Hero expanse (replacing any boxed code block).
 * - Smoothly feathers down behind text & on scroll so body copy stays 100% readable.
 * - Gently reacts to pointer movement with warm Sodium D-Line amber crest highlights.
 */
export function AsciiMatrixBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let isLight = document.documentElement.getAttribute("data-theme") === "light";

    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;
    let rafId = 0;
    let lastDraw = 0;
    let timeSec = 0;

    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) drawFrame(2.4);
    }

    function readTheme() {
      isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (reducedMotion) drawFrame(2.4);
    }

    function drawFrame(t: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 760;
      const cell = isCompact ? 13 : 12;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      // 1 at top of Hero -> smoothly eases to 0 as reader scrolls into content sections
      const heroFactor = Math.max(0, Math.min(1, 1 - scrollY / Math.max(360, height * 0.72)));

      // Palette synchronized with Sodium Warm Obsidian / Swiss Light + Morphia accent sparks
      const baseRgb = isLight ? "74, 70, 62" : "155, 151, 141";
      const brightRgb = isLight ? "20, 19, 17" : "244, 242, 236";
      const amberRgb = isLight ? "201, 122, 18" : "240, 160, 48";
      const mintRgb = isLight ? "24, 134, 102" : "126, 232, 196";

      ctx.font = `500 ${cell - 1}px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        const y = r * cell + cell * 0.5;
        const ny = y / height;
        const bayerRow = BAYER_4X4[r & 3];

        for (let c = 0; c < cols; c++) {
          const x = c * cell + cell * 0.5;
          const nx = x / width;
          const bayer = bayerRow[c & 3];

          // --- Ribbon 1: Upper-Right Sweeping ASCII Contour (Morphia wing / fluid ribbon) ---
          const cy1 =
            0.29 +
            0.14 * Math.sin(nx * 3.2 - t * 0.38) -
            0.16 * (nx - 0.52) +
            0.042 * Math.cos(nx * 6.5 + t * 0.24);
          const w1 =
            (0.042 + 0.088 * Math.pow(Math.sin(nx * 3.3 + 0.55), 2)) *
            (0.76 + 0.24 * Math.sin(nx * 2.1 - t * 0.3));
          const dist1 = Math.abs(ny - cy1) / w1;
          let asciiStrength = 0;
          if (dist1 < 1 && nx > 0.14) {
            const env = 1 - dist1;
            const ripple = 0.54 + 0.46 * Math.sin(nx * 24 - ny * 17 + t * 1.05);
            asciiStrength = env * ripple * Math.min(1, (nx - 0.14) * 3.2);
          }

          // --- Ribbon 2: Mid-Right Dithered Square Pixel-Matrix Ribbon ---
          const cy2 =
            0.57 -
            0.14 * Math.sin(nx * 2.8 + t * 0.31 + 1.15) +
            0.055 * Math.cos(nx * 5.6 - t * 0.22);
          const w2 = 0.035 + 0.072 * Math.pow(Math.cos(nx * 2.7 - 0.65), 2);
          const dist2 = Math.abs(ny - cy2) / w2;
          let pixelStrength = 0;
          if (dist2 < 1 && nx > 0.28) {
            const env = 1 - dist2;
            const wave = 0.5 + 0.5 * Math.cos(nx * 21 + ny * 15 - t * 0.9);
            pixelStrength = env * wave * Math.min(1, (nx - 0.28) * 3.5);
          }

          // --- Ribbon 3: Lower-Arc Organic Crest Ribbon (Amber-flecked ASCII) ---
          const cy3 =
            0.82 +
            0.1 * Math.sin(nx * 3.5 - t * 0.26 + 2.2) -
            0.045 * Math.cos(nx * 2.1 + t * 0.18);
          const w3 = 0.032 + 0.058 * Math.pow(Math.sin(nx * 2.5 + 1.1), 2);
          const dist3 = Math.abs(ny - cy3) / w3;
          let lowerStrength = 0;
          if (dist3 < 1) {
            const env = 1 - dist3;
            const ripple = 0.52 + 0.48 * Math.sin(nx * 19 + ny * 14 - t * 0.78);
            lowerStrength = env * ripple;
          }

          // Pointer wake interaction (gentle amber illumination & nearby sparkle)
          let pointerBoost = 0;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 14400) {
              pointerBoost = 1 - Math.sqrt(d2) / 120;
            }
          }

          const combinedAscii = Math.max(asciiStrength, lowerStrength);
          const peak = Math.max(combinedAscii, pixelStrength);
          if (peak < 0.08 && pointerBoost < 0.28) continue;

          // Spatial readability mask:
          // - In Hero: right side shines cleanly (0.95), left copy side softens (0.14)
          // - Below Hero: outer margins subtle (0.34), center reading lane faint (0.07)
          const heroMask = isCompact
            ? 0.22 + 0.45 * Math.max(0, ny - 0.48)
            : 0.13 + 0.84 * Math.pow(Math.max(0, Math.min(1, (nx - 0.34) / 0.42)), 1.35);

          const edgeDist = Math.abs(nx - 0.5) * 2; // 0 at center, 1 at viewport edges
          const scrollMask = 0.07 + 0.28 * Math.pow(edgeDist, 1.85);
          const regionFade = scrollMask + (heroMask - scrollMask) * heroFactor;

          // Ordered dithering gate for authentic Morphia crisp cell density
          if (peak + pointerBoost * 0.35 < bayer * 0.78 + 0.1) continue;

          const seed = hash2d(c, r);
          const isPixelDominant = pixelStrength > combinedAscii * 0.92 && pixelStrength > 0.16;

          if (isPixelDominant) {
            const sq = Math.max(2, Math.min(cell * 0.58, 1.8 + pixelStrength * 4.6));
            const isAmberSpark = pixelStrength > 0.68 && seed > 0.72;
            const isMintSpark = !isLight && pixelStrength > 0.76 && seed < 0.06;
            const alpha = Math.min(0.88, (0.28 + pixelStrength * 0.56 + pointerBoost * 0.35) * regionFade);
            if (alpha < 0.02) continue;

            if (pointerBoost > 0.45 || isAmberSpark) {
              ctx.fillStyle = `rgba(${amberRgb}, ${Math.min(0.95, alpha * 1.25).toFixed(3)})`;
            } else if (isMintSpark) {
              ctx.fillStyle = `rgba(${mintRgb}, ${Math.min(0.85, alpha * 1.15).toFixed(3)})`;
            } else {
              ctx.fillStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
            }
            ctx.fillRect(x - sq * 0.5, y - sq * 0.5, sq, sq);
          } else {
            const strength = Math.max(combinedAscii, pointerBoost * 0.55);
            const glyphIdx =
              Math.floor(seed * ASCII_GLYPHS.length + Math.floor(t * 1.4 + (c + r) * 0.15) * (seed > 0.85 ? 1 : 0)) %
              ASCII_GLYPHS.length;
            const ch = ASCII_GLYPHS[(glyphIdx + ASCII_GLYPHS.length) % ASCII_GLYPHS.length];

            const isAmberCrest =
              (lowerStrength > 0.56 && seed > 0.52) ||
              (asciiStrength > 0.66 && seed > 0.68) ||
              pointerBoost > 0.38;
            const isMintCrest = !isLight && asciiStrength > 0.72 && seed < 0.11;
            const alpha = Math.min(0.92, (0.26 + strength * 0.62 + pointerBoost * 0.35) * regionFade);
            if (alpha < 0.025) continue;

            if (isAmberCrest) {
              ctx.fillStyle = `rgba(${amberRgb}, ${Math.min(0.96, alpha * 1.32).toFixed(3)})`;
            } else if (isMintCrest) {
              ctx.fillStyle = `rgba(${mintRgb}, ${Math.min(0.88, alpha * 1.2).toFixed(3)})`;
            } else if (strength > 0.62) {
              ctx.fillStyle = `rgba(${brightRgb}, ${(alpha * 0.72).toFixed(3)})`;
            } else {
              ctx.fillStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
            }
            ctx.fillText(ch, x, y);
          }
        }
      }

      // Faint floating monospace code-trace annotations in open margin areas (desktop)
      if (!isCompact) {
        ctx.font = `500 11px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;
        ctx.textAlign = "left";
        for (const tr of CODE_TRACES) {
          const tx = tr.nx * width;
          const ty = tr.ny * height + Math.sin(t * 0.4 + tr.nx * 5) * 6;
          const isRight = tr.nx > 0.5;
          const traceAlpha = isRight
            ? (0.09 + 0.16 * heroFactor)
            : (0.07 + 0.05 * heroFactor);
          ctx.fillStyle = `rgba(${baseRgb}, ${traceAlpha.toFixed(3)})`;
          ctx.fillText(tr.text, tx, ty);
        }
      }
    }

    function loop(ts: number) {
      rafId = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (ts - lastDraw < 38) return; // ~26 fps smooth generative cadence
      const dt = lastDraw ? Math.min(0.08, (ts - lastDraw) / 1000) : 0.038;
      lastDraw = ts;
      timeSec += dt;
      drawFrame(timeSec);
    }

    function onScroll() {
      scrollY = window.scrollY;
      if (reducedMotion) drawFrame(2.4);
    }

    function onPointerMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    resize();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="sd-ascii-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="sd-ascii-bg-canvas" />
    </div>
  );
}
