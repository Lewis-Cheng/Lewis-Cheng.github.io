import { useEffect, useRef, useState, type DragEvent } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Button } from "@/components/ui/button";

/**
 * Drop your exported .glb file at `public/assets/models/scene.glb`
 * and set DEFAULT_GLB_URL = "assets/models/scene.glb" to load it automatically.
 */
const DEFAULT_GLB_URL: string | null = null;

interface SceneStats {
  name: string;
  meshes: number;
  vertices: number;
  isPlaceholder: boolean;
}

function buildPlaceholderStage(): THREE.Group {
  const root = new THREE.Group();

  // Matte obsidian faceted polyhedron core
  const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x262420,
    roughness: 0.42,
    metalness: 0.35,
    flatShading: true,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.position.y = 1.25;
  root.add(core);

  // Subtle D-Line amber wireframe shell (3D reconstruction lattice cue)
  const wireGeo = new THREE.IcosahedronGeometry(1.16, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xf0a030,
    wireframe: true,
    transparent: true,
    opacity: 0.38,
  });
  const wire = new THREE.Mesh(wireGeo, wireMat);
  wire.position.y = 1.25;
  root.add(wire);

  // Calibrated orbital ring
  const ringGeo = new THREE.TorusGeometry(1.58, 0.012, 12, 96);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x9b978d,
    transparent: true,
    opacity: 0.45,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = 1.25;
  ring.rotation.x = Math.PI * 0.42;
  ring.rotation.y = Math.PI * 0.14;
  root.add(ring);

  // Floating sparse point cloud around the sculpture
  const count = 240;
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const radius = 1.72 + Math.sin(i * 4.7) * 0.16;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = 1.25 + y * radius * 0.72;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const ptsMat = new THREE.PointsMaterial({
    color: 0xf0a030,
    size: 0.032,
    transparent: true,
    opacity: 0.78,
  });
  root.add(new THREE.Points(ptsGeo, ptsMat));

  return root;
}

function disposeObject(obj: THREE.Object3D) {
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => m.dispose());
    }
  });
}

function fitAndCenterModel(model: THREE.Object3D): { meshes: number; vertices: number } {
  const box = new THREE.Box3().setFromObject(model);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const scale = 2.3 / maxDim;
  model.scale.multiplyScalar(scale);

  // Recompute bounds after scaling and seat cleanly on y = 0 ground grid
  const scaledBox = new THREE.Box3().setFromObject(model);
  const scaledCenter = new THREE.Vector3();
  scaledBox.getCenter(scaledCenter);
  model.position.x -= scaledCenter.x;
  model.position.z -= scaledCenter.z;
  model.position.y -= scaledBox.min.y;

  let meshes = 0;
  let vertices = 0;
  model.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      meshes += 1;
      const geo = (child as THREE.Mesh).geometry;
      if (geo?.attributes?.position) vertices += geo.attributes.position.count;
    }
  });
  return { meshes, vertices };
}

export function SceneViewer3D({ modelUrl = DEFAULT_GLB_URL }: { modelUrl?: string | null }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [stats, setStats] = useState<SceneStats>({
    name: "Placeholder lattice · ready for .glb",
    meshes: 3,
    vertices: 240,
    isPlaceholder: true,
  });

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const activeGroupRef = useRef<THREE.Object3D | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const loaderRef = useRef<GLTFLoader | null>(null);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) setAutoRotate(false);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Neutral studio IBL for crisp PBR .glb shading
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.4);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbe8ff, 0.55);
    fillLight.position.set(-4, 3, -3);
    scene.add(fillLight);

    // Subtle Sodium drafting ground grid
    const grid = new THREE.GridHelper(10, 20, 0x5c5850, 0x2e2c27);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.55;
    });
    scene.add(grid);

    const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 100);
    camera.position.set(3.2, 2.35, 3.8);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 1.15, 0);
    controls.minDistance = 1.1;
    controls.maxDistance = 12;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.85;
    controlsRef.current = controls;

    // Setup GLTF + Draco loader
    const draco = new DRACOLoader();
    draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
    loaderRef.current = loader;

    // Mount placeholder initially (or load configured DEFAULT_GLB_URL)
    const placeholder = buildPlaceholderStage();
    scene.add(placeholder);
    activeGroupRef.current = placeholder;

    if (modelUrl) {
      setStatus(`Loading ${modelUrl}...`);
      loader.load(
        modelUrl,
        (gltf) => {
          if (activeGroupRef.current) {
            scene.remove(activeGroupRef.current);
            disposeObject(activeGroupRef.current);
          }
          const { meshes, vertices } = fitAndCenterModel(gltf.scene);
          scene.add(gltf.scene);
          activeGroupRef.current = gltf.scene;
          controls.target.set(0, 1.0, 0);
          controls.update();
          setStats({
            name: modelUrl.split("/").pop() || "scene.glb",
            meshes,
            vertices,
            isPlaceholder: false,
          });
          setStatus(null);
        },
        undefined,
        () => {
          setStatus("Model file not found yet — showing placeholder stage.");
        }
      );
    }

    function resize() {
      if (!host) return;
      const w = Math.max(280, host.clientWidth);
      const h = Math.max(240, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    let raf = 0;
    function tick() {
      raf = requestAnimationFrame(tick);
      controls.autoRotate = autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);
    }
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      draco.dispose();
      envTex.dispose();
      pmrem.dispose();
      if (activeGroupRef.current) disposeObject(activeGroupRef.current);
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [modelUrl]);

  // Apply wireframe toggle cleanly to currently mounted 3D group
  useEffect(() => {
    const grp = activeGroupRef.current;
    if (!grp) return;
    grp.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        if ("wireframe" in m) (m as THREE.MeshStandardMaterial).wireframe = wireframe;
      });
    });
  }, [wireframe, stats.name]);

  function loadLocalFile(file: File) {
    if (!file.name.toLowerCase().endsWith(".glb") && !file.name.toLowerCase().endsWith(".gltf")) {
      setStatus("Please choose a .glb or .gltf file.");
      return;
    }
    const loader = loaderRef.current;
    const scene = sceneRef.current;
    const controls = controlsRef.current;
    if (!loader || !scene || !controls) return;

    setStatus(`Loading ${file.name}...`);
    const url = URL.createObjectURL(file);
    loader.load(
      url,
      (gltf) => {
        URL.revokeObjectURL(url);
        if (activeGroupRef.current) {
          scene.remove(activeGroupRef.current);
          disposeObject(activeGroupRef.current);
        }
        const { meshes, vertices } = fitAndCenterModel(gltf.scene);
        scene.add(gltf.scene);
        activeGroupRef.current = gltf.scene;
        controls.target.set(0, 1.0, 0);
        cameraRef.current?.position.set(3.2, 2.25, 3.6);
        controls.update();
        setWireframe(false);
        setStats({
          name: file.name,
          meshes,
          vertices,
          isPlaceholder: false,
        });
        setStatus(null);
      },
      undefined,
      () => {
        URL.revokeObjectURL(url);
        setStatus(`Could not parse ${file.name}.`);
      }
    );
  }

  function handleResetView() {
    cameraRef.current?.position.set(3.2, 2.35, 3.8);
    controlsRef.current?.target.set(0, 1.1, 0);
    controlsRef.current?.update();
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadLocalFile(file);
  }

  return (
    <div
      className={`sd-viewer-frame${dragging ? " is-dragging" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <div className="sd-viewer-top">
        <span>3D VIEWPORT · WEBGL</span>
        <span>
          {stats.isPlaceholder
            ? "SLOT READY · public/assets/models/scene.glb"
            : `${stats.name} · ${stats.meshes} meshes · ${stats.vertices.toLocaleString()} verts`}
        </span>
      </div>

      <span className="sd-crosshair sd-crosshair-left" aria-hidden="true">+</span>
      <span className="sd-crosshair sd-crosshair-right" aria-hidden="true">+</span>

      <div ref={hostRef} className="sd-viewer-canvas" aria-label="Interactive 3D scene viewer">
        {webglError && (
          <div className="sd-viewer-fallback">
            WebGL unavailable on this browser — 3D viewer ready for <code>scene.glb</code>.
          </div>
        )}
      </div>

      {status && (
        <div className="sd-viewer-toast" role="status" aria-live="polite">
          {status}
        </div>
      )}

      <div className="sd-viewer-bottom">
        <span className="sd-mono-label">
          {dragging ? "Drop .glb to load" : "Drag orbit · Scroll zoom · Drop .glb"}
        </span>

        <div className="sd-viewer-controls">
          <Button
            variant={autoRotate ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setAutoRotate((v) => !v)}
          >
            {autoRotate ? "Orbit: On" : "Orbit: Off"}
          </Button>
          <Button
            variant={wireframe ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setWireframe((v) => !v)}
          >
            Wireframe
          </Button>
          <Button variant="ghost" size="sm" onClick={handleResetView}>
            Reset
          </Button>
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
            aria-label="Load local GLB 3D model"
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
