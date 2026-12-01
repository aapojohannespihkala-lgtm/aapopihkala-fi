#!/usr/bin/env python3
"""Ylisrinne model intake report (CLAUDE-MALLIVASTAANOTTO-AUTO-20261201).

Reads only the JSON chunk of a WORK_TEST GLB and writes what a viewer receipt needs, so a
large model can be received from Drive through GitHub without anyone downloading the ZIP:

  report.json            exact size/SHA-256, counts, new scenes and their roots, new nodes,
                         root differences against the previous receipt fixture, base node check
  fixture-candidate.json same shape as tests/fixtures/private-model-rNN-scene-roots.json
  README.md              short Finnish summary

Usage:
  ylisrinne_intake_report.py MODEL.glb OUT_DIR --sha256 HEX --drive-id ID --name NAME
                             [--base-fixture tests/fixtures/private-model-rNN-scene-roots.json]

The GLB is untrusted data: nothing from it reaches a shell, and text taken from it is bounded.
This is a report only. It publishes nothing and makes no CURRENT, as-built or HUMAN_REVIEW claim.
"""
import argparse
import json
import re
import struct
import sys
from pathlib import Path

MAX_JSON_CHUNK = 64 * 1024 * 1024
MAX_NEW_NODES_LISTED = 400
MAX_EXTRAS_CHARS = 1500
MAX_NAME_CHARS = 300
COUNT_KEYS = ("scenes", "nodes", "meshes", "materials", "accessors", "bufferViews")
ROLE_RE = re.compile(r"_(BOTH|1F|2F)_(NORMAL|SERVICE)_", re.IGNORECASE)
SCENE_TOKEN_RE = re.compile(r"__scene(\d{1,4})(?=$|[_.\- ])", re.IGNORECASE)
DRIVE_ID_RE = re.compile(r"[A-Za-z0-9_-]{10,128}")
SHA_RE = re.compile(r"[0-9a-f]{64}")


class IntakeError(ValueError):
    pass


def read_gltf_json(path):
    """Return the parsed JSON chunk of a GLB (validated header, bounded length)."""
    size = path.stat().st_size
    with path.open("rb") as handle:
        header = handle.read(20)
        if len(header) < 20:
            raise IntakeError("GLB too short")
        magic, version, declared, chunk_length, chunk_type = struct.unpack("<4sIIII", header)
        if magic != b"glTF" or version != 2 or declared != size:
            raise IntakeError("GLB header identity is invalid")
        if chunk_type != 0x4E4F534A or not 0 < chunk_length <= min(size - 20, MAX_JSON_CHUNK):
            raise IntakeError("GLB first chunk must be a bounded JSON chunk")
        try:
            gltf = json.loads(handle.read(chunk_length).decode("utf-8"))
        except (UnicodeError, ValueError) as exc:
            raise IntakeError("GLB JSON chunk is invalid") from exc
    if not isinstance(gltf, dict) or not isinstance(gltf.get("asset"), dict):
        raise IntakeError("GLB asset is missing")
    return gltf


def bounded(text, limit):
    text = str(text)
    return text if len(text) <= limit else text[: limit - 3] + "..."


def bounded_extras(extras):
    if extras is None:
        return None
    dumped = json.dumps(extras, ensure_ascii=False, separators=(",", ":"))
    if len(dumped) <= MAX_EXTRAS_CHARS:
        return extras
    return {"_truncated": True, "_json": dumped[:MAX_EXTRAS_CHARS]}


def role_of(scene_name):
    match = ROLE_RE.search(scene_name or "")
    return f"{match.group(1).upper()}_{match.group(2).upper()}" if match else None


def parents_of(nodes):
    parents = {}
    for index, node in enumerate(nodes):
        for child in node.get("children", []) or []:
            if isinstance(child, int):
                parents.setdefault(child, index)
    return parents


def node_entry(nodes, index):
    """Fixture node entry in the R47+ shape: name, mesh, extras, childCount."""
    node = nodes[index]
    entry = {"name": node.get("name", "")}
    if "mesh" in node:
        entry["mesh"] = node["mesh"]
    if "extras" in node:
        entry["extras"] = node["extras"]
    children = node.get("children") or []
    if children:
        entry["childCount"] = len(children)
    return entry


def choose_compatible_base(gltf, requested_path):
    """Choose the newest structurally proven ancestor, never a newer/equal receipt.

    The workflow's highest-numbered fixture can be newer than a manually re-reported
    GLB. An exact older-scene/root and pinned-node comparison avoids negative deltas
    without treating receipt sequence numbers as proof of model ancestry.
    """
    if requested_path is None:
        return None, None
    scenes = gltf.get("scenes") or []
    nodes = gltf.get("nodes") or []
    if not isinstance(scenes, list) or not isinstance(nodes, list):
        raise IntakeError("GLB scenes/nodes must be lists")
    current = {key: len(gltf.get(key, []) or []) for key in COUNT_KEYS}
    # Require the caller-named fixture itself to exist even if a fallback is found.
    try:
        json.loads(requested_path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        raise IntakeError("requested base fixture is unreadable") from exc
    paths = list(requested_path.parent.glob("private-model-r*-scene-roots.json"))
    if requested_path not in paths:
        paths.append(requested_path)
    compatible = []
    for path in paths:
        try:
            fx = json.loads(path.read_text(encoding="utf-8"))
            counts = fx["counts"]
            if not isinstance(counts, dict) or not all(
                isinstance(counts.get(k), int) and 0 <= counts[k] <= current[k]
                for k in COUNT_KEYS
            ):
                continue
            # A same-size receipt is not a predecessor. In particular R58 must
            # never be the baseline when reporting the older R57 model.
            if counts["scenes"] >= current["scenes"]:
                continue
            if any(
                not 0 <= int(k) < len(scenes)
                or scenes[int(k)].get("name") != v.get("name")
                or list(scenes[int(k)].get("nodes") or []) != v.get("nodes")
                for k, v in (fx.get("scenes") or {}).items()
            ):
                continue
            if any(
                not 0 <= int(k) < len(nodes) or node_entry(nodes, int(k)) != v
                for k, v in (fx.get("nodes") or {}).items()
            ):
                continue
            # Empty pin sets cannot prove lineage.
            if not fx.get("scenes") or not fx.get("nodes"):
                continue
            compatible.append((counts["scenes"], counts["nodes"], path.name, path, fx))
        except (OSError, ValueError, TypeError, KeyError, AttributeError):
            continue
    if not compatible:
        raise IntakeError("no exact structurally compatible older fixture; report withheld")
    _, _, _, selected, base = max(compatible)
    return base, selected


def build(gltf, base=None):
    nodes = gltf.get("nodes", []) or []
    scenes = gltf.get("scenes", []) or []
    counts = {key: len(gltf.get(key, []) or []) for key in COUNT_KEYS}
    asset_extras = gltf["asset"].get("extras") or {}
    warnings = []

    base_counts = (base or {}).get("counts") or {}
    base_scene_count = base_counts.get("scenes")
    base_node_count = base_counts.get("nodes")

    if base_scene_count is not None:
        new_scene_indices = list(range(base_scene_count, counts["scenes"]))
        if not new_scene_indices:
            warnings.append("no scenes beyond the base fixture scene count")
    else:
        new_scene_indices = list(range(max(0, counts["scenes"] - 4), counts["scenes"]))
        warnings.append("no base fixture: the last 4 scenes are reported")

    # Name token __sceneN must agree with the glTF index (viewer resolver rule).
    token_mismatch = []
    for index in new_scene_indices:
        match = SCENE_TOKEN_RE.search(scenes[index].get("name", "") or "")
        if match and int(match.group(1)) != index:
            token_mismatch.append({"index": index, "token": int(match.group(1))})
    if token_mismatch:
        warnings.append("scene name __sceneN token differs from the glTF index")

    base_roles = {}
    for index, scene in ((base or {}).get("scenes") or {}).items():
        role = role_of(scene.get("name"))
        if role:
            base_roles[role] = (int(index), set(scene.get("nodes") or []))

    def name_of(n):
        return bounded(nodes[n].get("name", ""), MAX_NAME_CHARS) if 0 <= n < len(nodes) else None

    new_scenes = []
    for index in new_scene_indices:
        scene = scenes[index]
        roots = [n for n in scene.get("nodes", []) or [] if isinstance(n, int)]
        item = {"index": index, "name": bounded(scene.get("name", ""), MAX_NAME_CHARS),
                "role": role_of(scene.get("name")), "rootCount": len(roots)}
        bad = [n for n in roots if not 0 <= n < len(nodes)]
        if bad:
            warnings.append(f"scene {index} has root indices outside the node table")
        if item["role"] in base_roles:
            base_index, base_root_set = base_roles[item["role"]]
            root_set = set(roots)
            item["comparedToBaseScene"] = base_index
            item["rootsAdded"] = [{"node": n, "name": name_of(n)} for n in sorted(root_set - base_root_set)]
            item["rootsRemoved"] = [{"node": n, "name": name_of(n)} for n in sorted(base_root_set - root_set)]
        new_scenes.append(item)

    # New nodes: append-only successors add nodes at the end of the table.
    first_new = base_node_count if base_node_count is not None else len(nodes)
    parents = parents_of(nodes)
    new_nodes = []
    for index in range(first_new, len(nodes)):
        if len(new_nodes) >= MAX_NEW_NODES_LISTED:
            warnings.append(f"new node list cut at {MAX_NEW_NODES_LISTED}")
            break
        node = nodes[index]
        new_nodes.append({
            "node": index, "name": bounded(node.get("name", ""), MAX_NAME_CHARS),
            "parent": parents.get(index), "mesh": node.get("mesh"),
            "childCount": len(node.get("children") or []), "extras": bounded_extras(node.get("extras")),
        })

    # Base fixture nodes must keep their names (append-only check on what the base receipt pinned).
    base_node_changes = []
    for key, entry in ((base or {}).get("nodes") or {}).items():
        n = int(key)
        now = nodes[n].get("name") if 0 <= n < len(nodes) else None
        if now != entry.get("name"):
            base_node_changes.append({"node": n, "base": bounded(entry.get("name"), MAX_NAME_CHARS),
                                      "now": bounded(now, MAX_NAME_CHARS) if now is not None else None})
    if base_node_changes:
        warnings.append("nodes pinned by the base fixture changed name or disappeared")

    # Fixture candidate in the current receipt shape.
    base_asset_keys = list(((base or {}).get("asset") or {}).keys())
    if base_asset_keys:
        asset = {k: asset_extras[k] for k in base_asset_keys if k in asset_extras}
        missing = [k for k in base_asset_keys if k not in asset_extras]
        if missing:
            warnings.append("asset.extras lacks keys the base fixture had: " + ", ".join(missing))
    else:
        asset = {k: v for k, v in asset_extras.items() if isinstance(v, (str, bool, int, float)) or v is None}
    fixture_nodes = set()
    for key in ((base or {}).get("nodes") or {}):
        if 0 <= int(key) < len(nodes):
            fixture_nodes.add(int(key))
    for item in new_scenes:
        for added in item.get("rootsAdded", []):
            if added["name"] is not None:
                fixture_nodes.add(added["node"])
    if not base_roles:
        for index in new_scene_indices:
            fixture_nodes.update(n for n in scenes[index].get("nodes", []) or []
                                 if isinstance(n, int) and n >= first_new and n < len(nodes))
    fixture = {
        "counts": counts,
        "defaultScene": gltf.get("scene"),
        "asset": asset,
        "scenes": {str(i): {"name": scenes[i].get("name", ""), "nodes": list(scenes[i].get("nodes", []) or [])}
                   for i in new_scene_indices},
        "nodes": {str(n): node_entry(nodes, n) for n in sorted(fixture_nodes)},
    }

    report = {
        "counts": counts,
        "baseCounts": base_counts or None,
        "countDelta": {k: counts[k] - base_counts[k] for k in COUNT_KEYS if k in base_counts},
        "defaultScene": gltf.get("scene"),
        "defaultSceneIsNew": gltf.get("scene") in new_scene_indices,
        "assetExtras": bounded_extras(asset_extras),
        "newScenes": new_scenes,
        "sceneTokenMismatch": token_mismatch,
        "newNodes": new_nodes,
        "baseNodeChanges": base_node_changes,
        "warnings": warnings,
    }
    return report, fixture


def readme(meta, report):
    lines = [
        f"# Mallin vastaanottoraportti: {meta['name']}",
        "",
        "Automaattinen raportti (model-intake-report). WORK_TEST, ei CURRENT-, as-built- eikä HUMAN_REVIEW-väitettä.",
        "Julkaisu katselimeen kulkee edelleen omaa polkuaan (auto-publish-work-test / vastaanotto-PR).",
        "",
        f"- Drive: `{meta['driveId']}`",
        f"- GLB: {meta['size']} B, SHA-256 `{meta['sha256']}`",
        f"- Määrät: " + ", ".join(f"{k} {v}" for k, v in report["counts"].items()),
    ]
    if report["countDelta"]:
        lines.append("- Muutos pohjaan: " + ", ".join(f"{k} {v:+d}" for k, v in report["countDelta"].items()))
    lines.append(f"- Oletusscene {report['defaultScene']}" + (" (uusi)" if report["defaultSceneIsNew"] else ""))
    lines.append(f"- Pohja-fixture: {meta.get('baseFixture') or 'ei'}")
    lines += ["", "## Uudet scenet", ""]
    for s in report["newScenes"]:
        diff = ""
        if "comparedToBaseScene" in s:
            diff = f", juuret +{len(s['rootsAdded'])}/-{len(s['rootsRemoved'])} vs scene {s['comparedToBaseScene']}"
        lines.append(f"- {s['index']} {s['role'] or '?'}: {s['rootCount']} juurta{diff}")
    lines += ["", f"## Uudet nodet ({len(report['newNodes'])})", ""]
    for n in report["newNodes"][:40]:
        lines.append(f"- {n['node']} `{n['name']}` (parent {n['parent']}, mesh {n['mesh']}, lapsia {n['childCount']})")
    if report["warnings"]:
        lines += ["", "## Huomiot", ""] + [f"- {w}" for w in report["warnings"]]
    lines += ["", "Tiedostot: report.json, fixture-candidate.json, qa-sceneN.json (jos mallin QA ehti valmistua).", ""]
    return "\n".join(lines)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("glb", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("--sha256", required=True)
    parser.add_argument("--drive-id", required=True)
    parser.add_argument("--name", required=True)
    parser.add_argument("--base-fixture", type=Path)
    args = parser.parse_args(argv)
    if not SHA_RE.fullmatch(args.sha256):
        raise SystemExit("invalid sha256")
    if not DRIVE_ID_RE.fullmatch(args.drive_id):
        raise SystemExit("invalid Drive id")
    try:
        gltf = read_gltf_json(args.glb)
    except (IntakeError, OSError) as exc:
        print(f"intake rejected: {exc}", file=sys.stderr)
        return 1
    try:
        base, selected_base = choose_compatible_base(gltf, args.base_fixture)
    except IntakeError as exc:
        print(f"intake rejected: {exc}", file=sys.stderr)
        return 1
    report, fixture = build(gltf, base)
    if args.base_fixture and selected_base != args.base_fixture:
        report["warnings"].append(
            f"requested fixture {args.base_fixture.name} not a proven predecessor; "
            f"using {selected_base.name}"
        )
    meta = {"driveId": args.drive_id, "name": bounded(args.name, MAX_NAME_CHARS), "size": args.glb.stat().st_size,
            "sha256": args.sha256, "baseFixture": selected_base.name if selected_base else None,
            "stage": "WORK_TEST", "current": False, "asBuilt": False, "HUMAN_REVIEW": "NOT_RUN"}
    args.out.mkdir(parents=True, exist_ok=True)
    (args.out / "report.json").write_text(json.dumps({"intake": meta, **report}, ensure_ascii=False, indent=1) + "\n",
                                          encoding="utf-8")
    (args.out / "fixture-candidate.json").write_text(json.dumps(fixture, ensure_ascii=False, separators=(",", ":")),
                                                     encoding="utf-8")
    (args.out / "README.md").write_text(readme(meta, report), encoding="utf-8")
    first = next((s for s in report["newScenes"] if s["role"] == "BOTH_NORMAL"), None) or \
        (report["newScenes"][0] if report["newScenes"] else None)
    print(json.dumps({"newScenes": len(report["newScenes"]), "newNodes": len(report["newNodes"]),
                      "qaScene": first["index"] if first else report["defaultScene"],
                      "warnings": len(report["warnings"])}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
