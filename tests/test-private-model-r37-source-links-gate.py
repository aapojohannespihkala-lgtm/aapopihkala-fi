"""Fail-closed synthetic R37 scene/sourceLinks gate tests (no private ZIP in GitHub)."""
import importlib.util
import json
import os
import struct
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / '.github/scripts/private-model-r37-source-links-gate.py'
spec = importlib.util.spec_from_file_location('r37_gate', SCRIPT)
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)

def fixture():
    nodes = [{} for _ in range(14269)]
    groups = [(list(range(0, 31)), 14267, '1F'), (list(range(31, 41)), 14268, '2F')]
    for children, root, floor in groups:
        nodes[root] = {'children': children, 'extras': {'sourceLinks': []}}
        for c in children:
            nodes[c] = {'mesh': c, 'extras': {
                'part': floor, 'stage': 'WORK_TEST_HOST_HOLD',
                'current': False, 'asBuilt': False,
                'sourceLinks': [{'docId': doc, 'role': 'PLAN', 'supports': 'source'}
                                for doc in sorted(gate.SOURCES)],
            }}
    scenes = [{'name': f'legacy_{i}', 'nodes': []} for i in range(917)]
    for si in gate.SCENES:
        scenes[si] = {'name': f'R37_TEST__scene{si}', 'nodes': [14267, 14268] if si < 915 else [14268]}
    return {'asset': {'version': '2.0'}, 'buffers': [{'byteLength': 16}],
            'bufferViews': [{'buffer': 0, 'byteOffset': 4, 'byteLength': 8}],
            'nodes': nodes, 'scenes': scenes}

def to_glb(gltf):
    payload = json.dumps(gltf, separators=(',', ':')).encode()
    payload += b' ' * (-len(payload) % 4)
    binary = b'\x00' * 16
    total = 20 + len(payload) + 8 + len(binary)
    return (struct.pack('<4sII', b'glTF', 2, total) +
            struct.pack('<I4s', len(payload), b'JSON') + payload +
            struct.pack('<I4s', len(binary), b'BIN\x00') + binary)

class R37SourceLinksTests(unittest.TestCase):
    def test_41_child_groups_164_links_and_four_scenes(self):
        out = gate.verify_gltf(to_glb(fixture()))
        self.assertEqual((out['groupNodes'], out['sourceLinks'], out['sourceIds']), (41, 164, 4))
        self.assertEqual(out['r2ProtectedPutReadback'], 'NOT_VERIFIED')
        self.assertIs(out['current'], False)

    def test_root_only_links_never_replace_child_proof(self):
        obj = fixture()
        obj['nodes'][14267]['extras']['sourceLinks'] = [dict(docId='wrong')]
        with self.assertRaises(gate.R37SourceError):
            gate.verify_gltf(to_glb(obj))
        obj = fixture()
        obj['nodes'][0]['extras']['sourceLinks'].clear()
        with self.assertRaises(gate.R37SourceError):
            gate.verify_gltf(to_glb(obj))

    def test_reject_wrong_scene_floor_or_current(self):
        for mutate in ('scene', 'floor', 'current'):
            obj = fixture()
            if mutate == 'scene':
                obj['scenes'][915]['nodes'].append(14267)
            elif mutate == 'floor':
                obj['nodes'][31]['extras']['part'] = '1F'
            else:
                obj['nodes'][31]['extras']['current'] = True
            with self.subTest(mutate=mutate), self.assertRaises(gate.R37SourceError):
                gate.verify_gltf(to_glb(obj))

    def test_glb_bin_chunk_integrity_fails_closed(self):
        good = to_glb(fixture())
        self.assertEqual(gate.verify_gltf(good)['groupNodes'], 41)
        bin_start = 20 + struct.unpack_from('<I', good, 12)[0]
        bad_type = bytearray(good)
        bad_type[bin_start + 4:bin_start + 8] = b'BAD!'
        truncated = bytearray(good[:-4])
        struct.pack_into('<I', truncated, 8, len(truncated))
        missing = bytearray(good[:bin_start])
        struct.pack_into('<I', missing, 8, len(missing))
        bogus_length = bytearray(good)
        struct.pack_into('<I', bogus_length, bin_start, 20)
        for label, blob in [('type', bad_type), ('truncated', truncated),
                            ('missing', missing), ('length', bogus_length)]:
            with self.subTest(label=label), self.assertRaises(gate.R37SourceError):
                gate.verify_gltf(blob)

    def test_glb_buffer_and_view_bounds_fail_closed(self):
        for label in ('declared_length', 'wrong_buffer', 'out_of_bounds'):
            obj = fixture()
            if label == 'declared_length':
                obj['buffers'][0]['byteLength'] = 32
            elif label == 'wrong_buffer':
                obj['bufferViews'][0]['buffer'] = 1
            else:
                obj['bufferViews'][0]['byteOffset'] = 12
                obj['bufferViews'][0]['byteLength'] = 8
            with self.subTest(label=label), self.assertRaises(gate.R37SourceError):
                gate.verify_gltf(to_glb(obj))

    def test_bad_header_fails_closed(self):
        bad = bytearray(to_glb(fixture()))
        bad[0:4] = b'FAKE'
        with self.assertRaises(gate.R37SourceError):
            gate.verify_gltf(bad)

    @unittest.skipUnless(os.environ.get('R37_SOURCE_ZIP'), 'private original ZIP supplied only by trusted runner')
    def test_original_zip_sha_glb_and_scene_gate_opt_in(self):
        result = gate.verify_zip(os.environ['R37_SOURCE_ZIP'])
        self.assertEqual(result['glbSha256'], gate.GLB_SHA)
        self.assertEqual(result['sourceLinks'], 164)

if __name__ == '__main__':
    unittest.main()
