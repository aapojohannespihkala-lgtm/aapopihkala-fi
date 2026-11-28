#!/usr/bin/env python3
"""Optional original R36 ZIP QA. No source bytes or paths are printed.

This confirms SHA-pinned source/GLB identity only. It does not certify physical
electrical connections, HOST, CURRENT, as-built, or release status.
"""
import ast
import hashlib
import json
import struct
import sys
import zipfile
from pathlib import Path

ZIP_SHA = 'd271bc46ce5b3a98e40fb08a2cc69952de0109b1472c94140315b6c2769580d3'
GLB_SHA = '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264'
ROOT = 11858
EXPECTED = {'12.2': (11887, '2F-CP-08', 'CP-08'),
            '12.3': (11883, '2F-CP-07', 'CP-07')}


def verify(path):
    assert Path(path).is_file(), 'ORIGINAL_ZIP_MISSING'
    assert hashlib.sha256(Path(path).read_bytes()).hexdigest() == ZIP_SHA, 'ORIGINAL_ZIP_SHA_MISMATCH'
    with zipfile.ZipFile(path) as archive:
        source = archive.read('SOURCE/devices.py').decode('utf-8')
        names = [n for n in archive.namelist() if n.startswith('MODEL/') and n.endswith('.glb')]
        assert len(names) == 1, 'GLB_FILE_COUNT_MISMATCH'
        glb = archive.read(names[0])  # ZIP-LZMA decompression and CRC verification
    assert hashlib.sha256(glb).hexdigest() == GLB_SHA, 'GLB_SHA_MISMATCH'
    assert len(glb) >= 20 and glb[:4] == b'glTF', 'GLB_MAGIC_MISMATCH'
    version, total, size, kind = struct.unpack_from('<IIII', glb, 4)
    assert version == 2 and total == len(glb) and kind == 0x4E4F534A, 'GLB_HEADER_MISMATCH'
    assert 20 + size <= len(glb), 'GLB_JSON_TRUNCATED'
    nodes = json.loads(glb[20:20 + size].decode('utf-8'))['nodes']
    root = nodes[ROOT]
    assert root.get('extras', {}).get('noCircuitsModeled') is True, 'ROOT_SEMANTIC_MISMATCH'

    # Only parse AST literals. Never import/execute private Python source.
    tree = ast.parse(source, filename='SOURCE/devices.py')
    matches = [n.value for n in tree.body if isinstance(n, ast.Assign) and
               any(isinstance(t, ast.Name) and t.id == 'DEVICES' for t in n.targets)]
    assert len(matches) == 1, 'DEVICES_DECLARATION_MISMATCH'
    devices = ast.literal_eval(matches[0])
    results = []
    for circuit, (leaf_id, key, label) in EXPECTED.items():
        rows = [d for d in devices if isinstance(d, tuple) and len(d) >= 7 and
                d[0] == circuit and 'kattopistorasia' in d[2]]
        assert len(rows) == 1, f'DEVICE_COUNT_MISMATCH_{circuit}'
        d = rows[0]
        assert d[1] == ROOT and label in d[2] and d[4:6] == ('ceil', 'ATT'), f'SOURCE_DEVICE_MISMATCH_{circuit}'
        assert leaf_id in root.get('children', []), f'LEAF_PARENT_MISMATCH_{circuit}'
        extras = nodes[leaf_id].get('extras', {})
        assert extras.get('featureKey') == key, f'LEAF_KEY_MISMATCH_{circuit}'
        assert extras.get('electricalConnection') == 'NOT_TRACED', f'PHYSICAL_STATE_MISMATCH_{circuit}'
        assert extras.get('asBuilt') is False and extras.get('current') is False, f'CURRENT_STATE_MISMATCH_{circuit}'
        results.append({'circuit': circuit, 'sourceNode': ROOT, 'leafNode': leaf_id,
                        'status': 'AGGREGATE_LINK_HOLD'})
    return {'status': 'ORIGINAL_SOURCE_GLTF_PARITY_PASS_PHYSICAL_HOLD',
            'zipSha256': ZIP_SHA, 'glbSha256': GLB_SHA, 'results': results,
            'physicalCircuitVerified': False, 'currentVerified': False}


if __name__ == '__main__':
    try:
        print(json.dumps(verify(sys.argv[1] if len(sys.argv) == 2 else ''), separators=(',', ':')))
    except (AssertionError, OSError, ValueError, KeyError, IndexError, SyntaxError, zipfile.BadZipFile) as error:
        # Never leak an original path or source excerpt in CI output.
        reason = str(error)
        known = {'ORIGINAL_ZIP_MISSING', 'ORIGINAL_ZIP_SHA_MISMATCH', 'GLB_FILE_COUNT_MISMATCH',
                 'GLB_SHA_MISMATCH', 'GLB_MAGIC_MISMATCH', 'GLB_HEADER_MISMATCH',
                 'GLB_JSON_TRUNCATED', 'ROOT_SEMANTIC_MISMATCH', 'DEVICES_DECLARATION_MISMATCH'}
        prefixes = ('DEVICE_COUNT_MISMATCH_', 'SOURCE_DEVICE_MISMATCH_', 'LEAF_PARENT_MISMATCH_',
                    'LEAF_KEY_MISMATCH_', 'PHYSICAL_STATE_MISMATCH_', 'CURRENT_STATE_MISMATCH_')
        if reason not in known and not reason.startswith(prefixes):
            reason = 'UNREADABLE_OR_INVALID_EXPORT'
        print(json.dumps({'status': 'SOURCE_EXPORT_HOLD', 'reason': reason,
                          'physicalCircuitVerified': False, 'currentVerified': False}))
        sys.exit(1)
