#!/usr/bin/env python3
"""Validate the immutable R37 source ZIP/GLB scene descendants before R2 review.

This is an offline SOURCE-only validation: it NEVER proves protected PUT,
production catalog/readback, authenticated WebGL, physical hosts or CURRENT.
"""
import hashlib
import json
import struct
import sys
import zipfile
from pathlib import Path

ZIP_SHA = '26cf0e214122810390d44da6336ac28d13437a4e22ef40d1f70e5663ed28fa33'
GLB_SHA = '09668bb5c8f2e514b3440b02d2995ecd13583e500447253822457f721bc80c49'
SOURCES = {
    '1VsvnP12SDN6MJ4e12q_M6kRtpyxGSwHz',
    '1-dioYKOAol67GyH0rl5cQ-omRcoeWAkP',
    '1dzzZsa9FCiyqmv8WholhLxba6Kxobspg',
    '1KqJzIhdiZLVAxiD-pSl-toSbPuaY_Qtr0CUMxqZd-pM',
}
ROOTS = (14267, 14268)
SCENES = (913, 914, 915, 916)

class R37SourceError(ValueError):
    pass

def require(ok, msg):
    if not ok:
        raise R37SourceError(msg)

def verify_gltf(data):
    require(len(data) >= 20, 'short GLB')
    magic, version, length = struct.unpack_from('<4sII', data)
    require((magic, version, length) == (b'glTF', 2, len(data)), 'invalid GLB identity')
    json_len, json_type = struct.unpack_from('<I4s', data, 12)
    require(json_type == b'JSON' and 0 < json_len <= len(data) - 20 and
            json_len % 4 == 0, 'invalid JSON chunk')
    json_end = 20 + json_len
    doc = json.loads(data[20:json_end].decode('utf-8'))
    # Offline GLB2 structural integrity only. No protected PUT, WebGL or CURRENT claim.
    buffers = doc.get('buffers')
    require(isinstance(buffers, list) and len(buffers) == 1, 'R37 expects one GLB buffer')
    buffer = buffers[0]
    require(isinstance(buffer, dict) and type(buffer.get('byteLength')) is int and
            buffer['byteLength'] > 0 and 'uri' not in buffer, 'invalid embedded GLB buffer')
    require(json_end + 8 <= len(data), 'missing BIN chunk')
    bin_len, bin_type = struct.unpack_from('<I4s', data, json_end)
    require(bin_type == b'BIN\x00' and bin_len % 4 == 0, 'invalid BIN chunk header')
    require(json_end + 8 + bin_len == len(data), 'BIN chunk truncated or trailing bytes')
    require(buffer['byteLength'] <= bin_len <= buffer['byteLength'] + 3,
            'BIN length disagrees with glTF buffer')
    for view in doc.get('bufferViews', []):
        require(isinstance(view, dict) and view.get('buffer') == 0, 'bufferView references wrong buffer')
        offset, size = view.get('byteOffset', 0), view.get('byteLength')
        require(type(offset) is int and type(size) is int and offset >= 0 and size >= 0 and
                offset + size <= buffer['byteLength'], 'bufferView exceeds BIN buffer')
    scenes, nodes = doc['scenes'], doc['nodes']
    require(len(scenes) == 917 and len(nodes) > ROOTS[-1], 'R37 scene/node range changed')
    actual_roots = []
    for si in SCENES:
        scene = scenes[si]
        require(scene.get('name', '').endswith(f'__scene{si}'), f'wrong scene name {si}')
        present = [r for r in ROOTS if r in scene.get('nodes', [])]
        expected = list(ROOTS) if si in (913, 914) else [ROOTS[1]]
        require(present == expected, f'R37 root selection changed scene {si}')
        actual_roots.append(present)
    groups = []
    for root, floor, count in [(14267, '1F', 31), (14268, '2F', 10)]:
        parent = nodes[root]
        require(parent['extras'].get('sourceLinks') == [], 'root links unexpectedly populated')
        children = parent.get('children', [])
        require(len(children) == count and len(set(children)) == count, f'{floor} child count/dup')
        for c in children:
            child = nodes[c]
            x = child.get('extras', {})
            require(isinstance(child.get('mesh'), int), f'group {c} lacks mesh')
            require(x.get('part') == floor, f'group {c} floor mismatch')
            require(x.get('current') is False and x.get('asBuilt') is False, f'group {c} CURRENT leakage')
            require(x.get('stage') == 'WORK_TEST_HOST_HOLD', f'group {c} stage mismatch')
            refs = x.get('sourceLinks')
            require(isinstance(refs, list) and len(refs) == 4, f'group {c} links missing')
            require({v.get('docId') for v in refs if isinstance(v, dict)} == SOURCES,
                    f'group {c} sourceLinks mismatch')
            require(all(isinstance(v.get('role'), str) and v.get('role') and
                        isinstance(v.get('supports'), str) and v.get('supports')
                        for v in refs), f'group {c} incomplete link metadata')
            groups.append(c)
    require(len(set(groups)) == 41, 'duplicate children across floors')
    return {'sceneIndexes': list(SCENES), 'sceneRoots': actual_roots,
            'groupCounts': {'1F': 31, '2F': 10}, 'groupNodes': len(groups),
            'sourceLinks': 4 * len(groups), 'sourceIds': len(SOURCES),
            'r2ProtectedPutReadback': 'NOT_VERIFIED', 'authenticatedWebGL': 'NOT_VERIFIED',
            'humanReview': 'NOT_RUN', 'current': False}

def verify_zip(source):
    data = Path(source).read_bytes()
    require(hashlib.sha256(data).hexdigest() == ZIP_SHA, 'original ZIP SHA mismatch')
    with zipfile.ZipFile(source) as archive:
        glbs = [n for n in archive.namelist() if n.lower().endswith('.glb')]
        require(len(glbs) == 1, 'ZIP must contain exactly one GLB')
        model = archive.read(glbs[0])
    require(hashlib.sha256(model).hexdigest() == GLB_SHA, 'GLB outputSHA mismatch')
    output = verify_gltf(model)
    return {'zipSha256': ZIP_SHA, 'glbSha256': GLB_SHA, 'glbBytes': len(model), **output}

def main():
    if len(sys.argv) != 2:
        raise SystemExit('Usage: python r37_source_links_gate.py ORIGINAL_R37.zip')
    try:
        print(json.dumps(verify_zip(sys.argv[1]), sort_keys=True))
    except (OSError, zipfile.BadZipFile, R37SourceError, KeyError, TypeError, ValueError) as exc:
        print(f'R37 SOURCE_HOLD: {exc}', file=sys.stderr)
        raise SystemExit(1) from exc

if __name__ == '__main__':
    main()
