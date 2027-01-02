import "@google/model-viewer";
import { useEffect, useRef, useState, type DragEvent } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import type { ModelViewerHTMLElement } from "@/types/model-viewer";

export interface ModelWorkItem {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  orbit?: string;
}

/**
 * Add your exported .glb / .gltf works to `public/assets/models/`
 * and list them here to show a built-in gallery switcher in <model-viewer>.
 */
export const MODEL_WORKS: ModelWorkItem[] = [
  {
    id: "studio-scene",
    label: "Studio Scene",
    src: "assets/models/scene.glb",
    alt: "Interactive 3D orbital studio sculpture rendered with Google model-viewer",
    caption: "public/assets/models/scene.glb · PBR Neutral",
    orbit: "32deg 74deg auto",
  },
];

const DEFAULT_ORBIT = "32deg 74deg auto";

export function SceneViewer3D() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<ModelViewerHTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [selectedId, setSelectedId] = useState<string>(MODEL_WORKS[0].id);
  const [customModel, setCustomModel] = useState<{ name: string; url: string } | null>(null);
  const [autoRotate, setAutoRotate] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [exposure, setExposure] = useState<number>(1.05);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [animations, setAnimations] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeWork = MODEL_WORKS.find((w) => w.id === selectedId) ?? MODEL_WORKS[0];
  const activeSrc = customModel ? customModel.url : activeWork.src;
  const activeAlt = customModel ? `Preview of ${customModel.name}` : activeWork.alt;
  const activeLabel = customModel ? customModel.name : activeWork.caption;

  // Revoke blob URLs cleanly on unmount
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, []);

  // Attach native <model-viewer> load/error lifecycle events
  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return;

    setLoading(true);
    setLoadError(null);

    function onLoad() {
      setLoading(false);
      setLoadError(null);
      const clips = el?.availableAnimations ?? [];
      setAnimations(clips);
      if (clips.length > 0) {
        el?.play?.();
        setIsPlaying(true);
      } else {
        setIsPlaying(false);
      }
    }

    function onError() {
      setLoading(false);
      setLoadError("Could not load this 3D file — drop a valid .glb or .gltf asset.");
    }

    el.addEventListener("load", onLoad);
    el.addEventListener("error", onError);
    if (el.loaded) onLoad();

    return () => {
      el.removeEventListener("load", onLoad);
      el.removeEventListener("error", onError);
    };
  }, [activeSrc]);

  function loadLocalFile(file: File) {
    const lower = file.name.toLowerCase();
    if (!lower.endsWith(".glb") && !lower.endsWith(".gltf")) {
      setLoadError("Please choose a .glb or .gltf 3D model file.");
      return;
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setLoadError(null);
    setCustomModel({ name: file.name, url });
  }

  function selectPreset(id: string) {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setCustomModel(null);
    setSelectedId(id);
  }

  function handleResetCamera() {
    const el = viewerRef.current;
    if (!el) return;
    el.cameraOrbit = activeWork.orbit ?? DEFAULT_ORBIT;
    el.cameraTarget = "auto auto auto";
    el.fieldOfView = "auto";
    el.resetTurntableRotation?.(0);
    el.jumpCameraToGoal?.();
  }

  function handleTogglePlay() {
    const el = viewerRef.current;
    if (!el || animations.length === 0) return;
    if (isPlaying) {
      el.pause?.();
      setIsPlaying(false);
    } else {
      el.play?.();
      setIsPlaying(true);
    }
  }

  function handleToggleExposure() {
    setExposure((prev) => (prev < 1.2 ? 1.35 : 1.05));
  }

  function handleFullscreen() {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => undefined);
    } else {
      frame.requestFullscreen?.().catch(() => undefined);
    }
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadLocalFile(file);
  }

  return (
    <div
      ref={frameRef}
      className={`sd-viewer-frame${dragging ? " is-dragging" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <div className="sd-viewer-top">
        <span>MODEL-VIEWER · GLTF / GLB</span>
        <div className="sd-viewer-top-right">
          {MODEL_WORKS.length > 1 && (
            <SegmentedControl<string>
              aria-label="Select 3D work"
              size="sm"
              value={customModel ? "" : selectedId}
              onValueChange={(v) => {
                if (v) selectPreset(v);
              }}
            >
              {MODEL_WORKS.map((w) => (
                <SegmentedControlItem key={w.id} value={w.id}>
                  {w.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          )}
          <span className="sd-viewer-status-label">
            {loading ? "Loading 3D asset..." : activeLabel}
          </span>
        </div>
      </div>

      <div className="sd-viewer-canvas">
        <model-viewer
          ref={viewerRef}
          className="sd-model-viewer"
          src={activeSrc}
          alt={activeAlt}
          camera-controls
          touch-action="pan-y"
          auto-rotate={autoRotate || undefined}
          auto-rotate-delay="1200"
          rotation-per-second="18deg"
          camera-orbit={activeWork.orbit ?? DEFAULT_ORBIT}
          shadow-intensity="1.05"
          shadow-softness="0.85"
          tone-mapping="neutral"
          environment-image="neutral"
          exposure={exposure}
          interaction-prompt="none"
          ar
          ar-modes="webxr scene-viewer quick-look"
          loading="eager"
        >
          <button type="button" slot="ar-button" className="sd-ar-btn">
            View in AR ↗
          </button>
        </model-viewer>
      </div>

      {loadError && (
        <div className="sd-viewer-toast" role="status" aria-live="polite">
          {loadError}
        </div>
      )}

      <div className="sd-viewer-bottom">
        <span className="sd-mono-label">
          {dragging ? "Drop .glb / .gltf to preview" : "Drag orbit · Scroll zoom · Drop any .glb"}
        </span>

        <div className="sd-viewer-controls">
          <Button
            variant={autoRotate ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setAutoRotate((v) => !v)}
          >
            {autoRotate ? "Orbit: On" : "Orbit: Off"}
          </Button>
          {animations.length > 0 && (
            <Button
              variant={isPlaying ? "secondary" : "ghost"}
              size="sm"
              onClick={handleTogglePlay}
            >
              {isPlaying ? "Pause Anim" : "Play Anim"}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={handleToggleExposure}>
            {exposure > 1.2 ? "Light: Bright" : "Light: Studio"}
          </Button>
          <Button variant="ghost" size="sm" onClick={handleResetCamera}>
            Reset
          </Button>
          <Button variant="ghost" size="sm" onClick={handleFullscreen}>
            Expand
          </Button>
          {customModel && (
            <Button variant="ghost" size="sm" onClick={() => selectPreset(MODEL_WORKS[0].id)}>
              Default
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Load .glb
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".glb,.gltf"
            className="sr-only"
            aria-label="Load local GLB or GLTF 3D model"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) loadLocalFile(file);
              e.target.value = "";
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default SceneViewer3D;
