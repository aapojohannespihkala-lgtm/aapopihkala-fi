#!/usr/bin/env python3
"""Resolve a Drive filename __sceneN token to a unique native glTF scene index.

The scene number in a ZIP filename is a label, NOT a glTF array index. This
helper is used only for auto-queue candidates. Explicit indices on manually
configured WORK_TEST candidates retain their existing meaning. Fail closed
on ambiguous/missing labels and malformed GLB metadata.

usage: python3 -I work-test-resolve-scene.py MODEL.glb TOKEN
stdout: one decimal glTF scene index; diagnostic errors go to stderr.
"""
import json
import re
import struct
import sys
from pathlib import Path

TOKEN_RE = re.compile(r"[0-9]{1,4}$")
SCENE_LABEL_RE = re.compile(r"__scene([0-9]{1,4})(?=$|[_. -])", re.IGNORECASE)
GLTF_MAGIC = b"glTF"
JSON_CHUNK = 0x4E4F534A


def resolve_index(gltf, token):
    if not isinstance(token, str) or not TOKEN_RE.fullmatch(token):
        raise ValueError("invalid __sceneN token")
    scenes = gltf.get("scenes")
    if not isinstance(scenes, list) or not scenes:
        raise ValueError("GLB has no valid scenes array")
    requested = int(token)
    matches = []
    for index, scene in enumerate(scenes):
        if not isinstance(scene, dict):
            raise ValueError("malformed glTF scene entry")
        name = scene.get("name", "")
        if not isinstance(name, str):
            raise ValueError("malformed glTF scene name")
        numbers = [int(m.group(1)) for m in SCENE_LABEL_RE.finditer(name)]
        if requested in numbers:
            if len(numbers) != 1:
                raise ValueError("ambiguous __sceneN labels within scene name")
            matches.append(index)
    if len(matches) != 1:
        raise ValueError(f"__scene{requested} expected in exactly one source scene, found {len(matches)}")
    if not isinstance(scenes[matches[0]].get("nodes"), list):
        raise ValueError("resolved scene has no valid nodes array")
    return matches[0]


def read_gltf_json(path):
    source = Path(path)
    size = source.stat().st_size
    if size < 28 or size % 4:
        raise ValueError("GLB total size invalid")
    with source.open("rb") as file:
        header = file.read(20)
        if len(header) != 20:
            raise ValueError("truncated GLB header")
        magic, version, declared, json_bytes, kind = struct.unpack("<4sIIII", header)
        if magic != GLTF_MAGIC or version != 2 or declared != size:
            raise ValueError("GLB identity invalid")
        if kind != JSON_CHUNK or not json_bytes or json_bytes % 4 or json_bytes > size - 28:
            raise ValueError("GLB JSON chunk invalid")
        payload = file.read(json_bytes)
        if len(payload) != json_bytes:
            raise ValueError("truncated GLB JSON")
    gltf = json.loads(payload)
    if not isinstance(gltf, dict) or not isinstance(gltf.get("asset"), dict) or gltf["asset"].get("version") != "2.0":
        raise ValueError("invalid glTF 2.0 asset")
    return gltf


def main(args):
    if len(args) != 2:
        raise ValueError("usage: work-test-resolve-scene.py MODEL.glb TOKEN")
    gltf = read_gltf_json(args[0])
    index = resolve_index(gltf, args[1])
    print(index)


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except (OSError, ValueError, UnicodeError, struct.error, TypeError) as exc:
        print(f"WORK_TEST __sceneN resolution refused: {exc}", file=sys.stderr)
        sys.exit(1)
