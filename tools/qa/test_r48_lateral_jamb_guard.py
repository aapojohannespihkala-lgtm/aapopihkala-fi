"""Synthetic, source-independent regressions for R48 opaque sidewall intrusions."""

import unittest
import numpy as np

from r48_lateral_jamb_guard import clip_rect_area, side_intrusions


def box(x0=0.1, x1=1.1, y=9.0, z0=0.0, z1=2.0):
    return np.array([[x0, y, z0], [x1, y, z1]], dtype=float)


def jamb(x, ya=8.85, yb=9.01, za=0.0, zb=2.0):
    a = np.array([x, ya, za], dtype=float)
    b = np.array([x, yb, za], dtype=float)
    c = np.array([x, yb, zb], dtype=float)
    d = np.array([x, ya, zb], dtype=float)
    return [(111, 222, np.stack((a, b, c))),
            (111, 222, np.stack((a, c, d)))]


class TestLateralJambGuard(unittest.TestCase):
    def test_inherited_jamb_inside_new_window_is_failure(self):
        hits = side_intrusions(box(), jamb(0.5))
        self.assertEqual(len(hits), 2)
        self.assertGreater(sum(h["overlap_yz_m2"] for h in hits), 0.2)

    def test_reversed_winding_same_overlap(self):
        tris = jamb(0.5)
        rev = [(n, m, tri[::-1]) for n, m, tri in tris]
        a = side_intrusions(box(), tris)
        b = side_intrusions(box(), rev)
        self.assertEqual([x["overlap_yz_m2"] for x in a],
                         [x["overlap_yz_m2"] for x in b])

    def test_existing_jamb_at_opening_boundary_passes(self):
        self.assertEqual(side_intrusions(box(), jamb(0.1)), [])
        self.assertEqual(side_intrusions(box(), jamb(1.1)), [])

    def test_jamb_outside_aperture_passes(self):
        self.assertEqual(side_intrusions(box(), jamb(1.3)), [])

    def test_remote_y_wall_not_local_intrusion(self):
        self.assertEqual(side_intrusions(box(), jamb(0.5, 6.0, 6.1)), [])

    def test_low_or_high_wall_not_in_aperture_z(self):
        self.assertEqual(side_intrusions(box(), jamb(0.5, za=3.0, zb=4.0)), [])
        self.assertEqual(side_intrusions(box(), jamb(0.5, za=-3.0, zb=-2.0)), [])

    def test_partial_clip_matches_exact_area(self):
        tri = np.array([[0.0, 0.0], [2.0, 0.0], [0.0, 2.0]])
        self.assertAlmostEqual(clip_rect_area(tri, 0, 1, 0, 1), 1.0, places=7)
        self.assertAlmostEqual(clip_rect_area(tri, 3, 4, 3, 4), 0.0, places=7)

    def test_zero_thickness_or_width_fails_closed(self):
        with self.assertRaises(ValueError):
            side_intrusions(box(x0=1.0, x1=1.0), jamb(0.5))

    def test_very_small_sliver_is_excluded(self):
        self.assertEqual(side_intrusions(box(), jamb(0.5, za=2.0, zb=2.00001)), [])

    def test_nearby_opaque_jamb_positive_even_if_frontal_wall_is_open(self):
        # Frontal opening test sees no Y-constant wall at all. The X-constant
        # old side face must still be detected independently.
        self.assertEqual(len(side_intrusions(box(), jamb(0.5))), 2)


if __name__ == "__main__":
    unittest.main()
