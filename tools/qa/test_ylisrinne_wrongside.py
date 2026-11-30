"""Regression guards for C2 R44 WRONGSIDE double-sided thin-board finding.

Run: python -m unittest discover -s tools/qa -p 'test_ylisrinne_wrongside.py'
"""
import unittest

import numpy as np

from ylisrinne_wrongside import unpaired_inward_faces


def facade_pair(front_y=-1.02, back_y=-1.00, offset=0.0):
    """South facade: outward front normal -Y, inward rear normal +Y."""
    front = np.array([
        [[0, front_y, 0], [1, front_y, 0], [0, front_y, 1]],
        [[1, front_y, 0], [1, front_y, 1], [0, front_y, 1]],
    ], dtype=float)
    back = np.array([
        [[0 + offset, back_y, 0], [0 + offset, back_y, 1],
         [1 + offset, back_y, 0]],
        [[1 + offset, back_y, 0], [0 + offset, back_y, 1],
         [1 + offset, back_y, 1]],
    ], dtype=float)
    return np.concatenate([front, back])


class WrongSideThinSolidTests(unittest.TestCase):
    def test_closed_20mm_panel_backfaces_not_wrongside(self):
        t = facade_pair()
        result = unpaired_inward_faces(t, [0, 0, 1, 1], [1, 1, 0, 0])
        self.assertEqual(result.tolist(), [False, False, False, False])

    def test_single_sided_inward_surface_still_flagged(self):
        t = facade_pair()[2:]
        self.assertEqual(
            unpaired_inward_faces(t, [1, 1], [0, 0]).tolist(),
            [True, True])

    def test_distant_surface_cannot_hide_wrongside(self):
        t = facade_pair(front_y=-1.20)
        self.assertEqual(
            unpaired_inward_faces(t, [0, 0, 1, 1], [1, 1, 0, 0]).tolist(),
            [False, False, True, True])

    def test_wrong_depth_order_cannot_hide_wrongside(self):
        t = facade_pair(front_y=-0.98)
        self.assertEqual(
            unpaired_inward_faces(t, [0, 0, 1, 1], [1, 1, 0, 0]).tolist(),
            [False, False, True, True])

    def test_projected_offset_cannot_hide_wrongside(self):
        t = facade_pair(offset=0.07)
        self.assertEqual(
            unpaired_inward_faces(t, [0, 0, 1, 1], [1, 1, 0, 0]).tolist(),
            [False, False, True, True])

    def test_unmatched_inward_addition_stays_flagged(self):
        t = facade_pair()
        extra = t[2:3].copy()
        extra[:, :, 0] += 3
        t = np.concatenate([t, extra])
        self.assertEqual(
            unpaired_inward_faces(t, [0, 0, 1, 1, 1], [1, 1, 0, 0, 0]).tolist(),
            [False, False, False, False, True])

    def test_shape_guard(self):
        with self.assertRaises(ValueError):
            unpaired_inward_faces(np.zeros((2, 3, 2)), [1, 1], [0, 0])


if __name__ == "__main__":
    unittest.main()
