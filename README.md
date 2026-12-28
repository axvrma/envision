# Envision 2.0 · AR Experience

Choose a form. Find a surface. Make room for imagination.

Envision is an account-free, mobile-first AR playground with ten procedural objects, direct object editing, optional speech/text input, and local scene saving. The independent Webpack AR runtime and React browser Studio share the object catalog, model factories, validated scene domain, visual tokens, and IndexedDB storage.

Source: [github.com/axvrma/envision](https://github.com/axvrma/envision).

## Run and verify

Use **Node 22.15 or newer**; `.nvmrc` selects Node 22. Validation for this release uses Node 22.17.0.

```sh
nvm use
npm ci
npm run dev
```

The Vite development server serves the website and the built AR assets. Changes inside `src/` require `npm run build:ar`; `npm run dev:ar` provides the separate HTTPS Webpack server. Real camera AR requires a secure origin on the phone; localhost on your laptop is not the phone's localhost.

```sh
npm run typecheck
npm run build
npm test
npx playwright install chromium
npm run test:e2e
npm run preview
```

Build before unit/static-output and browser tests: tests also verify the actual `dist/` assets. No camera, microphone, external account, backend, or AR license key is needed for the automated suite. Mock tracking is explicitly identified in tests; it is not physical-device validation.

| Route | Experience |
| --- | --- |
| `/` | AR-first landing page; prominent Launch AR Experience action, optional collapsed 3D demo |
| `/experience` | Browser Studio: manual library, orbit/zoom, selection, inspector, voice/text, save/open, undo/redo |
| `/ar/` | Camera preflight, manual library, tracked preview/confirmation, selection/editing, scene actions, capture alternative |
| `/technology` | Architecture, capability distinctions, third-party runtime attribution |

## Play

1. Open `/ar/`. Browse **Add Object** without requesting camera or microphone access.
2. Tap **Start AR Experience** to request camera AR. WebXR is preferred when the browser reports support; otherwise Start tries the existing 8th Wall distributed engine.
3. Choose an object and color. Scan a well-lit horizontal floor or table. A translucent model previews the placement.
4. **Place object** becomes available only with a fresh, valid tracked target. Cancel whenever you want. Missing or lost tracking immediately prevents confirmation.
5. Tap a placed object to select it. Edit color, scale and rotation, duplicate, remove, or reset selection. Pinch and two-finger twist adjust scale/yaw. **Move** explicitly places the object at a new tracked target; screen dragging is intentionally not used for positioning.
6. Scene actions include confirmed clearing, undo/redo, reset placement, saved scenes and an accessible object selector.

Cube, Sphere, Cylinder, Cone, Elephant, Bird, Bird Flock, Tree, Rocket, and Crystal all use the original procedural factories. Library thumbnails are rendered from those factories. AR serves pre-rendered gold form thumbnails, keeping extra WebGL contexts and shader compilation out of the live camera session; the selected color appears in the placement preview. To regenerate these assets, run the Vite development server and `node scripts/generate-model-thumbnails.mjs`. Models keep their internal animations; animation does not mutate saved transforms. Reduced-motion preferences disable animation.

Voice and text select the same predefined catalog: `gold rocket`, `blue bird`, `red cube`, `gray elephant`, `teal crystal`, or `clear`. All AR creation inputs open a preview requiring explicit confirmation. Clear requests confirmation. Speech starts only after tapping **Start listening**; unsupported or denied speech never blocks manual use. Browser speech services may process audio online.

## Save a composition

Use **Save / open scenes** in either experience. Name, save, open, rename, duplicate, delete, export or import a scene. Data persists in IndexedDB on this browser and origin, subject to browser storage eviction, private-mode restrictions and available quota. JSON exports are the portable backup. Nothing is uploaded automatically.

Saved data contains a versioned virtual composition in metres relative to its first object's position. It does **not** contain a physical anchor, camera image, tracking history, or device identity. In AR, opening a scene creates a preview; objects are restored only after a new valid origin is confirmed. Restarting a session similarly requires replacing the previous composition at a fresh origin. History is reset across tracking sessions to avoid restoring stale world coordinates.

Limits: 12 live objects, 40 scene mutations in undo history, 50 saved scenes, 100 KB imports, 80-character names, scale 0.2–3, yaw −180°–180°, coordinates within ±20 metres. Imports validate types, color names, IDs, uniqueness, finite transforms, object count, units, and version. Version 1 of the documented metre-based schema migrates to version 2; old tab-only Studio state was never persisted.

## Camera framing and photos

8th Wall starts in **Full frame** mode: the camera canvas preserves the video aspect ratio, with dark margins where the screen is taller/wider than the camera image. This avoids the old fill-screen crop being perceived as zoom. Scene actions → Camera framing also offers **Fill screen**, which deliberately crops the edges. The app no longer changes the engine renderer's pixel ratio after initialization. Its viewport module sizes the canvas before the engine consumes its dimensions; supported camera tracks are reset to natural 1× zoom when exposed by the browser. Lens selection/optics remain device-dependent. WebXR retains its device-provided projection.

On 8th Wall runtimes exposing `XR8.CanvasScreenshot`, tapping **Capture** takes a photo containing the camera view and placed virtual objects. Application controls, reticles, selection boxes and placement ghosts are excluded. Preview, download JPEG/PNG as returned by the engine, retake, or use native file sharing when supported. Photos are not automatically saved or uploaded. Failed/blocked/timed-out capture is reported visibly.

WebXR camera pixels are not exposed through the current integration. If an engine lacks camera-photo support, **Take AR photo** is disabled with an explanation. **Export objects only** remains an explicit secondary option: a labeled virtual-only PNG against a dark background. A failed camera photo never silently becomes an objects-only image. Physical 8th Wall camera framing/capture still requires device verification; automated camera images are explicitly simulated.

## Compatibility and privacy

- WebXR requires immersive AR, hit-test and DOM-overlay support. Placement accepts horizontal surfaces. Session-local coordinates are used; there are no persistent XR anchors.
- 8th Wall retains its SLAM/Three.js pipeline with explicit absolute-scale configuration. It prefers reported detected/estimated horizontal surface hits from the SDK. When unavailable, its fallback intersects a camera ray with an estimated horizontal ground plane; that fallback is labeled separately and is **not** surface recognition. It requires `NORMAL` tracking and several consecutive valid intersections; there is no arbitrary coordinate fallback.
- The pinned `@8thwall/*@1.0.0` scripts and engine chunks load from jsDelivr after Start. HTTP delivery was checked, but camera tracking on physical devices has not been verified. The binary is closed and separately licensed; its MIT framework does not provide SLAM. See the [dated engine audit](docs/AR-CAPABILITY-AUDIT.md).
- Envision adds no analytics, accounts, advertising, backend, or camera-frame uploads. Third-party code and speech services have their own processing behavior; do not describe this as fully offline/local AR.
- Session failures open an accessible notification above any active sheet, with the cause, explicit Retry AR and Studio options. An eight-second camera-frame stall ends the session visibly; scanning frames without a hit do not count as a stall.
- Backgrounding ends the AR session and aborts speech. Explicit exit, engine errors and WebGL context loss stop the active runtime and clean up listeners, models, hit sources and renderer resources. A subsequent camera session requires a new origin.
- Standard controls, modal focus/Escape handling, an accessible object list and transformation controls support keyboard use. This does not remove the visual/physical limitations of aiming and moving a camera for immersive AR. The browser Studio remains the fallback.

## Architecture and release evidence

- [Architecture and file map](docs/ARCHITECTURE.md)
- [Runtime availability, licensing and capability audit](docs/AR-CAPABILITY-AUDIT.md)
- [Automated results and measured limits](docs/VALIDATION.md)
- [Physical-device test checklist](docs/DEVICE-TEST-CHECKLIST.md)
- [Implementation handoff and Netlify instructions](docs/RELEASE-2.0.md)

Netlify remains a single static `dist/` deployment using the existing `netlify.toml`. Set `SITE_URL` to the final origin if it differs from Netlify's `URL`. The build preserves all four routes, hashed assets, AR-scoped service worker, headers and the legacy root-worker retirement script. This implementation does not push, deploy, or modify remote infrastructure.

## License

Licensed under the [Apache License 2.0](LICENSE). Copyright 2022-2026 [Abhishek Verma](https://axvrma.com).

You are welcome to use, change and share this code. If you redistribute it or something built from it, keep the license and the attribution in [NOTICE](NOTICE), and state what you changed. Suggested credit:

> Based on [Envision](https://github.com/axvrma/envision) by [Abhishek Verma](https://axvrma.com)

Inter and IBM Plex Mono notices are in `website/public/licenses/`. The 8th Wall engine is not covered: its license is separate and linked in AR credits and Technology.
