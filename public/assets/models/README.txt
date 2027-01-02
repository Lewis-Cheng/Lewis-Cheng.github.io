# 3D Scene Models (Google <model-viewer>)

This portfolio uses `@google/model-viewer` (https://modelviewer.dev/) inside `#scene-3d`.

## Replace the default 3D work
1. Export your 3D model (static or animated) as a binary glTF file named `scene.glb`.
2. Overwrite `public/assets/models/scene.glb`.
3. Rebuild and push (`npm run build && git push`).

## Add multiple 3D works
1. Place additional `.glb` files in `public/assets/models/` (e.g. `karate-motion.glb`, `gaussian-mesh.glb`).
2. Add entries to `MODEL_WORKS` in `src/components/SceneViewer3D.tsx`. A work switcher appears automatically in the viewer header when 2+ entries exist.
3. Animated `.glb` files automatically start playing and reveal a Play/Pause control.
4. You can also drag-and-drop any local `.glb` / `.gltf` file directly onto the live viewer to inspect it instantly without deploying.
