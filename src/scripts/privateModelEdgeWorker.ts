import { BufferAttribute, Matrix4 } from 'three';
import { computeViewerEdges } from './privateModelEdgeKernel';
import type { EdgeSnapshot } from './privateModelEdgeSnapshot';

self.onmessage = ({ data }: MessageEvent<EdgeSnapshot[]>) => {
  const meshes = data.map(({ xyz, indices, world, look, multi }) => {
    const position = new BufferAttribute(xyz, 3);
    const index = indices ? new BufferAttribute(indices, 1) : null;
    return {
      matrixWorld: new Matrix4().fromArray(world),
      material: multi ? [] : null,
      edgeLook: look,
      geometry: { getAttribute: () => position, getIndex: () => index },
    };
  });
  const result = computeViewerEdges(meshes, false);
  self.postMessage(result, { transfer: [result.positions.buffer] });
};
