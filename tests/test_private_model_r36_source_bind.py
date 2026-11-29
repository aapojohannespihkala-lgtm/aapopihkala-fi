"""R36 raw source-export regression, with synthetic ZIP fixtures and fail-closed gates."""
from io import BytesIO
import hashlib
import json
from pathlib import Path
import sys
import unittest
from zipfile import ZipFile, ZIP_DEFLATED

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / ".github" / "scripts"))
from private_model_r36_source_bind import export_inventory

def synthetic_zip(devices=None, routes=None):
    if devices is None:
        devices = "GROUPS = {'13.2': ('APK',), '13.3': ('UUNI',)}\nDEVICES = [('13.2', 14084, 'APK'), ('13.3', 13247, 'UUNI')]\n"
    if routes is None:
        routes = '{"paths":{"13.2":[[[0,0,0],[1,0,0]]],"13.3":[[[1,0,0],[1,1,0]]]}}'
    f = BytesIO()
    with ZipFile(f, "w", ZIP_DEFLATED) as z:
        z.writestr("SOURCE/devices.py", devices)
        z.writestr("QA/routes.json", routes)
    return f.getvalue()

def extract(raw):
    return export_inventory(raw, expected_zip_sha256=hashlib.sha256(raw).hexdigest(),
                            expected_devices_sha256=None, expected_routes_sha256=None)

class SourceBindingTest(unittest.TestCase):
    def test_adjacent_circuits_do_not_silently_fill_missing_131(self):
        result = extract(synthetic_zip())
        self.assertEqual(result["summary"], {"groups": 2, "devices": 2, "routes": 2})
        self.assertEqual(result["rk131"], {"circuit": "13.1", "groups": 0,
                         "devices": 0, "routes": 0, "status": "R36_MODEL_SOURCE_GAP"})
        self.assertFalse(result["panelSourceVerified"])
        self.assertFalse(result["currentVerified"])

    def test_even_populated_circuit_is_not_a_physical_host(self):
        data = synthetic_zip(
            "GROUPS = {'13.1': ('OUTLET',)}\nDEVICES = [('13.1', 7, 'test')]\n",
            '{"paths":{"13.1":[[[0,0,0],[1,0,0]]]}}')
        result = extract(data)
        self.assertEqual(result["rk131"]["status"], "REASSESS_SOURCE")
        self.assertEqual(tuple(result["rk131"][k] for k in ("groups", "devices", "routes")), (1,1,1))
        self.assertFalse(result["currentVerified"])
        self.assertFalse(result["panelSourceVerified"])

    def test_unpinned_zip_fails_closed(self):
        with self.assertRaisesRegex(ValueError, "R36_ZIP_SHA_MISMATCH"):
            export_inventory(synthetic_zip())

    def test_source_structure_errors_fail_closed(self):
        with self.assertRaisesRegex(ValueError, "DUPLICATE_SOURCE_ASSIGNMENT"):
            extract(synthetic_zip("GROUPS = {}\nGROUPS = {}\nDEVICES = []\n"))
        with self.assertRaisesRegex(ValueError, "MISSING_OR_INVALID_R36_PATHS"):
            extract(synthetic_zip(routes='{"routes":{"13.2":[]}}'))
        with self.assertRaisesRegex(ValueError, "DUPLICATE_ROUTE_KEY"):
            extract(synthetic_zip(routes='{"paths":{"13.2":[],"13.2":[]}}'))

if __name__ == "__main__":
    unittest.main()
