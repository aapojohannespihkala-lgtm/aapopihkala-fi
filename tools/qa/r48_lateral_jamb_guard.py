"""Complement R48 frontal opening QA with sidewall-in-aperture checks.

Read-only WORK_TEST geometry gate. Detect opaque X-constant mass-wall triangles
inside a window/door 3D bounding volume near the named north/south facade.
Unlike front-facing coverage, this catches inherited KP011 door-return panels
that remain inside R48's newly opened A/B/C 1F windows or doors.

Usage:
 python tools/qa/r48_lateral_jamb_guard.py R48.glb --scene-name __scene953 \
   --expect-sha 2b86d3114359ae4d91fb2437ed2cccbd58f782f4a10fc3988fa6d2f6e35690ba \
   --expect-status fail --output lateral_r48.json

Pass means *this restricted X-constant mass-wall side test* passed. It is not
a production, R2 sourceLinks, host, or CURRENT/as-built certification.
"""

import argparse
import hashlib
import json
from pathlib import Path

import numpy as np

from r48_aperture_guard import (
    NEAR_DEPTH_M, SURFACE_PLANAR_TOL_M, TARGETS,
    material_is_opaque, to_g1,
)
from ylisrinne_glb import mesh_world_tris, read_glb, scene_paths

MIN_AREA_M2 = 1e-5
INTERIOR_EPS_M = 0.002


def clip_rect_area(yz: np.ndarray, min_y: float, max_y: float,
                   min_z: float, max_z: float) -> float:
    """Area in G1 Y/Z of a triangle clipped to a rectangular aperture depth."""
    poly = [np.array(x, dtype=float) for x in yz]
    for axis, bound, is_min in ((0, min_y, True), (0, max_y, False),
                                (1, min_z, True), (1, max_z, False)):
        if not poly:
            return 0.0
        out = []
        previous = poly[-1]
        previous_inside = (previous[axis] >= bound if is_min else previous[axis] <= bound)
        for point in poly:
            inside = (point[axis] >= bound if is_min else point[axis] <= bound)
            if inside != previous_inside:
                delta = point[axis] - previous[axis]
                if abs(delta) > 1e-12:
                    t = (bound - previous[axis]) / delta
                    out.append(previous + t * (point - previous))
            if inside:
                out.append(point)
            previous, previous_inside = point, inside
        poly = out
    if len(poly) < 3:
        return 0.0
    xy = np.asarray(poly)
    return abs(float(np.dot(xy[:, 0], np.roll(xy[:, 1], -1)) -
                     np.dot(xy[:, 1], np.roll(xy[:, 0], -1)))) * 0.5


def side_intrusions(target_box: np.ndarray, side_triangles: list,
                    max_depth: float = NEAR_DEPTH_M) -> list:
    """Return X-normal mass triangles truly inside an aperture, not at its jamb.

    Side triangles consist of (node_id, mesh_id, triangle G1). Only an opaque
    mass face with positive area inside the target's X/Z and near-facade Y
    prism is counted. Boundary-only touching and a remote interior wall pass.
    """
    lo, hi = np.asarray(target_box, dtype=float)
    if hi[0] - lo[0] < 0.1 or hi[2] - lo[2] < 0.1:
        raise ValueError("Aperture mesh has implausibly small G1 X/Z bbox")
    mid_y = float((lo[1] + hi[1]) / 2)
    found = []
    for node_id, mesh_id, triangle in side_triangles:
        x = float(np.mean(triangle[:, 0]))
        if not (lo[0] + INTERIOR_EPS_M < x < hi[0] - INTERIOR_EPS_M):
            continue
        area = clip_rect_area(triangle[:, (1, 2)], mid_y - max_depth,
                              mid_y + max_depth, lo[2], hi[2])
        if area > MIN_AREA_M2:
            found.append({"node": int(node_id), "mesh": int(mesh_id),
                          "x_g1": round(x, 6), "overlap_yz_m2": round(area, 7)})
    return found


def inspect_lateral(j: dict, b: bytes, scene_index: int) -> dict:
    """Fail closed on unknown targets, instancing, missing mass, or bad geometry."""
    targets = {v for names in TARGETS.values() for v in names.values()}
    target_matrices = {}
    side = {"N": [], "S": []}
    mass_triangle_count = 0
    for path, matrix in scene_paths(j, scene_index):
        node_id = path[-1]
        node = j["nodes"][node_id]
        if node_id in targets:
            if node_id in target_matrices:
                raise ValueError(f"Target node {node_id} instanced more than once")
            target_matrices[node_id] = matrix
        name = node.get("name", "").upper()
        if "mesh" not in node or not ("RAKENNUSMASSA" in name or "MASS_SHELL" in name):
            continue
        for coords, idx, material in mesh_world_tris(j, b, node["mesh"], matrix):
            if not material_is_opaque(j, material):
                continue
            for tri in to_g1(coords[idx]):
                mass_triangle_count += 1
                if np.ptp(tri[:, 0]) > SURFACE_PLANAR_TOL_M:
                    continue
                if np.ptp(tri[:, 1]) < 0.005 or np.ptp(tri[:, 2]) < 0.005:
                    continue
                y = float(np.mean(tri[:, 1]))
                if y > 7:
                    side["N"].append((node_id, node["mesh"], tri))
                elif abs(y) < 0.25:
                    side["S"].append((node_id, node["mesh"], tri))
    if not mass_triangle_count:
        raise ValueError("No opaque mass triangles; cannot certify sidewall absence")
    if not side["N"] and not side["S"]:
        raise ValueError("No X-normal mass triangles on either facade; inspect model mapping")
    findings = []
    for unit, names in TARGETS.items():
        for aperture, node_id in names.items():
            if node_id not in target_matrices or "mesh" not in j["nodes"][node_id]:
                raise ValueError(f"Expected target node {node_id} not active with mesh")
            n = j["nodes"][node_id]
            vertices = [to_g1(coords) for coords, _, _ in
                        mesh_world_tris(j, b, n["mesh"], target_matrices[node_id])]
            if not vertices:
                raise ValueError(f"Empty target mesh node {node_id}")
            v = np.concatenate(vertices, axis=0)
            box = np.stack((v.min(axis=0), v.max(axis=0)))
            clashes = side_intrusions(box, side[aperture[0]])
            findings.append({"unit": unit, "aperture": aperture, "node": node_id,
                             "lateral_triangles": len(clashes),
                             "lateral_overlap_m2": round(sum(c["overlap_yz_m2"] for c in clashes), 6),
                             "triangles": clashes})
    total = sum(f["lateral_triangles"] for f in findings)
    return {"status": "FAIL" if total else "PASS", "stage": "WORK_TEST/HOST_HOLD",
            "scene_name": j["scenes"][scene_index].get("name", ""),
            "lateral_intrusion_triangles": total,
            "apertures_with_intrusions": sum(bool(f["lateral_triangles"]) for f in findings),
            "side_faces_examined": {k: len(v) for k, v in side.items()},
            "findings": findings}


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("glb", type=Path)
    p.add_argument("--scene-name", required=True, help="Exact trailing scene token, e.g. __scene953")
    p.add_argument("--expect-sha")
    p.add_argument("--expect-status", default="pass", choices=("pass", "fail"))
    p.add_argument("--output", type=Path)
    args = p.parse_args(argv)
    h = hashlib.sha256(args.glb.read_bytes()).hexdigest()
    if args.expect_sha and h != args.expect_sha.lower():
        p.error(f"SHA mismatch expected {args.expect_sha}, got {h}")
    j, b, _ = read_glb(str(args.glb))
    choices = [i for i, scene in enumerate(j["scenes"])
               if scene.get("name", "").endswith(args.scene_name)]
    if len(choices) != 1:
        p.error(f"Expected exactly one scene *{args.scene_name}; got {choices}")
    report = inspect_lateral(j, b, choices[0])
    report["glb_sha256"] = h
    report["not_certified"] = ["2026 physical host", "sourceLinks/R2 rebind",
                               "production WebGL", "HUMAN_REVIEW", "CURRENT/as-built"]
    if args.output:
        args.output.write_text(json.dumps(report, indent=2, ensure_ascii=False)+"\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "findings"}, ensure_ascii=False))
    return 0 if report["status"].lower() == args.expect_status else 1


if __name__ == "__main__":
    raise SystemExit(main())
