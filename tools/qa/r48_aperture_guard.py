"""Fail-closed R48 A/B/C 1F facade mass-opening regression gate.

Read-only: does not edit GLB. Checks are about scene-local WORK_TEST mass
surfaces and do not establish physical 2026 geometry or WebGL acceptance.

Known R47 baseline:
 python tools/qa/r48_aperture_guard.py R47.glb --scene-name __scene949 \
   --expect-sha 0d43c39c4623f6fc6f5abee7ba5dd496c28d7f478d02bd064ca6c523e6cf37e5 \
   --expect-status fail --output r47_apertures.json

For the initial R48 G2b scene953/954, front opening rays PASS but six old
KP011 north door/window side returns make the lateral guard FAIL. Run with
--expect-status fail until an R49 scene-local fix passes BOTH checks.
"""

import argparse
import hashlib
import json
from pathlib import Path

import numpy as np

from ylisrinne_glb import mesh_world_tris, read_glb, scene_paths

# R47 exact copy nodes, grouped by unit. Not as-built geometry.
TARGETS = {
    "C": {"N_window": 14625, "N_entry": 14588, "S_wide": 14679,
          "S_terrace": 14657, "S_small_1": 14641, "S_small_2": 14642},
    "B": {"N_window": 14801, "N_entry": 14764, "S_wide": 14855,
          "S_terrace": 14833, "S_small_1": 14817, "S_small_2": 14818},
    "A": {"N_window": 14977, "N_entry": 14940, "S_wide": 15031,
          "S_terrace": 15009, "S_small_1": 14993, "S_small_2": 14994},
}
NEAR_DEPTH_M = 0.20
SURFACE_PLANAR_TOL_M = 0.005


def in_tri_2d(x: float, z: float, tri: np.ndarray, eps=1e-8) -> bool:
    """Point-in-projected-triangle in G1 X/Z, tolerant of winding."""
    a, b, c = tri[:, (0, 2)]
    v0, v1, v2 = c - a, b - a, np.array((x, z)) - a
    den = v0[0] * v1[1] - v0[1] * v1[0]
    if abs(den) < 1e-12:
        return False
    u = (v2[0] * v1[1] - v2[1] * v1[0]) / den
    v = (v0[0] * v2[1] - v0[1] * v2[0]) / den
    return u >= -eps and v >= -eps and u + v <= 1 + eps


def covered_2d(x: float, z: float, flat_surfaces: list) -> list:
    """Return G1 Y coordinates of opaque planar mass faces covering X/Z."""
    ys = []
    for tri in flat_surfaces:
        if x < tri[:, 0].min() - 1e-7 or x > tri[:, 0].max() + 1e-7:
            continue
        if z < tri[:, 2].min() - 1e-7 or z > tri[:, 2].max() + 1e-7:
            continue
        if in_tri_2d(x, z, tri):
            ys.append(float(tri[:, 1].mean()))
    return ys


def sample_coverage(target_box: np.ndarray, surfaces: list, facade: str,
                    grid: int = 5, max_depth: float = NEAR_DEPTH_M) -> dict:
    """Classify mass triangles near a target aperture, not remote walls."""
    lo, hi = target_box
    if hi[0] - lo[0] < 0.1 or hi[2] - lo[2] < 0.1:
        raise ValueError("Aperture mesh has implausibly small G1 X/Z bbox")
    face_y = (lo[1] + hi[1]) / 2
    outward = 1 if facade == "N" else -1
    front = behind = coplanar = 0
    for a in range(grid):
        x = float(lo[0] + (a + 0.5) * (hi[0] - lo[0]) / grid)
        for b in range(grid):
            z = float(lo[2] + (b + 0.5) * (hi[2] - lo[2]) / grid)
            delta = [(y - face_y) * outward for y in covered_2d(x, z, surfaces)]
            delta = [v for v in delta if abs(v) <= max_depth]
            if any(v > 0.005 for v in delta):
                front += 1
            elif any(abs(v) <= 0.005 for v in delta):
                coplanar += 1
            elif any(v < -0.005 for v in delta):
                behind += 1
    total = grid * grid
    return {"samples": total, "opaque_front": front, "opaque_coplanar": coplanar,
            "opaque_near_backing": behind, "blocked_or_backed": front + coplanar + behind}



def sample_lateral_intrusion(target_box: np.ndarray, side_surfaces: list,
                             facade: str, grid: int = 5, depth_samples: int = 3,
                             max_depth: float = 0.20, edge_margin: float = 0.02) -> dict:
    """Find opaque X-normal mass returns INSIDE north opening, beyond front-ray QA.

    Samples the Y/Z footprint of the target at three shallow depths behind
    its visible face. Only side planes strictly inside the opening's X span
    qualify; legitimate opening-edge returns remain outside this check.
    This is WORK_TEST geometry QA, not an as-built clearance measurement.
    """
    if facade != "N":
        return {"lateral_samples": 0, "lateral_blocked": 0, "lateral_planes": 0}
    lo, hi = target_box
    if hi[0] - lo[0] < 0.1 or hi[2] - lo[2] < 0.1:
        raise ValueError("Aperture mesh has implausibly small G1 X/Z bbox")
    face_y = float((lo[1] + hi[1]) / 2)
    eligible = [
        tri for tri in side_surfaces
        if (lo[0] + edge_margin < float(tri[:, 0].mean()) < hi[0] - edge_margin
            and tri[:, 1].max() >= face_y - max_depth
            and tri[:, 1].min() <= face_y + 0.005
            and tri[:, 2].max() > lo[2] and tri[:, 2].min() < hi[2])
    ]
    hit_planes = set()
    blocked = 0
    for iy in range(depth_samples):
        y = float(face_y - (iy + 0.5) * max_depth / depth_samples)
        for iz in range(grid):
            z = float(lo[2] + (iz + 0.5) * (hi[2] - lo[2]) / grid)
            hits = [tri for tri in eligible
                    if in_tri_2d(y, z, tri[:, [1, 0, 2]])]
            if hits:
                blocked += 1
                hit_planes.update(round(float(tri[:, 0].mean()), 3)
                                  for tri in hits)
    return {"lateral_samples": grid * depth_samples,
            "lateral_blocked": blocked,
            "lateral_planes": len(hit_planes)}


def to_g1(world: np.ndarray) -> np.ndarray:
    """World GLB Y-up -> canonical G1 (+X east, +Y north, +Z up)."""
    return np.stack((world[..., 0], -world[..., 2], world[..., 1]), axis=-1)


def material_is_opaque(j, mat: int | None) -> bool:
    if mat is None:
        return True
    m = j["materials"][mat]
    return m.get("alphaMode", "OPAQUE") != "BLEND" and m.get(
        "pbrMetallicRoughness", {}).get("baseColorFactor", [1, 1, 1, 1])[3] >= 0.99


def inspect(j, b: bytes, scene_index: int) -> dict:
    path_matrices = list(scene_paths(j, scene_index))
    node_matrices = {}
    masses = {"N": [], "S": []}
    north_side_masses = []
    target_ids = {n for units in TARGETS.values() for n in units.values()}
    for path, matrix in path_matrices:
        node_id = path[-1]
        node = j["nodes"][node_id]
        if node_id in target_ids:
            if node_id in node_matrices:
                raise ValueError(f"Node {node_id} instanced more than once")
            node_matrices[node_id] = matrix
        name = node.get("name", "").upper()
        if "mesh" not in node or not ("RAKENNUSMASSA" in name or "MASS_SHELL" in name):
            continue
        for coords, idx, material in mesh_world_tris(j, b, node["mesh"], matrix):
            if not material_is_opaque(j, material):
                continue
            for tri in to_g1(coords[idx]):
                if (np.ptp(tri[:, 0]) <= SURFACE_PLANAR_TOL_M and
                        np.ptp(tri[:, 1]) > 0.02 and tri[:, 1].max() > 7):
                    north_side_masses.append(tri)
                if np.ptp(tri[:, 1]) > SURFACE_PLANAR_TOL_M:
                    continue
                if tri[:, 1].mean() > 7:
                    masses["N"].append(tri)
                elif abs(tri[:, 1].mean()) < 0.25:
                    masses["S"].append(tri)
    if not masses["N"] or not masses["S"]:
        raise ValueError("Expected opaque mass faces not found on both facades; review new scene/model")
    findings = []
    for unit, names in TARGETS.items():
        for kind, node_id in names.items():
            if node_id not in node_matrices:
                raise ValueError(f"Expected R47 target node {node_id} absent in scene; explicit remapping required")
            node = j["nodes"][node_id]
            if "mesh" not in node:
                raise ValueError(f"Target node {node_id} has no mesh")
            verts = [to_g1(w) for w, _, _ in mesh_world_tris(j, b, node["mesh"], node_matrices[node_id])]
            if not verts:
                raise ValueError(f"Target node {node_id} has no TRIANGLES")
            v = np.concatenate(verts, axis=0)
            bbox = np.stack((v.min(axis=0), v.max(axis=0)))
            facade = kind[0]
            stats = sample_coverage(bbox, masses[facade], facade)
            lateral = sample_lateral_intrusion(bbox, north_side_masses, facade)
            findings.append({"unit": unit, "aperture": kind, "node": node_id,
                             "bbox_g1": np.round(bbox, 4).tolist(), **stats, **lateral})
    counts = {k: sum(f[k] for f in findings)
              for k in ("samples", "opaque_front", "opaque_coplanar",
                        "opaque_near_backing", "blocked_or_backed",
                        "lateral_samples", "lateral_blocked", "lateral_planes")}
    return {"status": "FAIL" if (counts["blocked_or_backed"] or
                                  counts["lateral_blocked"]) else "PASS",
            "model_stage": "WORK_TEST/HOST_HOLD", "scene_index": scene_index,
            "scene_name": j["scenes"][scene_index].get("name", ""),
            "mass_faces": {k: len(v) for k, v in masses.items()},
            "totals": counts, "findings": findings}


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("glb", type=Path)
    p.add_argument("--scene-name", required=True, help="Exact trailing scene name token, e.g. __scene949")
    p.add_argument("--expect-sha", help="Exact SHA256 of input GLB, if known")
    p.add_argument("--expect-status", default="pass", choices=("pass", "fail"))
    p.add_argument("--output", type=Path)
    args = p.parse_args(argv)
    h = hashlib.sha256(args.glb.read_bytes()).hexdigest()
    if args.expect_sha and h != args.expect_sha.lower():
        p.error(f"GLB SHA mismatch: expected {args.expect_sha}, got {h}")
    j, b, _ = read_glb(str(args.glb))
    # Scene names are authoritative; suffix N is not assumed to be glTF index.
    candidates = [i for i, sc in enumerate(j["scenes"])
                  if sc.get("name", "").endswith(args.scene_name)]
    if len(candidates) != 1:
        p.error(f"Expected one scene named *{args.scene_name}; found {candidates}")
    result = inspect(j, b, candidates[0])
    result["glb_sha256"] = h
    result["input_file"] = str(args.glb)
    result["not_certified"] = ["2026 physical host", "sourceLinks rebind",
                               "production WebGL", "HUMAN_REVIEW", "CURRENT/as-built"]
    if args.output:
        args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in result.items() if k != "findings"}, ensure_ascii=False))
    return 0 if result["status"].lower() == args.expect_status else 1


if __name__ == "__main__":
    raise SystemExit(main())
