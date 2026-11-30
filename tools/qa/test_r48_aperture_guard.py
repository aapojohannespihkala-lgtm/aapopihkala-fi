"""Pure geometry regressions for r48_aperture_guard (no GLB fixture needed)."""
import unittest
import numpy as np
from r48_aperture_guard import in_tri_2d, sample_coverage, to_g1


def rect(x0, x1, z0, z1, y=0.0):
    p = lambda x, z: np.array([x, y, z], dtype=float)
    a, b, c, d = p(x0, z0), p(x1, z0), p(x1, z1), p(x0, z1)
    return [np.stack((a, b, c)), np.stack((a, c, d))]


def target(x0=0.5, x1=1.5, y=0.0, z0=0.5, z1=1.5):
    return np.array([[x0, y, z0], [x1, y, z1]])


class TestApertureGuard(unittest.TestCase):
    def test_winding_invariant(self):
        a = rect(0, 2, 0, 2)[0]
        self.assertTrue(in_tri_2d(1.5, 0.5, a))
        self.assertTrue(in_tri_2d(1.5, 0.5, a[::-1]))
        self.assertFalse(in_tri_2d(2.5, 0.5, a))

    def test_south_front_blocking(self):
        r = sample_coverage(target(y=0.108), rect(0, 2, 0, 2), "S")
        self.assertEqual(r["opaque_front"], 25)
        self.assertEqual(r["blocked_or_backed"], 25)

    def test_north_glass_backing(self):
        r = sample_coverage(target(y=9.023), rect(0, 2, 0, 2, 9.010), "N")
        self.assertEqual(r["opaque_near_backing"], 25)
        self.assertEqual(r["opaque_front"], 0)

    def test_coplanar_door(self):
        r = sample_coverage(target(y=9.010), rect(0, 2, 0, 2, 9.010), "N")
        self.assertEqual(r["opaque_coplanar"], 25)

    def test_cut_opening_pass(self):
        walls = (rect(0, 0.4, 0, 2) + rect(1.6, 2, 0, 2)
                 + rect(0.4, 1.6, 0, 0.4) + rect(0.4, 1.6, 1.6, 2))
        r = sample_coverage(target(y=0.108), walls, "S")
        self.assertEqual(r["blocked_or_backed"], 0)
        self.assertEqual(r["samples"], 25)

    def test_remote_opaque_wall_not_local_block(self):
        r = sample_coverage(target(y=9.023), rect(0, 2, 0, 2, 8.0), "N")
        self.assertEqual(r["blocked_or_backed"], 0)

    def test_glb_to_g1_orientation(self):
        g = to_g1(np.array([[2.0, 3.0, -4.0]]))
        np.testing.assert_array_equal(g, [[2.0, 4.0, 3.0]])

    def test_fail_closed_on_zero_width_aperture(self):
        with self.assertRaises(ValueError):
            sample_coverage(target(x1=0.5), rect(0, 2, 0, 2), "S")


if __name__ == "__main__":
    unittest.main()
