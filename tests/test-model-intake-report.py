"""Tests for tools/qa/ylisrinne_intake_report.py (CLAUDE-MALLIVASTAANOTTO-AUTO-20261201).

The real receipts R56 -> R57 are replayed: a synthetic GLB is built from the R57 receipt fixture
(same counts, scenes 989-992, pinned nodes) and the report is run with the R56 fixture as base.
The fixture candidate must reproduce the hand-made R57 receipt fixture.
"""
import importlib.util
import json
import struct
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("intake", ROOT / "tools/qa/ylisrinne_intake_report.py")
intake = importlib.util.module_from_spec(spec)
spec.loader.exec_module(intake)

R56 = json.loads((ROOT / "tests/fixtures/private-model-r56-scene-roots.json").read_text(encoding="utf-8"))
R57 = json.loads((ROOT / "tests/fixtures/private-model-r57-scene-roots.json").read_text(encoding="utf-8"))


def gltf_from_fixture(fx, extra_scenes=None):
    c = fx["counts"]
    nodes = [{"name": f"n{i}"} for i in range(c["nodes"])]
    for key, entry in fx["nodes"].items():
        node = {"name": entry["name"]}
        if "mesh" in entry:
            node["mesh"] = entry["mesh"]
        if "extras" in entry:
            node["extras"] = entry["extras"]
        if entry.get("childCount"):
            node["children"] = [0] * entry["childCount"]
        nodes[int(key)] = node
    scenes = [{"name": f"Ylisrinne_OLD__scene{i}", "nodes": [0]} for i in range(c["scenes"])]
    for key, scene in {**(extra_scenes or {}), **fx["scenes"]}.items():
        scenes[int(key)] = {"name": scene["name"], "nodes": list(scene["nodes"])}
    gltf = {"asset": {"version": "2.0", "extras": {**fx["asset"], "note": "synthetic"}},
            "scene": fx["defaultScene"], "scenes": scenes, "nodes": nodes}
    for key in ("meshes", "materials", "accessors", "bufferViews"):
        gltf[key] = [{} for _ in range(c[key])]
    return gltf


def write_glb(path, gltf):
    data = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    data += b" " * ((4 - len(data) % 4) % 4)
    total = 12 + 8 + len(data)
    path.write_bytes(struct.pack("<4sII", b"glTF", 2, total) + struct.pack("<II", len(data), 0x4E4F534A) + data)


class ReplayR57(unittest.TestCase):
    def setUp(self):
        self.gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
        self.report, self.fixture = intake.build(self.gltf, R56)

    def test_fixture_candidate_reproduces_the_r57_receipt(self):
        self.assertEqual(self.fixture["counts"], R57["counts"])
        self.assertEqual(self.fixture["defaultScene"], R57["defaultScene"])
        self.assertEqual(self.fixture["asset"], R57["asset"])
        self.assertEqual(self.fixture["scenes"], R57["scenes"])
        self.assertEqual(set(self.fixture["nodes"]), set(R57["nodes"]))
        for key, entry in R57["nodes"].items():
            self.assertEqual(self.fixture["nodes"][key], entry, key)

    def test_report_names_the_new_scenes_roles_and_root_delta(self):
        self.assertEqual([s["index"] for s in self.report["newScenes"]], [989, 990, 991, 992])
        self.assertEqual([s["role"] for s in self.report["newScenes"]],
                         ["BOTH_NORMAL", "BOTH_SERVICE", "2F_NORMAL", "2F_SERVICE"])
        both = self.report["newScenes"][0]
        self.assertEqual(both["comparedToBaseScene"], 985)
        self.assertEqual([r["node"] for r in both["rootsAdded"]], [15174])
        self.assertEqual(both["rootsRemoved"], [])
        self.assertEqual([r["node"] for r in self.report["newScenes"][2]["rootsAdded"]], [])
        self.assertEqual(self.report["countDelta"]["nodes"], R57["counts"]["nodes"] - R56["counts"]["nodes"])
        self.assertEqual(self.report["baseNodeChanges"], [])
        self.assertEqual(self.report["sceneTokenMismatch"], [])
        self.assertEqual([n["node"] for n in self.report["newNodes"]][-1], 15174)

    def test_renamed_base_node_and_wrong_scene_token_are_reported(self):
        self.gltf["nodes"][15170]["name"] = "something else"
        self.gltf["scenes"][990]["name"] = "Ylisrinne_R57_X_BOTH_SERVICE_WORK_TEST__scene999"
        report, _ = intake.build(self.gltf, R56)
        self.assertEqual([c["node"] for c in report["baseNodeChanges"]], [15170])
        self.assertEqual(report["sceneTokenMismatch"], [{"index": 990, "token": 999}])
        self.assertEqual(len(report["warnings"]), 2)

    def test_without_base_the_last_four_scenes_are_reported(self):
        report, fixture = intake.build(self.gltf, None)
        self.assertEqual([s["index"] for s in report["newScenes"]], [989, 990, 991, 992])
        self.assertEqual(report["newNodes"], [])
        self.assertTrue(report["warnings"])


class CommandLine(unittest.TestCase):
    def test_writes_report_fixture_and_readme(self):
        with tempfile.TemporaryDirectory() as tmp:
            glb = Path(tmp) / "m.glb"
            write_glb(glb, gltf_from_fixture(R57, extra_scenes=R56["scenes"]))
            out = Path(tmp) / "out"
            rc = intake.main([str(glb), str(out), "--sha256", "a" * 64, "--drive-id", "1KX3Pi4XAG9q4CcX0hJKUytYvKkGtlno8",
                              "--name", "Ylisrinne_R57.zip", "--base-fixture",
                              str(ROOT / "tests/fixtures/private-model-r56-scene-roots.json")])
            self.assertEqual(rc, 0)
            report = json.loads((out / "report.json").read_text(encoding="utf-8"))
            self.assertEqual(report["intake"]["size"], glb.stat().st_size)
            self.assertIs(report["intake"]["current"], False)
            self.assertEqual(json.loads((out / "fixture-candidate.json").read_text(encoding="utf-8"))["scenes"],
                             R57["scenes"])
            self.assertIn("989 BOTH_NORMAL", (out / "README.md").read_text(encoding="utf-8"))

    def test_out_of_order_r57_uses_non_future_fixture(self):
        # The scheduled run saw R58 as the newest receipt while fetching R57.
        # It must not report negative counts or claim vanished R57 scenes.
        with tempfile.TemporaryDirectory() as tmp:
            glb = Path(tmp) / "r57.glb"
            write_glb(glb, gltf_from_fixture(R57, extra_scenes=R56["scenes"]))
            out = Path(tmp) / "out"
            rc = intake.main([str(glb), str(out), "--sha256", "a" * 64,
                              "--drive-id", "1KX3Pi4XAG9q4CcX0hJKUytYvKkGtlno8",
                              "--name", "R57.zip",
                              "--base-fixture", str(ROOT / "tests/fixtures/private-model-r58-scene-roots.json")])
            self.assertEqual(rc, 0)
            report = json.loads((out / "report.json").read_text(encoding="utf-8"))
            self.assertEqual(report["intake"]["baseFixture"], "private-model-r56-scene-roots.json")
            self.assertEqual(report["countDelta"]["scenes"], 4)
            self.assertEqual(report["countDelta"]["nodes"], 1)
            self.assertEqual([s["index"] for s in report["newScenes"]], [989, 990, 991, 992])
            self.assertEqual(report["baseNodeChanges"], [])

    def test_equal_scene_count_never_uses_self_as_baseline(self):
        gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
        path = ROOT / "tests/fixtures/private-model-r57-scene-roots.json"
        selected, base = intake.choose_compatible_base(path, gltf)
        self.assertEqual(selected.name, "private-model-r56-scene-roots.json")
        self.assertEqual(base["counts"]["scenes"], 989)

    def test_unrelated_scene_or_node_fixture_is_not_accepted(self):
        gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
        for variant in ("scene_name", "scene_roots", "node_name", "node_mesh"):
            with self.subTest(variant=variant), tempfile.TemporaryDirectory() as tmp:
                fixture = json.loads(json.dumps(R56))
                if variant == "scene_name":
                    fixture["scenes"]["985"]["name"] = "FOREIGN_MODEL"
                elif variant == "scene_roots":
                    fixture["scenes"]["985"]["nodes"][0] = 123
                elif variant == "node_name":
                    key = next(iter(fixture["nodes"]))
                    fixture["nodes"][key]["name"] = "FOREIGN_NODE"
                else:
                    key = next(k for k, v in fixture["nodes"].items() if "mesh" in v)
                    fixture["nodes"][key]["mesh"] = -1
                path = Path(tmp) / "private-model-r56-scene-roots.json"
                path.write_text(json.dumps(fixture), encoding="utf-8")
                with self.assertRaises(intake.IntakeError):
                    intake.choose_compatible_base(path, gltf)

    def test_only_equal_or_future_fixtures_fail_closed(self):
        gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "private-model-r57-scene-roots.json"
            path.write_text(json.dumps(R57), encoding="utf-8")
            with self.assertRaises(intake.IntakeError):
                intake.choose_compatible_base(path, gltf)

    def test_public_repo_is_blocked_before_drive_authentication(self):
        workflow = (ROOT / ".github/workflows/model-intake-report.yml").read_text(encoding="utf-8")
        guard = 'GITHUB_REPOSITORY_VISIBILITY:-'
        self.assertIn(guard, workflow)
        self.assertIn('!= "private"', workflow)
        self.assertLess(workflow.index(guard), workflow.index("Authenticate to Google Drive"))

    def test_rejects_bad_glb_and_bad_identifiers(self):
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.glb"
            bad.write_bytes(b"PK\x03\x04" + b"\0" * 40)
            self.assertEqual(intake.main([str(bad), tmp, "--sha256", "a" * 64, "--drive-id", "1AbCdEfGhIjK",
                                          "--name", "x"]), 1)
            with self.assertRaises(SystemExit):
                intake.main([str(bad), tmp, "--sha256", "nothex", "--drive-id", "1AbCdEfGhIjK", "--name", "x"])
            with self.assertRaises(SystemExit):
                intake.main([str(bad), tmp, "--sha256", "a" * 64, "--drive-id", "../../x", "--name", "x"])


if __name__ == "__main__":
    unittest.main()
