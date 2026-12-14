#!/usr/bin/env python3
"""Read-only comparison of an external original R187 GLB/ZIP with the native receipt.

No private model bytes are committed. The source receipt lists published socket
totals 22/8 separately from the independently measured mesh-node instances.
The tool rejects source SHA, active-node, material, and view-family regressions.
"""
import collections
import hashlib
import json
from pathlib import Path
import struct
import sys
import zipfile

FIXTURE = Path(__file__).resolve().parents[2] / "tests/fixtures/private-model-r187-electrical-native.json"


def original_glb(path):
    if zipfile.is_zipfile(path):
        with zipfile.ZipFile(path) as archive:
            files = [name for name in archive.namelist() if name.lower().endswith(".glb")]
            if len(files) != 1:
                raise ValueError(f"Expected one GLB in ZIP, got {len(files)}")
            return archive.read(files[0])
    return path.read_bytes()


def verify(data, fixture):
    actual_sha = hashlib.sha256(data).hexdigest()
    if actual_sha != fixture["glbSha256"]:
        raise ValueError(f"GLB SHA mismatch: {actual_sha}")
    if len(data) != fixture["glbSizeBytes"]:
        raise ValueError("GLB byte length mismatch")
    magic, version, byte_length = struct.unpack_from("<III", data, 0)
    if magic != 0x46546C67 or version != 2 or byte_length != len(data):
        raise ValueError("Not a valid GLB 2.0 header")
    json_length, json_type = struct.unpack_from("<II", data, 12)
    if json_type != 0x4E4F534A:
        raise ValueError("GLB JSON chunk missing")
    gltf = json.loads(data[20:20 + json_length])
    nodes, meshes, scenes = (gltf[key] for key in ("nodes", "meshes", "scenes"))
    for entry in fixture["views"]:
        index = entry["sceneIndex"]
        if not scenes[index]["name"].endswith(entry["sceneSuffix"]):
            raise ValueError(f"Wrong named scene at glTF index {index}")
        active, pending = set(), list(scenes[index]["nodes"])
        while pending:
            node_id = pending.pop()
            if node_id in active:
                continue
            active.add(node_id)
            pending.extend(nodes[node_id].get("children", []))
        if len(active) != entry["activeNodeCount"]:
            raise ValueError(f"{index}: active node count changed to {len(active)}")
        mesh_nodes = collections.defaultdict(list)
        materials = set()
        for node_id in active:
            mesh_id = nodes[node_id].get("mesh")
            if mesh_id is None:
                continue
            mesh_nodes[mesh_id].append(node_id)
            materials.update(primitive.get("material")
                             for primitive in meshes[mesh_id]["primitives"])
        for role, mesh_id in fixture["componentMeshIds"].items():
            actual = sorted(mesh_nodes[mesh_id])
            expected = entry["componentNodes"][role]
            if actual != expected:
                raise ValueError(f"{index} {role}: expected {expected}, got {actual}")
        for old_node in fixture["legacyNodesMustBeInactive"]:
            if old_node in active:
                raise ValueError(f"{index}: superseded node {old_node} is active")
        for new_node in entry["newNodesMustBeActive"]:
            if new_node not in active:
                raise ValueError(f"{index}: new component node {new_node} is inactive")
        if fixture["legacyTvMaterialId"] in materials:
            raise ValueError(f"{index}: legacy turquoise TV material is visible")
        print(f"{index} {entry['sceneSuffix']}: PASS, "
              f"native components={sum(map(len, entry['componentNodes'].values()))}, "
              f"published socket roots={entry['publishedSocketRoots']} (report only)")
    return True


def main():
    if len(sys.argv) != 2:
        raise SystemExit("usage: verify-r187-electrical-native.py <original R187.glb or R187.zip>")
    receipt = json.loads(FIXTURE.read_text(encoding="utf-8"))
    verify(original_glb(Path(sys.argv[1])), receipt)


if __name__ == "__main__":
    main()
