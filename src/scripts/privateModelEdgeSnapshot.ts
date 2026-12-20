export type EdgeSnapshot = {
  xyz: Float32Array | Float64Array;
  indices: Uint32Array | null;
  world: number[];
  look: string;
  multi: boolean;
};

// Copy only live attributes. Transferring a GLB buffer would detach the renderer’s data.
export function snapshotEdges(meshes: any[], looks: string[]) {
  const transfer: ArrayBuffer[] = [];
  const data = meshes.map((mesh, i): EdgeSnapshot => {
    const attr = mesh.geometry.getAttribute('position');
    const index = mesh.geometry.getIndex?.();
    if (attr?.itemSize !== 3) throw new Error('Unsupported position layout');
    let xyz: Float32Array | Float64Array;
    if (attr.array instanceof Float32Array && !attr.isInterleavedBufferAttribute && !attr.normalized) {
      xyz = new Float32Array(attr.array);
    } else {
      xyz = new Float64Array(attr.count * 3);
      for (let j = 0; j < attr.count; j++) {
        xyz[3*j] = attr.getX(j);
        xyz[3*j+1] = attr.getY(j);
        xyz[3*j+2] = attr.getZ(j);
      }
    }
    const indices = index ? new Uint32Array(index.count) : null;
    if (indices) {
      for (let j = 0; j < indices.length; j++) indices[j] = index.getX(j);
      transfer.push(indices.buffer);
    }
    transfer.push(xyz.buffer as ArrayBuffer);
    return { xyz, indices, world: Array.from(mesh.matrixWorld.elements), look: looks[i], multi: Array.isArray(mesh.material) };
  });
  return { data, transfer };
}
