import type { DetailedHTMLProps, HTMLAttributes } from "react";

export interface ModelViewerHTMLElement extends HTMLElement {
  src: string | null;
  alt: string | null;
  poster: string | null;
  cameraOrbit: string;
  cameraTarget: string;
  fieldOfView: string;
  exposure: number;
  shadowIntensity: number;
  shadowSoftness: number;
  toneMapping: string;
  autoRotate: boolean;
  cameraControls: boolean;
  availableAnimations?: string[];
  animationName?: string | null;
  paused?: boolean;
  loaded?: boolean;
  play?: (options?: { repetitions?: number; pingpong?: boolean }) => void;
  pause?: () => void;
  jumpCameraToGoal?: () => void;
  resetTurntableRotation?: (theta?: number) => void;
}

export interface ModelViewerProps
  extends DetailedHTMLProps<HTMLAttributes<ModelViewerHTMLElement>, ModelViewerHTMLElement> {
  src?: string;
  alt?: string;
  poster?: string;
  loading?: "auto" | "lazy" | "eager";
  reveal?: "auto" | "manual";
  "camera-controls"?: boolean;
  "auto-rotate"?: boolean;
  "auto-rotate-delay"?: number | string;
  "rotation-per-second"?: string;
  "shadow-intensity"?: number | string;
  "shadow-softness"?: number | string;
  exposure?: number | string;
  "tone-mapping"?: "neutral" | "aces" | "agx" | "cineon" | "reinhard" | "linear" | "none" | "commerce";
  "environment-image"?: string;
  "camera-orbit"?: string;
  "camera-target"?: string;
  "field-of-view"?: string;
  "min-camera-orbit"?: string;
  "max-camera-orbit"?: string;
  "interaction-prompt"?: "auto" | "none";
  "touch-action"?: "pan-y" | "pan-x" | "none";
  ar?: boolean;
  "ar-modes"?: string;
  "ar-scale"?: "auto" | "fixed";
  autoplay?: boolean;
  "animation-name"?: string;
  "disable-pan"?: boolean;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}
