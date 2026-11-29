#!/usr/bin/env python3
"""SHA-pinned R36 model-source exporter (validation only, never CURRENT/as-built)."""
from __future__ import annotations
import ast
from io import BytesIO
import hashlib
import json
from pathlib import Path
import sys
import zipfile

R36_ZIP_SHA256 = "d271bc46ce5b3a98e40fb08a2cc69952de0109b1472c94140315b6c2769580d3"
R36_DEVICES_SHA256 = "5d7f26c899475dc7e242db939dbf82e74645823d0c97613168eec54bea4c661b"
R36_ROUTES_SHA256 = "eb1040cbb3731b200ada5c6ddd5b71ab3cef8d00e7d327f7fb4ab8374492cdfb"

def sha(data):
    return hashlib.sha256(data).hexdigest()

def no_duplicate_keys(pairs):
    out = {}
    for key, value in pairs:
        if key in out:
            raise ValueError("DUPLICATE_ROUTE_KEY")
        out[key] = value
    return out

def export_inventory(raw, *, expected_zip_sha256=R36_ZIP_SHA256,
                     expected_devices_sha256=R36_DEVICES_SHA256,
                     expected_routes_sha256=R36_ROUTES_SHA256):
    if sha(raw) != expected_zip_sha256:
        raise ValueError("R36_ZIP_SHA_MISMATCH")
    with zipfile.ZipFile(BytesIO(raw)) as z:
        if z.testzip() is not None:
            raise ValueError("R36_ZIP_CRC_FAILURE")
        device_bytes = z.read("SOURCE/devices.py")
        route_bytes = z.read("QA/routes.json")
    if expected_devices_sha256 is not None and sha(device_bytes) != expected_devices_sha256:
        raise ValueError("R36_DEVICES_SHA_MISMATCH")
    if expected_routes_sha256 is not None and sha(route_bytes) != expected_routes_sha256:
        raise ValueError("R36_ROUTES_SHA_MISMATCH")
    tree = ast.parse(device_bytes.decode("utf-8"), filename="SOURCE/devices.py")
    assignments = {}
    for item in tree.body:
        if isinstance(item, ast.Assign) and len(item.targets) == 1 and isinstance(item.targets[0], ast.Name):
            name = item.targets[0].id
            if name in ("GROUPS", "DEVICES"):
                if name in assignments:
                    raise ValueError("DUPLICATE_SOURCE_ASSIGNMENT")
                assignments[name] = ast.literal_eval(item.value)  # no execution of ZIP source
    if set(assignments) != {"GROUPS", "DEVICES"} or not isinstance(assignments["GROUPS"], dict) or not isinstance(assignments["DEVICES"], list):
        raise ValueError("MISSING_OR_INVALID_R36_SOURCE")
    paths = json.loads(route_bytes, object_pairs_hook=no_duplicate_keys).get("paths")
    if not isinstance(paths, dict) or any(not isinstance(v, list) for v in paths.values()):
        raise ValueError("MISSING_OR_INVALID_R36_PATHS")
    group_keys = list(assignments["GROUPS"])
    device_rows = assignments["DEVICES"]
    if any(not isinstance(k, str) for k in group_keys + list(paths)):
        raise ValueError("INVALID_CIRCUIT_KEY")
    if any(not isinstance(d, (tuple, list)) or len(d) < 3 or not isinstance(d[0], str) or not isinstance(d[1], int) for d in device_rows):
        raise ValueError("INVALID_DEVICE_TUPLE")
    groups = [{"circuit": c} for c in group_keys]
    devices = [{"circuit": d[0], "sourceNode": d[1]} for d in device_rows]
    routes = [{"circuit": c, "segmentCount": len(v)} for c, v in paths.items()]
    missing = lambda xs: sum(x["circuit"] == "13.1" for x in xs)
    counts = {"groups": missing(groups), "devices": missing(devices), "routes": missing(routes)}
    return {
        "source": "R36_ORIGINAL_ZIP_SOURCE_ONLY",
        "zipSha256": sha(raw), "devicesSha256": sha(device_bytes), "routesSha256": sha(route_bytes),
        "modelSourceVerified": True,
        "panelSourceVerified": False,  # panel labels require separate primary-source evidence
        "currentVerified": False,
        "summary": {"groups": len(groups), "devices": len(devices), "routes": len(routes)},
        "rk131": {"circuit": "13.1", **counts,
                  "status": "R36_MODEL_SOURCE_GAP" if not any(counts.values()) else "REASSESS_SOURCE"},
        "groups": groups, "devices": devices, "routes": routes,
    }

if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("usage: private_model_r36_source_bind.py ORIGINAL_R36_ZIP")
    print(json.dumps(export_inventory(Path(sys.argv[1]).read_bytes()), ensure_ascii=False))
