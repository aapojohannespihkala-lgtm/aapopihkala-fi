"""Tests for tools/qa/ylisrinne_intake_report.py (CLAUDE-MALLIVASTAANOTTO-AUTO-20261201).

The real receipts R56 -> R57 are replayed: a synthetic GLB is built from the R57 receipt fixture
(same counts, scenes 989-992, pinned nodes) and the report is run with the R56 fixture as base.
The fixture candidate must reproduce the hand-made R57 receipt fixture.
"""
import copy
import importlib.util
import hashlib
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
R58 = json.loads((ROOT / "tests/fixtures/private-model-r58-scene-roots.json").read_text(encoding="utf-8"))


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


def strict_test_fixture(fixture, gltf):
    """Synthetic unit test only. Never infer real receipt child IDs from childCount."""
    pinned = copy.deepcopy(fixture)
    for key, entry in pinned["nodes"].items():
        index = int(key)
        # A future fixture has nodes beyond the synthetic candidate; it is never eligible.
        entry["children"] = (list(gltf["nodes"][index].get("children") or [])
                             if index < len(gltf["nodes"]) else [])
    return pinned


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
            for field, value in entry.items():
                self.assertEqual(self.fixture["nodes"][key][field], value, (key, field))
            self.assertEqual(self.fixture["nodes"][key]["children"],
                             self.gltf["nodes"][int(key)].get("children") or [])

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



class BaselineSelection(unittest.TestCase):
    def fixtures(self, folder, gltf=None):
        for version, fx in ((56, R56), (57, R57), (58, R58)):
            pinned = strict_test_fixture(fx, gltf) if gltf is not None else fx
            (folder / f"private-model-r{version}-scene-roots.json").write_text(
                json.dumps(pinned), encoding="utf-8")

    def test_r57_selects_r56_even_when_r58_fixture_exists(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
            self.fixtures(folder, gltf)
            path, fixture = intake.select_base_fixture(gltf, folder)
            self.assertEqual(path.name, "private-model-r56-scene-roots.json")
            self.assertEqual(fixture["counts"]["scenes"], 989)
            report, _ = intake.build(gltf, fixture)
            self.assertEqual([s["index"] for s in report["newScenes"]], [989, 990, 991, 992])
            self.assertEqual(report["countDelta"]["scenes"], 4)

    def test_r58_selects_r57_by_pinned_scene_and_node_prefix(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            gltf = gltf_from_fixture(R58, extra_scenes={**R56["scenes"], **R57["scenes"]})
            self.fixtures(folder, gltf)
            path, fixture = intake.select_base_fixture(gltf, folder)
            self.assertEqual(path.name, "private-model-r57-scene-roots.json")
            report, _ = intake.build(gltf, fixture)
            self.assertEqual([s["index"] for s in report["newScenes"]], [993, 994, 995, 996])

    def test_changed_parent_scene_fails_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
            self.fixtures(folder, gltf)
            gltf["scenes"][988]["name"] = "tampered parent"
            with self.assertRaises(intake.IntakeError):
                intake.select_base_fixture(gltf, folder)

    def test_same_generation_ambiguous_parent_fails_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
            self.fixtures(folder, gltf)
            (folder / "private-model-r55-scene-roots.json").write_text(
                json.dumps(strict_test_fixture(R56, gltf)), encoding="utf-8")
            with self.assertRaises(intake.IntakeError):
                intake.select_base_fixture(gltf, folder)


    def test_legacy_child_count_only_fixture_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            self.fixtures(folder)  # Actual historical receipts have no child-ID pins.
            gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
            with self.assertRaises(intake.IntakeError):
                intake.select_base_fixture(gltf, folder)

    def test_same_child_count_but_swapped_ids_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
            gltf["nodes"][15170]["children"] = [1, 2, 3]  # Synthetic, not source evidence
            self.fixtures(folder, gltf)
            self.assertEqual(intake.select_base_fixture(gltf, folder)[0].name,
                             "private-model-r56-scene-roots.json")
            gltf["nodes"][15170]["children"] = [2, 1, 3]
            with self.assertRaises(intake.IntakeError):
                intake.select_base_fixture(gltf, folder)

    def test_leaf_to_parent_change_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
            self.fixtures(folder, gltf)
            leaf = next(int(i) for i, e in R56["nodes"].items() if not e.get("childCount"))
            gltf["nodes"][leaf]["children"] = [0]
            with self.assertRaises(intake.IntakeError):
                intake.select_base_fixture(gltf, folder)


class CommandLine(unittest.TestCase):
    def test_writes_report_fixture_and_readme(self):
        with tempfile.TemporaryDirectory() as tmp:
            glb = Path(tmp) / "m.glb"
            gltf = gltf_from_fixture(R57, extra_scenes=R56["scenes"])
            write_glb(glb, gltf)
            strict_base = Path(tmp) / "strict-r56.json"
            strict_base.write_text(json.dumps(strict_test_fixture(R56, gltf)), encoding="utf-8")
            out = Path(tmp) / "out"
            rc = intake.main([str(glb), str(out), "--sha256", hashlib.sha256(glb.read_bytes()).hexdigest(), "--drive-id", "1KX3Pi4XAG9q4CcX0hJKUytYvKkGtlno8",
                              "--name", "Ylisrinne_R57.zip", "--base-fixture",
                              str(strict_base)])
            self.assertEqual(rc, 0)
            report = json.loads((out / "report.json").read_text(encoding="utf-8"))
            self.assertEqual(report["intake"]["size"], glb.stat().st_size)
            self.assertIs(report["intake"]["current"], False)
            self.assertEqual(json.loads((out / "fixture-candidate.json").read_text(encoding="utf-8"))["scenes"],
                             R57["scenes"])
            self.assertIn("989 BOTH_NORMAL", (out / "README.md").read_text(encoding="utf-8"))

    def test_direct_legacy_base_is_rejected_before_receipt(self):
        with tempfile.TemporaryDirectory() as tmp:
            glb = Path(tmp) / "m.glb"
            out = Path(tmp) / "out"
            write_glb(glb, gltf_from_fixture(R57, extra_scenes=R56["scenes"]))
            rc = intake.main([str(glb), str(out), "--sha256", hashlib.sha256(glb.read_bytes()).hexdigest(),
                              "--drive-id", "1KX3Pi4XAG9q4CcX0hJKUytYvKkGtlno8",
                              "--name", "R57.glb", "--base-fixture",
                              str(ROOT / "tests/fixtures/private-model-r56-scene-roots.json")])
            self.assertEqual(rc, 1)
            self.assertFalse(out.exists())

    def test_rejects_wrong_glb_sha_before_creating_receipt(self):
        with tempfile.TemporaryDirectory() as tmp:
            glb = Path(tmp) / "m.glb"
            out = Path(tmp) / "out"
            write_glb(glb, gltf_from_fixture(R57, extra_scenes=R56["scenes"]))
            good = hashlib.sha256(glb.read_bytes()).hexdigest()
            wrong = "0" * 64 if good != "0" * 64 else "f" * 64
            rc = intake.main([str(glb), str(out), "--sha256", wrong,
                              "--drive-id", "1KX3Pi4XAG9q4CcX0hJKUytYvKkGtlno8", "--name", "R57.glb"])
            self.assertEqual(rc, 1)
            self.assertFalse(out.exists(), "invalid SHA must not create even a draft receipt")

    def test_private_guard_and_manual_queue_bounds(self):
        workflow = (ROOT / ".github/workflows/model-intake-report.yml").read_text(encoding="utf-8")
        guard = 'GITHUB_REPOSITORY_VISIBILITY:-'
        self.assertIn(guard, workflow)
        self.assertIn('!= "private"', workflow)
        self.assertLess(workflow.index(guard), workflow.index("Authenticate to Google Drive"))
        for token in ('mimeType,parents,trashed,createdTime', 'manual intake rejected: file is outside the intake queue', 'manual intake rejected: only queue GLB/ZIP files are eligible'):
            self.assertIn(token, workflow)
        self.assertNotIn('git push --quiet --force', workflow)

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
