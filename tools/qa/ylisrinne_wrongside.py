"""Conservative suppression of opposite back faces in thin, closed facade solids.

Only matching triangles from the SAME mesh and filtered material group are passed
here. Missing, distant or reversed pairs stay as potential wrong-side geometry.
The result is a detection heuristic, never evidence of as-built installation.
"""
from collections import defaultdict

import numpy as np


def unpaired_inward_faces(triangles, inward_mask, outward_mask, *,
                          max_thickness_m=0.05, projection_tol_m=0.01):
    """Return inward faces without a geometrically matching outward front face.

    A pair must have opposite normals, nearly identical projected vertices and
    areas, and an outward surface that is actually farther toward the exterior.
    This conservatively handles the back of a thin solid without hiding a
    single-sided inward-facing cladding patch.
    """
    t = np.asarray(triangles, dtype=float)
    inward = np.asarray(inward_mask, dtype=bool)
    outward = np.asarray(outward_mask, dtype=bool)
    if (t.ndim != 3 or t.shape[1:] != (3, 3) or
            inward.shape != (len(t),) or outward.shape != (len(t),)):
        raise ValueError("Triangles must be N x 3 x 3, masks length N")

    retained = inward.copy()
    if not inward.any() or not outward.any():
        return retained

    cross = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    lengths = np.linalg.norm(cross, axis=1)
    normals = np.zeros_like(cross)
    good = lengths > 1e-10
    normals[good] = cross[good] / lengths[good, None]
    centers = t.mean(1)
    principal_axis = np.argmax(np.abs(normals[:, :2]), axis=1)
    projected_axes = ((1, 2), (0, 2))

    # Bin outward triangles by their centroid in the wall plane.
    spatial = defaultdict(list)
    for k in np.flatnonzero(outward & good):
        axis = int(principal_axis[k])
        ij = np.floor(centers[k, list(projected_axes[axis])] /
                      projection_tol_m).astype(int)
        spatial[(axis, int(ij[0]), int(ij[1]))].append(int(k))

    for i in np.flatnonzero(inward & good):
        axis = int(principal_axis[i])
        axes = list(projected_axes[axis])
        ij = np.floor(centers[i, axes] / projection_tol_m).astype(int)
        projected_inner = t[i][:, axes]
        for dx in (-1, 0, 1):
            if not retained[i]:
                break
            for dy in (-1, 0, 1):
                if not retained[i]:
                    break
                for k in spatial.get((axis, int(ij[0] + dx),
                                      int(ij[1] + dy)), ()):
                    if normals[i] @ normals[k] > -0.98:
                        continue
                    if not (0.85 * lengths[i] <= lengths[k] <=
                            1.15 * lengths[i]):
                        continue
                    if abs(centers[k, axis] - centers[i, axis]) > max_thickness_m:
                        continue
                    # Matching outward front must sit outside the back face.
                    if (centers[k] - centers[i]) @ normals[k] < 0.001:
                        continue
                    projected_outer = t[k][:, axes]
                    distances = np.linalg.norm(
                        projected_inner[:, None, :] -
                        projected_outer[None, :, :], axis=-1)
                    if (distances.min(0).max() <= projection_tol_m and
                            distances.min(1).max() <= projection_tol_m):
                        retained[i] = False
                        break
    return retained
