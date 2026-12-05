"""Fail-closed tests for filename __sceneN -> native GLB scene index resolution."""
import importlib.util
import json
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / ".github/scripts/work-test-resolve-scene.py"
spec = importlib.util.spec_from_file_location("work_test_scene_token", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fixture_glb(path, scenes, asset=None):
    gltf = {"asset": {"version": "2.0"} if asset is None else asset, "scenes": scenes}
    chunk = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    chunk += b" " * (-len(chunk) % 4)
    bin_chunk = bytes(4)
    size = 12 + 8 + len(chunk) + 8 + len(bin_chunk)
    path.write_bytes(
        struct.pack("<4sII", b"glTF", 2, size)
        + struct.pack("<II", len(chunk), 0x4E4F534A) + chunk
        + struct.pack("<II", len(bin_chunk), 0x004E4942) + bin_chunk
    )
    return path


class ResolveSceneNameTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path = Path(self.temp.name) / "model.glb"
        fixture_glb(self.path, [
            {"name": "old__scene7", "nodes": [0]},
            {"name": "new__scene123", "nodes": [1]},
            {"name": "latest__scene957", "nodes": [2]},
        ])

    def invoke(self, token):
        return subprocess.run(
            [sys.executable, "-I", str(SCRIPT), str(self.path), token],
            text=True, capture_output=True,
        )

    def test_filename_token_is_not_gltf_index(self):
        self.assertEqual(self.invoke("123").returncode, 0)
        self.assertEqual(self.invoke("123").stdout.strip(), "1")
        self.assertEqual(self.invoke("957").stdout.strip(), "2")
        self.assertEqual(self.invoke("7").stdout.strip(), "0")

    def test_missing_filename_token_fails_closed(self):
        result = self.invoke("2")
        self.assertEqual(result.returncode, 1)
        self.assertIn("found 0", result.stderr)

    def test_duplicate_named_scenes_fail_closed(self):
        fixture_glb(self.path, [
            {"name": "old__scene957", "nodes": [0]},
            {"name": "new__scene957", "nodes": [1]},
        ])
        result = self.invoke("957")
        self.assertEqual(result.returncode, 1)
        self.assertIn("found 2", result.stderr)

    def test_ambiguous_label_in_one_scene_fails_closed(self):
        fixture_glb(self.path, [
            {"name": "bad__scene123__scene957", "nodes": []},
        ])
        self.assertEqual(self.invoke("957").returncode, 1)

    def test_partial_numeric_match_is_rejected(self):
        fixture_glb(self.path, [
            {"name": "extra__scene9570", "nodes": []},
        ])
        self.assertEqual(self.invoke("957").returncode, 1)

    def test_missing_scene_nodes_fails_closed(self):
        fixture_glb(self.path, [{"name": "new__scene957"}])
        self.assertEqual(self.invoke("957").returncode, 1)

    def test_invalid_token_fails_closed(self):
        self.assertEqual(self.invoke("-1").returncode, 1)
        self.assertEqual(self.invoke("957;echo").returncode, 1)
        self.assertEqual(self.invoke("12345").returncode, 1)

    def test_r56_production_source_scene_labels(self):
        # Exact source names/indices from merged PR2426's C80_R56_VIEWS
        # and private-model-r56-scene-roots.json (989 native scenes).
        # The filename __sceneN label must identify one valid source scene,
        # not grant publication, CURRENT, or a scene-index fallback.
        names = {
            985: "Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_BOTH_NORMAL_WORK_TEST_HOST_HOLD__scene985",
            986: "Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_BOTH_SERVICE_WORK_TEST_HOST_HOLD__scene986",
            987: "Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_2F_NORMAL_WORK_TEST_HOST_HOLD__scene987",
            988: "Ylisrinne_R56_ABC_STORAGE_TOP_VISUAL_2F_SERVICE_WORK_TEST_HOST_HOLD__scene988",
        }
        scenes = [{"name": f"historical_{i}", "nodes": []} for i in range(989)]
        for i, name in names.items():
            scenes[i] = {"name": name, "nodes": [i]}
        fixture_glb(self.path, scenes)
        for i in names:
            with self.subTest(label=i):
                result = self.invoke(str(i))
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertEqual(result.stdout.strip(), str(i))
        # Two claims to __scene985 are not safely auto-resolvable.
        scenes[987]["name"] = names[985]
        fixture_glb(self.path, scenes)
        duplicate = self.invoke("985")
        self.assertEqual(duplicate.returncode, 1)
        self.assertIn("found 2", duplicate.stderr)

    def test_invalid_glb_header_fails_closed(self):
        self.path.write_bytes(b"not-a-GLB")
        self.assertEqual(self.invoke("957").returncode, 1)

    def test_invalid_glb_asset_fails_closed(self):
        fixture_glb(self.path, [{"name": "new__scene957", "nodes": []}], asset={"version": "1.0"})
        self.assertEqual(self.invoke("957").returncode, 1)


class WorkflowContractTests(unittest.TestCase):
    def test_auto_and_publish_resolve_same_filename_token(self):
        workflows = Path(__file__).resolve().parents[1] / ".github/workflows"
        auto = (workflows / "auto-publish-work-test.yml").read_text(encoding="utf-8")
        publish = (workflows / "publish-work-test.yml").read_text(encoding="utf-8")
        for source in (auto, publish):
            self.assertIn("work-test-resolve-scene.py", source)
            self.assertIn('"$scene_index" "$model.scene"', source.lower().replace("$MODEL", "$model"))
        # Explicit manual candidates keep the legacy native scene index.
        self.assertIn('if [[ "$CANDIDATE_ID" == auto-* ]]; then', publish)
        self.assertIn('scene_index="$EXTRACT_SCENE"', publish)


if __name__ == "__main__":
    unittest.main()
