// Render-only multi-draw. Never reparent the verified tree, replace a source
// material or expose a proxy to the viewer's raycaster / edge inventory.
import { BatchedMesh, Matrix4 } from 'three';

export function staticBatchRequested(search) {
  const values = new URLSearchParams(search).getAll('batchStatic');
  return values.length === 1 && values[0] === '1';
}

const architecture = new Set([
  'architecture-walls', 'architecture-walls-exterior', 'architecture-walls-party',
  'architecture-walls-interior', 'architecture-floors', 'architecture-ceilings', 'roof',
]);

function opaque(m) {
  return (m?.isMeshStandardMaterial || m?.isMeshBasicMaterial) && m.visible &&
    !m.transparent && m.opacity === 1 && !m.transmission && !m.alphaTest &&
    !m.alphaHash && !m.wireframe && !m.map?.isVideoTexture && !m.clippingPlanes?.length;
}

function compatible(mesh) {
  const g = mesh.geometry;
  return mesh.isMesh && !mesh.isSkinnedMesh && !mesh.isInstancedMesh && !mesh.isBatchedMesh &&
    !mesh.morphTargetInfluences && !mesh.castShadow && !mesh.receiveShadow &&
    !mesh.renderOrder && mesh.layers.mask === 1 && opaque(mesh.material) &&
    g?.attributes.position && !g.groups.length && !g.drawRange.start &&
    g.drawRange.count === Infinity && !g.isInstancedBufferGeometry &&
    Object.values(g.attributes).every(a => a.isBufferAttribute && !a.isInterleavedBufferAttribute);
}

function collect(root, bindings, excluded, evidence) {
  const groups = new Map(), seen = new Set();
  for (const { id, root: mesh } of bindings) {
    if (!architecture.has(id) || seen.has(mesh) || !compatible(mesh)) continue;
    seen.add(mesh);
    const path = [];
    let p = mesh;
    for (; p && p !== root; p = p.parent) {
      if (excluded.has(p) || p.renderOrder || p.userData?.sourceLinks?.length ||
          p.userData?.sourceCard || p.userData?.m5System) break;
      path.push(p);
    }
    if (p !== root || excluded.has(root) || evidence(mesh)?.state !== 'unbound') continue;
    const g = mesh.geometry;
    const key = JSON.stringify([id, mesh.material.uuid, g.index?.array.constructor.name,
      Object.keys(g.attributes).sort().map(k => {
        const a = g.attributes[k];
        return [k, a.itemSize, a.normalized, a.array.constructor.name, a.gpuType];
      })]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ mesh, path, geometry: g, last: new Matrix4().makeScale(0, 0, 0) });
  }
  return [...groups.values()].filter(parts => parts.length > 1);
}

export function createStaticBatch({ root, bindings, excluded, evidence }) {
  const batches = [], masked = [];
  const dispose = () => {
    for (const { batch } of batches) batch.dispose();
    batches.length = 0;
  };
  try {
    for (const parts of collect(root, bindings, excluded, evidence)) {
      const vertices = parts.reduce((n, p) => n + p.geometry.attributes.position.count, 0);
      const indices = parts.reduce((n, p) => n + (p.geometry.index?.count ?? 0), 0);
      const batch = new BatchedMesh(parts.length, vertices, indices, parts[0].mesh.material);
      batches.push({ batch, parts });
      batch.raycast = () => {};
      batch.frustumCulled = false; // per-object culling stays enabled
      batch.sortObjects = false;
      for (const part of parts) part.slot = batch.addInstance(batch.addGeometry(part.geometry));
    }
  } catch (error) {
    dispose();
    throw error;
  }
  const inverse = new Matrix4(), local = new Matrix4();
  return {
    root, dispose,
    groups: batches.length,
    parts: batches.reduce((n, b) => n + b.parts.length, 0),
    render(scene, camera, selected, draw) {
      if (!batches.length || !camera.layers.isEnabled(0) || scene.overrideMaterial) return draw();
      let parent = root;
      while (parent && parent !== scene && parent.visible && !parent.renderOrder) parent = parent.parent;
      if (parent !== scene) return draw();
      scene.updateWorldMatrix(true, false);
      inverse.copy(scene.matrixWorld).invert();
      try {
        for (const { batch, parts } of batches) {
          if (!opaque(batch.material)) continue;
          let active = false;
          for (const { mesh, path, geometry, last, slot } of parts) {
            // A changed material (e.g. ghost or selection), moved parent or
            // hidden part falls back to its original rendering this frame.
            let use = mesh.material === batch.material && mesh.geometry === geometry &&
              mesh.layers.mask === 1 && !mesh.renderOrder && !mesh.castShadow && !mesh.receiveShadow &&
              path.every((o, i) => o.visible && o !== selected && !o.renderOrder &&
                o.parent === (path[i + 1] ?? root));
            if (use) {
              mesh.updateWorldMatrix(true, false);
              local.multiplyMatrices(inverse, mesh.matrixWorld);
              use = local.determinant() > 0;
              if (use) {
                if (!last.equals(local)) {
                  batch.setMatrixAt(slot, local);
                  last.copy(local);
                }
                masked.push(mesh);
                mesh.layers.mask = 0; // suppress only this mesh, never its children
                active = true;
              }
            }
            batch.setVisibleAt(slot, use);
          }
          if (active) scene.add(batch);
        }
        return draw();
      } finally {
        for (const mesh of masked) mesh.layers.mask = 1;
        masked.length = 0;
        for (const { batch } of batches) batch.removeFromParent();
      }
    },
  };
}
