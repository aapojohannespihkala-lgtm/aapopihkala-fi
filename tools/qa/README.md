# Ylisrinne private model QA

Two repeatable checks for every new private-model GLB before it becomes the viewer default
(owner 29.11.2026 23.43 and 30.11.2026 00.50 / 17.47; High CLAUDE-C2-TARKISTUSAJO-20261130).

## 1. Model QA (offline, on the GLB)

    python3 tools/qa/ylisrinne_model_qa.py MODEL.glb SCENE_INDEX out.json

Needs Python 3 and numpy. Reports, in G1 (x east, y north, z up):

- **coplanar**: opaque axis-aligned faces of different meshes in the same plane (<= 0.5 mm) that overlap;
  `visible` = different colours, which flicker on screen.
- **floating**: sockets, switches, luminaires and boxes more than 3 cm from any large surface.
- **colours**: material variants per part class (gutter, downpipe, door leaf, window frame, fascia, boarding).
- **cutPlanes**: faces lying on the D view cut planes (footprint sides, 2.43 / 2.755 / 5.24 m).
- **routesExposed**: concealed routes (cables and pipe runs marked by route extras) of which less than 70 % lies
  inside walls, floors, ceilings or cabinets. These are candidates to look at, not automatic failures.
- **wrongSideCandidates**: brown exterior cladding faces that point inward inside the envelope.
- **units**: exterior part classes counted per apartment band D/C/B/A.

## 2. Viewer transition matrix (production, in the browser)

Open `/private-model/`, let the model load, then run the contents of
`tools/qa/private-model-transition-matrix.js` in the page (console or browser automation).
Poll `window.__ylisTransitionQa` until `done`. It uses the on-request probe
(`ylis-qa-visibility` event -> `canvas.dataset.qaVisibility`) and checks:

- **P** a preset (Talotekniikka off/on) draws the same objects whatever preset came before;
- **C** a preset change or the Talotekniikka switch never moves the camera;
- **A** angle buttons move only the camera, never what is drawn;
- **E** edge modes change only the derived edge overlay.

Record the result (SHA, scene, steps, failures) in High.
