"""Synthetic tests for the CLI QA's topology-aware thin-cladding suppression.

The QA script loads a private GLB at module import time. Extract ONLY its
function AST so tests never open a private file or create false source data.
"""
import ast
from collections import defaultdict
from pathlib import Path
import unittest

import numpy as np


SCRIPT = Path(__file__).resolve().parents[2] / "tools" / "qa" / "ylisrinne_model_qa.py"
TREE = ast.parse(SCRIPT.read_text(encoding="utf-8"), filename=str(SCRIPT))
FUNC = next(n for n in TREE.body if isinstance(n, ast.FunctionDef)
            and n.name == "paired_thin_backfaces")
NAMESPACE = {"np": np, "defaultdict": defaultdict}
exec(compile(ast.Module(body=[FUNC], type_ignores=[]), str(SCRIPT), "exec"), NAMESPACE)
paired_thin_backfaces = NAMESPACE["paired_thin_backfaces"]


def triangles_of_box(x0, x1):
    vertices = np.array([(x, y, z) for z in (0, 1)
                         for y in (0, 1) for x in (x0, x1)], dtype=float)
    faces = ((0, 2, 6, 4), (1, 5, 7, 3), (0, 4, 5, 1),
             (2, 3, 7, 6), (0, 1, 3, 2), (4, 6, 7, 5))
    return np.array([vertices[[f[0], f[1], f[2]]] for f in faces]
                    + [vertices[[f[0], f[2], f[3]]] for f in faces])


def pairing(triangles):
    n = np.cross(triangles[:, 1] - triangles[:, 0],
                 triangles[:, 2] - triangles[:, 0])
    area2 = np.linalg.norm(n, axis=1)
    return paired_thin_backfaces(triangles, n, area2, n[:, 0] > 0)


class ThinSidingTopologyTests(unittest.TestCase):
    def test_closed_14mm_slat_has_real_backface(self):
        self.assertEqual(int(pairing(triangles_of_box(0, .014)).sum()), 2)

    def test_closed_quad_with_opposite_face_diagonals(self):
        # The two faces of a closed slab need not use the same diagonal.
        triangles = triangles_of_box(0, .014)
        vertices = np.array([(x, y, z) for z in (0, 1)
                             for y in (0, 1) for x in (0, .014)], dtype=float)
        # Re-triangulate the x-normal quad without changing its orientation.
        face = (0, 2, 6, 4)
        triangles[0] = vertices[[face[1], face[2], face[3]]]
        triangles[6] = vertices[[face[1], face[3], face[0]]]
        self.assertEqual(int(pairing(triangles).sum()), 2)

    def test_unconnected_projected_sheets_not_suppressed(self):
        # Same projected triangle, reversed horizontal normal, 14 mm apart.
        triangles = np.array([[[0, 0, 0], [0, 1, 0], [0, 0, 1]],
                              [[.014, 0, 0], [.014, 0, 1], [.014, 1, 0]]])
        self.assertFalse(pairing(triangles).any())

    def test_missing_side_face_is_not_closed(self):
        self.assertFalse(pairing(triangles_of_box(0, .014)[:-1]).any())

    def test_60mm_wall_is_not_a_thin_panel(self):
        self.assertFalse(pairing(triangles_of_box(0, .06)).any())

    def test_two_independent_closed_slats_pair_within_each_only(self):
        two = np.concatenate((triangles_of_box(0, .014),
                              triangles_of_box(.028, .042)))
        self.assertEqual(int(pairing(two).sum()), 4)

    def test_no_inward_face(self):
        t = triangles_of_box(0, .014)
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        a = np.linalg.norm(n, axis=1)
        self.assertFalse(paired_thin_backfaces(t, n, a,
                                                np.zeros(len(t), dtype=bool)).any())


if __name__ == "__main__":
    unittest.main()
