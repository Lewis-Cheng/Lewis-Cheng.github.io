import { useEffect, useRef } from "react";

interface GuideEntry {
  tag: string;
  pose: string;
  text: string;
}

const PET_SPRITES: Record<string, string> = {
  "walk-1": "assets/pet/walk-1.webp",
  "walk-2": "assets/pet/walk-2.webp",
  "walk-3": "assets/pet/walk-3.webp",
  wave: "assets/pet/wave.webp",
  camera: "assets/pet/camera.webp",
  sit: "assets/pet/sit.webp",
  jump: "assets/pet/jump.webp",
  wink: "assets/pet/wink.webp",
  stand: "assets/pet/stand.webp",
  sleep: "assets/pet/sleep.webp",
};

const PROJECT_GUIDES: Record<string, GuideEntry> = {
  "cityu-3d-motion-watermarking": {
    tag: "01 · 3D Motion & Watermark",
    pose: "camera",
    text: "Plan: recover 3D/4D karate motion from uncalibrated video & test digital watermarking robustness against common manipulations.",
  },
  "kaggle-umud": {
    tag: "02 · Ultrasound CV Plan",
    pose: "camera",
    text: "Idea: pair ResNet34 U-Nets with classical muscle geometry and leak-free LOOCV so offline gains match hidden test transfer.",
  },
  "meme-caption-ai": {
    tag: "03 · Meme VLM Plan",
    pose: "wink",
    text: "Idea: fine-tune Qwen2-VL-7B with 4-bit QLoRA, CLIP K-Means splits to stop template leakage, and a 4-signal HumorScorer.",
  },
  "imbalanced-tabular-classification-pytorch": {
    tag: "04 · Rare-Event ML Plan",
    pose: "sit",
    text: "Plan: handle 17.1:1 skew with RobustScaler, PCA, inverse-weighted BCE loss, and per-fold F1 threshold calibration.",
  },
  "finbert-lora-rag-sentiment": {
    tag: "05 · FinBERT RAG Plan",
    pose: "jump",
    text: "Idea: upgrade FinBERT with Weaviate RAG, a ~9 MB LoRA adapter (2.36M params), Optuna tuning, pytest, and Docker CI/CD.",
  },
};

const SECTION_GUIDES: Record<string, GuideEntry> = {
  top: {
    tag: "Welcome",
    pose: "wave",
    text: "Click any project, chart, or section and I'll walk over to explain the plan & idea!",
  },
  projects: {
    tag: "01 · Selected Work",
    pose: "camera",
    text: "Use the filter & search bar above, or click any project card to hear its plan & idea!",
  },
  "about-profile": {
    tag: "02 · About & Certs",
    pose: "sit",
    text: "Built around honest validation and plain failure diagnosis—paired with 5 verified IBM AI credentials.",
  },
  benchmarks: {
    tag: "03 · Benchmarks",
    pose: "jump",
    text: "Every fold shows mean ± SD with sample context so claims match real statistical evidence.",
  },
  architecture: {
    tag: "04 · The Stack",
    pose: "wink",
    text: "How the pieces connect: statistical care at the base, deep learning in the middle, health & 3D apps on top.",
  },
  experience: {
    tag: "05 · Experience",
    pose: "stand",
    text: "CityU supervised 3D/4D vision & watermarking research paired with digital analytics work at R-Digital.",
  },
  contact: {
    tag: "06 · Get In Touch",
    pose: "wave",
    text: "Open to Hong Kong public-health, medical CV, and applied AI roles—copy the email or grab the printable CV!",
  },
};

const WALK_SEQ = ["walk-1", "walk-2", "walk-3", "walk-2"];
const SPEAK_MS = 4000;
const WALK_SPEED = 360;

interface MascotGuideProps {
  modalOpen: boolean;
}

export function MascotGuide({ modalOpen }: MascotGuideProps) {
  const wrapRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const tagRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const spriteBtnRef = useRef<HTMLButtonElement | null>(null);
  const sleepBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalOpenRef = useRef(modalOpen);
  modalOpenRef.current = modalOpen;

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    const bubble = bubbleRef.current;
    const bubbleTag = tagRef.current;
    const bubbleText = textRef.current;
    const spriteBtn = spriteBtnRef.current;
    const sleepBtn = sleepBtnRef.current;
    if (!wrap || !img || !bubble || !bubbleTag || !bubbleText || !spriteBtn || !sleepBtn) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.values(PET_SPRITES).forEach((src) => {
      const pre = new Image();
      pre.src = src;
    });

    const isMobile = () => window.innerWidth <= 860;

    const pet = {
      sectionId: "top",
      sleeping: false,
      walking: false,
      bubbleOpen: false,
      posX: Math.max(10, window.innerWidth - 122),
      posY: Math.max(92, window.innerHeight - 196),
      targetX: 0,
      targetY: 0,
      walkFrame: 0,
      walkFrameTimer: 0,
      lastTs: 0,
      rafId: 0,
      speakTimer: null as ReturnType<typeof setTimeout> | null,
      actionToken: 0,
      onArrive: null as (() => void) | null,
    };

    const spriteSize = () => (isMobile() ? 82 : pet.sleeping ? 82 : 112);

    function setPose(key: string) {
      const src = PET_SPRITES[key] || PET_SPRITES.wave;
      if (img && img.getAttribute("src") !== src) img.setAttribute("src", src);
    }

    function applyTransform() {
      if (!wrap) return;
      if (isMobile()) {
        wrap.style.transform = "";
        return;
      }
      wrap.style.transform = `translate3d(${pet.posX.toFixed(1)}px, ${pet.posY.toFixed(1)}px, 0)`;
    }

    function clampPos(x: number, y: number): [number, number] {
      const sz = spriteSize();
      const minX = 10;
      const maxX = Math.max(minX, window.innerWidth - sz - 10);
      const minY = 92;
      const maxY = Math.max(minY, window.innerHeight - sz - 24);
      return [Math.max(minX, Math.min(maxX, x)), Math.max(minY, Math.min(maxY, y))];
    }

    function getClosestEdgeTarget(fromX = pet.posX, fromY = pet.posY) {
      const sz = spriteSize();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const goLeft = fromX + sz / 2 < vw / 2;
      const edgeX = goLeft ? 10 : Math.max(10, vw - sz - 10);
      const edgeY = !goLeft && fromY > vh - sz - 84 ? Math.max(92, vh - sz - 84) : fromY;
      const [x, y] = clampPos(edgeX, edgeY);
      return { x, y, goLeft };
    }

    function positionBubble() {
      if (!bubble) return;
      bubble.classList.remove("bubble-align-left", "bubble-align-right", "bubble-below");
      if (isMobile()) {
        bubble.classList.add("bubble-align-left");
        return;
      }
      if (pet.posX < 180) bubble.classList.add("bubble-align-left");
      else if (pet.posX > window.innerWidth - 290) bubble.classList.add("bubble-align-right");
      if (pet.posY < 220) bubble.classList.add("bubble-below");
    }

    function showBubble(guide: GuideEntry) {
      if (!bubble || !bubbleTag || !bubbleText || !spriteBtn) return;
      bubbleTag.textContent = guide.tag;
      bubbleText.textContent = guide.text;
      positionBubble();
      bubble.hidden = false;
      pet.bubbleOpen = true;
      spriteBtn.setAttribute("aria-expanded", "true");
    }

    function hideBubble() {
      if (!bubble || !spriteBtn) return;
      bubble.hidden = true;
      pet.bubbleOpen = false;
      spriteBtn.setAttribute("aria-expanded", "false");
    }

    function clearPendingTimers() {
      if (pet.speakTimer) {
        clearTimeout(pet.speakTimer);
        pet.speakTimer = null;
      }
      if (pet.rafId) {
        cancelAnimationFrame(pet.rafId);
        pet.rafId = 0;
      }
    }

    function walkStep(ts: number) {
      if (!pet.walking || !wrap) return;
      if (!pet.lastTs) pet.lastTs = ts;
      const dt = Math.min(0.05, (ts - pet.lastTs) / 1000);
      pet.lastTs = ts;

      const dx = pet.targetX - pet.posX;
      const dy = pet.targetY - pet.posY;
      const dist = Math.hypot(dx, dy);

      if (dist <= 10) {
        pet.posX = pet.targetX;
        pet.posY = pet.targetY;
        applyTransform();
        pet.walking = false;
        wrap.classList.remove("is-walking");
        pet.rafId = 0;
        const cb = pet.onArrive;
        pet.onArrive = null;
        cb?.();
        return;
      }

      const step = Math.min(dist, WALK_SPEED * dt);
      pet.posX += (dx / dist) * step;
      pet.posY += (dy / dist) * step;
      applyTransform();

      if (dx < -4) wrap.classList.add("facing-left");
      else if (dx > 4) wrap.classList.remove("facing-left");

      pet.walkFrameTimer += dt * 1000;
      if (pet.walkFrameTimer >= 130) {
        pet.walkFrameTimer = 0;
        pet.walkFrame = (pet.walkFrame + 1) % WALK_SEQ.length;
        setPose(WALK_SEQ[pet.walkFrame]);
      }

      pet.rafId = requestAnimationFrame(walkStep);
    }

    function walkTo(tx: number, ty: number, onArrive?: () => void) {
      if (!wrap) return;
      const [cx, cy] = clampPos(tx, ty);
      pet.targetX = cx;
      pet.targetY = cy;
      pet.onArrive = onArrive ?? null;

      if (isMobile() || reducedMotion || Math.hypot(cx - pet.posX, cy - pet.posY) <= 12) {
        if (!isMobile()) {
          pet.posX = cx;
          pet.posY = cy;
          applyTransform();
        }
        pet.walking = false;
        wrap.classList.remove("is-walking");
        const cb = pet.onArrive;
        pet.onArrive = null;
        cb?.();
        return;
      }

      wrap.classList.remove("is-idle");
      wrap.classList.add("is-walking");
      pet.walking = true;
      pet.walkFrame = 0;
      pet.walkFrameTimer = 0;
      pet.lastTs = 0;
      setPose(WALK_SEQ[0]);
      if (pet.rafId) cancelAnimationFrame(pet.rafId);
      pet.rafId = requestAnimationFrame(walkStep);
    }

    function retreatToClosestEdge(token: number) {
      if (pet.sleeping || token !== pet.actionToken || !wrap) return;
      hideBubble();
      if (isMobile()) {
        wrap.classList.remove("is-walking", "facing-left");
        wrap.classList.add("is-idle");
        setPose("stand");
        return;
      }
      const edge = getClosestEdgeTarget(pet.posX, pet.posY);
      walkTo(edge.x, edge.y, () => {
        if (pet.sleeping || token !== pet.actionToken || !wrap) return;
        wrap.classList.add("is-idle");
        wrap.classList.toggle("facing-left", !edge.goLeft);
        setPose("stand");
      });
    }

    function speakAndRetreat(guide: GuideEntry, nearX: number | null, nearY: number | null) {
      if (pet.sleeping || !wrap) return;
      clearPendingTimers();
      const token = ++pet.actionToken;
      hideBubble();

      const startSpeech = () => {
        if (pet.sleeping || token !== pet.actionToken || !wrap) return;
        wrap.classList.add("is-idle");
        if (!isMobile()) wrap.classList.toggle("facing-left", pet.posX > window.innerWidth * 0.65);
        setPose(guide.pose);
        showBubble(guide);
        pet.speakTimer = setTimeout(() => retreatToClosestEdge(token), SPEAK_MS);
      };

      if (isMobile() || nearX == null || nearY == null) {
        startSpeech();
        return;
      }
      const offsetX = nearX > window.innerWidth * 0.5 ? -136 : 42;
      walkTo(nearX + offsetX, nearY - 46, startSpeech);
    }

    function findVisibleSectionId() {
      const probeY = window.innerHeight * 0.4;
      for (const s of Array.from(document.querySelectorAll("main section[id]"))) {
        const r = s.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) return s.id;
      }
      return pet.sectionId || "top";
    }

    function onDocClick(e: MouseEvent) {
      if (pet.sleeping || modalOpenRef.current) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("#mascot-companion") || target.closest(".floating-top-btn")) return;

      // Opening modal/lightbox or pressing Zoom/Read Case Study retreats mascot cleanly
      if (
        target.closest("[data-slot='dialog-content']") ||
        target.closest(".project-media img") ||
        target.textContent?.includes("Read Case Study") ||
        target.textContent?.includes("Zoom")
      ) {
        clearPendingTimers();
        retreatToClosestEdge(++pet.actionToken);
        return;
      }

      const projCard = target.closest<HTMLElement>("[data-project-id]");
      if (projCard) {
        const pid = projCard.getAttribute("data-project-id") ?? "";
        if (PROJECT_GUIDES[pid]) {
          pet.sectionId = "projects";
          speakAndRetreat(PROJECT_GUIDES[pid], e.clientX, e.clientY);
          return;
        }
      }

      const sec = target.closest<HTMLElement>("main section[id]");
      const secId = sec?.id || findVisibleSectionId();
      pet.sectionId = secId;
      speakAndRetreat(SECTION_GUIDES[secId] || SECTION_GUIDES.top, e.clientX, e.clientY);
    }

    function onResize() {
      const [cx, cy] = clampPos(pet.posX, pet.posY);
      pet.posX = cx;
      pet.posY = cy;
      applyTransform();
      if (pet.bubbleOpen) positionBubble();
    }

    function onSleep(e: MouseEvent) {
      e.stopPropagation();
      clearPendingTimers();
      ++pet.actionToken;
      pet.sleeping = true;
      pet.walking = false;
      hideBubble();
      wrap?.classList.remove("is-walking", "is-idle", "facing-left");
      wrap?.classList.add("is-sleeping");
      setPose("sleep");
      if (!isMobile()) {
        const edge = getClosestEdgeTarget(pet.posX, pet.posY);
        pet.posX = edge.x;
        pet.posY = edge.y;
        applyTransform();
      }
    }

    function onSpriteClick(e: MouseEvent) {
      e.stopPropagation();
      if (pet.sleeping) {
        pet.sleeping = false;
        wrap?.classList.remove("is-sleeping");
        wrap?.classList.add("is-idle");
      }
      const secId = findVisibleSectionId();
      pet.sectionId = secId;
      speakAndRetreat(SECTION_GUIDES[secId] || SECTION_GUIDES.top, null, null);
    }

    document.addEventListener("click", onDocClick);
    window.addEventListener("resize", onResize);
    sleepBtn.addEventListener("click", onSleep);
    spriteBtn.addEventListener("click", onSpriteClick);

    const initEdge = getClosestEdgeTarget(window.innerWidth - 122, window.innerHeight - 196);
    pet.posX = initEdge.x;
    pet.posY = initEdge.y;
    wrap.classList.toggle("facing-left", !initEdge.goLeft);
    applyTransform();
    setPose("wave");

    const initToken = ++pet.actionToken;
    const greetTimer = setTimeout(() => {
      if (!pet.sleeping && initToken === pet.actionToken) {
        showBubble(SECTION_GUIDES.top);
        pet.speakTimer = setTimeout(() => retreatToClosestEdge(initToken), SPEAK_MS);
      }
    }, 550);

    return () => {
      clearTimeout(greetTimer);
      clearPendingTimers();
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("resize", onResize);
      sleepBtn.removeEventListener("click", onSleep);
      spriteBtn.removeEventListener("click", onSpriteClick);
    };
  }, []);

  return (
    <aside ref={wrapRef} id="mascot-companion" className="mascot-companion is-idle" aria-label="Interactive portfolio guide">
      <div ref={bubbleRef} id="mascot-bubble" className="mascot-bubble bubble-align-right" role="status" aria-live="polite" hidden>
        <div className="mascot-bubble-head">
          <span ref={tagRef} id="mascot-bubble-tag" className="mascot-bubble-tag">
            Welcome
          </span>
          <button
            ref={sleepBtnRef}
            id="mascot-sleep-btn"
            className="mascot-sleep-btn"
            type="button"
            aria-label="Rest mascot"
            title="Rest mascot"
          >
            ✕
          </button>
        </div>
        <p ref={textRef} id="mascot-bubble-text" className="mascot-bubble-text">
          Click any project, chart, or section and I&apos;ll walk over to explain the plan &amp; idea!
        </p>
        <span className="mascot-bubble-tail" aria-hidden="true" />
      </div>

      <button
        ref={spriteBtnRef}
        id="mascot-sprite-btn"
        className="mascot-sprite-btn"
        type="button"
        aria-label="Portfolio guide mascot — click for tip or wake up"
        aria-expanded="false"
      >
        <span className="mascot-shadow" aria-hidden="true" />
        <img
          ref={imgRef}
          id="mascot-img"
          className="mascot-img"
          src="assets/pet/wave.webp"
          alt="Lewis's cartoon civet mascot holding a camera"
          width={112}
          height={112}
          decoding="async"
        />
      </button>
    </aside>
  );
}
