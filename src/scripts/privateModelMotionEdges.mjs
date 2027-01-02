// Separate the moving meshes before the worker snapshots the static building.
// One packed line buffer, independent from the asynchronous static overlay.
// Sources are kept in mesh space. Only a changed transform uploads its range.
export function createMotionEdges(THREE, parent, materialFor, crease, name = 'D_MOTION_EDGES') {
  let line = null;
  let ranges = [];
  const point = new THREE.Vector3();
  const cache = new WeakMap();
  const clear = () => {
    if (line) {
      parent.remove(line);
      line.geometry.dispose();
      line.material.dispose();
    }
    line = null;
    ranges = [];
  };
  function sync() {
    if (!line) return 0;
    const attr = line.geometry.getAttribute('position');
    let changed = 0;
    for (const range of ranges) {
      const { mesh, src, start } = range;
      if (range.matrix.equals(mesh.matrixWorld)) continue;
      range.matrix.copy(mesh.matrixWorld);
      for (let i = 0; i < src.length; i += 3)
        point
          .fromArray(src, i)
          .applyMatrix4(range.matrix)
          .toArray(attr.array, start + i);
      attr.addUpdateRange(start, src.length);
      changed++;
    }
    if (changed) attr.needsUpdate = true;
    return changed;
  }
  function bind(meshes, owners, depthTest) {
    clear();
    const moving = new Set();
    for (const object of owners)
      object.traverse((o) => {
        if (o.isMesh) moving.add(o);
      });
    const fixed = [];
    let size = 0;
    for (const mesh of meshes) {
      if (!moving.has(mesh)) {
        fixed.push(mesh);
        continue;
      }
      let src = cache.get(mesh.geometry);
      if (!src) {
        const edges = new THREE.EdgesGeometry(mesh.geometry, crease);
        src = edges.getAttribute('position').array;
        edges.dispose();
        cache.set(mesh.geometry, src);
      }
      if (!src.length) continue;
      ranges.push({ mesh, src, start: size, matrix: new THREE.Matrix4().multiplyScalar(0) });
      size += src.length;
    }
    if (size) {
      const attr = new THREE.BufferAttribute(new Float32Array(size), 3).setUsage(THREE.DynamicDrawUsage);
      line = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', attr), materialFor(depthTest));
      line.name = name;
      line.frustumCulled = false;
      line.renderOrder = 30;
      parent.add(line);
      sync();
    }
    return fixed;
  }
  return {
    bind,
    sync,
    clear,
    get segments() {
      return line ? line.geometry.attributes.position.count / 2 : 0;
    },
  };
}
