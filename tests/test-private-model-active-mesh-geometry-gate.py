"""Synthetic-only targeted GLB active mesh geometry checks. Private ZIP is optional."""
import importlib.util
import json
import os
from pathlib import Path
import struct
import unittest
import hashlib
import zipfile

SCRIPT = Path(__file__).resolve().parents[1] / '.github/scripts/private-model-active-mesh-geometry-gate.py'
spec = importlib.util.spec_from_file_location('r36_active_geometry', SCRIPT)
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)


def fixture(*, collapsed=False, active=True):
    xyz = [(1., 0., 0.), (0., 1., 0.), (0., 0., 0.)]
    if collapsed:
        xyz = [(2., 2., 2.)] * 3
    raw = b''.join(struct.pack('<fff', *v) for v in xyz) + struct.pack('<HHH', 0, 1, 2)
    raw += b'\x00' * (-len(raw) % 4)
    doc = {
        'asset': {'version': '2.0'}, 'buffers': [{'byteLength': len(raw)}],
        'bufferViews': [{'buffer': 0, 'byteOffset': 0, 'byteLength': 36},
                        {'buffer': 0, 'byteOffset': 36, 'byteLength': 6}],
        'accessors': [{'bufferView': 0, 'componentType': 5126, 'count': 3, 'type': 'VEC3'},
                      {'bufferView': 1, 'componentType': 5123, 'count': 3, 'type': 'SCALAR'}],
        'meshes': [{'primitives': [{'attributes': {'POSITION': 0}, 'indices': 1}]}],
        'nodes': [{'children': [1] if active else []}, {'mesh': 0}],
        'scenes': [{'nodes': [0]}],
    }
    js = json.dumps(doc, separators=(',', ':')).encode('utf-8')
    js += b' ' * (-len(js) % 4)
    total = 20 + len(js) + 8 + len(raw)
    return (struct.pack('<4sII', b'glTF', 2, total) +
            struct.pack('<I4s', len(js), b'JSON') + js +
            struct.pack('<I4s', len(raw), b'BIN\x00') + raw)


class ActiveMeshTests(unittest.TestCase):
    def test_valid_triangle_is_source_geometry_only(self):
        result = gate.inspect(fixture(), 0, [1])
        self.assertEqual(result['meshes'][0]['zeroArea'], 0)
        self.assertEqual(result['physicalHost'], 'NOT_VERIFIED')
        self.assertIs(result['current'], False)

    def test_collapsed_active_mesh_fails_closed(self):
        with self.assertRaisesRegex(gate.GeometryHold, 'ALL_TRIANGLES_DEGENERATE_NODE_1'):
            gate.inspect(fixture(collapsed=True), 0, [1])

    def test_inactive_node_is_not_mislabelled_active(self):
        with self.assertRaisesRegex(gate.GeometryHold, 'NODE_NOT_ACTIVE_1'):
            gate.inspect(fixture(active=False), 0, [1])

    def test_malformed_glb_and_buffer_view_fail_closed(self):
        valid = fixture()
        for bad in (valid[:-4], b'NOPE' + valid[4:]):
            with self.assertRaises(gate.GeometryHold):
                gate.inspect(bad, 0, [1])
        broken = bytearray(valid)
        bin_offset = 20 + struct.unpack_from('<I', valid, 12)[0]
        broken[bin_offset + 4:bin_offset + 8] = b'NOPE'
        with self.assertRaises(gate.GeometryHold):
            gate.inspect(broken, 0, [1])

    @unittest.skipUnless(os.environ.get('R36_SOURCE_ZIP'), 'trusted original R36 ZIP unavailable')
    def test_exact_r36_known_v50_collapsed_nodes_opt_in(self):
        original = Path(os.environ['R36_SOURCE_ZIP']).read_bytes()
        self.assertEqual(hashlib.sha256(original).hexdigest(),
                         'd271bc46ce5b3a98e40fb08a2cc69952de0109b1472c94140315b6c2769580d3')
        with zipfile.ZipFile(os.environ['R36_SOURCE_ZIP']) as archive:
            files = [n for n in archive.namelist() if n.lower().endswith('.glb')]
            self.assertEqual(len(files), 1)
            glb = archive.read(files[0])
        self.assertEqual(hashlib.sha256(glb).hexdigest(),
                         '71bb9b73a96a2fee0003f3e54e845024d25cfdf0d69371e79be06aadf223b264')
        # This is an expected diagnostic, NOT a PASS for the underlying geometry.
        for node in (9394, 9395, 9396):
            with self.subTest(node=node), self.assertRaisesRegex(
                    gate.GeometryHold, f'ALL_TRIANGLES_DEGENERATE_NODE_{node}'):
                gate.inspect(glb, 909, [node])


if __name__ == '__main__':
    unittest.main()
