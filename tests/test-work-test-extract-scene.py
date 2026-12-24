"""Tests for publishing one glTF scene as the only/default scene of a GLB."""
import importlib.util
import json
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1] / ".github/scripts"
spec = importlib.util.spec_from_file_location("extract_scene", SCRIPTS / "work-test-extract-scene.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def make_glb(extra=None):
    # Two triangles' positions + indices; scene 0 uses node 0, scene 1 uses node 1 -> child 2.
    positions = struct.pack("<9f", 0, 0, 0, 1, 0, 0, 0, 1, 0)
    other = struct.pack("<9f", 5, 5, 5, 6, 5, 5, 5, 6, 5)
    indices = struct.pack("<3H", 0, 1, 2) + b"\0\0"
    binary = positions + other + indices
    gltf = {
        "asset": {"version": "2.0"},
        "scene": 0,
        "scenes": [{"name": "old", "nodes": [0]}, {"name": "latest", "nodes": [1]}],
        "nodes": [
            {"name": "unused", "mesh": 0},
            {"name": "root", "translation": [1, 2, 3], "children": [2]},
            {"name": "leaf", "mesh": 1},
        ],
        "meshes": [
            {"primitives": [{"attributes": {"POSITION": 0}, "indices": 2, "material": 0}]},
            {"primitives": [{"attributes": {"POSITION": 1}, "indices": 2, "material": 1}]},
        ],
        "materials": [{"name": "a"}, {"name": "b", "doubleSided": True}],
        "accessors": [
            {"bufferView": 0, "componentType": 5126, "count": 3, "type": "VEC3", "min": [0, 0, 0], "max": [1, 1, 0]},
            {"bufferView": 1, "componentType": 5126, "count": 3, "type": "VEC3", "min": [5, 5, 5], "max": [6, 6, 5]},
            {"bufferView": 2, "componentType": 5123, "count": 3, "type": "SCALAR"},
        ],
        "bufferViews": [
            {"buffer": 0, "byteOffset": 0, "byteLength": 36},
            {"buffer": 0, "byteOffset": 36, "byteLength": 36},
            {"buffer": 0, "byteOffset": 72, "byteLength": 6},
        ],
        "buffers": [{"byteLength": len(binary)}],
    }
    if extra:
        gltf.update(extra)
    return gltf, binary


class ExtractSceneTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.src = self.root / "src.glb"
        module.write_glb(self.src, *make_glb())

    def extract(self, name="out.glb", scene=1):
        out = self.root / name
        module.main(str(self.src), scene, str(out))
        return out

    def test_selected_scene_becomes_only_default_scene(self):
        g, _ = module.read_glb(self.extract())
        self.assertEqual(g["scene"], 0)
        self.assertEqual([s["name"] for s in g["scenes"]], ["latest"])
        self.assertEqual([n["name"] for n in g["nodes"]], ["root", "leaf"])
        self.assertEqual([m["name"] for m in g["materials"]], ["b"])
        self.assertEqual(len(g["accessors"]), 2)

    def test_output_is_byte_deterministic(self):
        self.assertEqual(self.extract("a.glb").read_bytes(), self.extract("b.glb").read_bytes())

    def test_verifier_accepts_extraction_and_rejects_wrong_scene(self):
        out = self.extract()
        verify = [sys.executable, "-I", str(SCRIPTS / "work-test-verify-scene-equal.py"), str(self.src)]
        ok = subprocess.run(verify + ["1", str(out)], capture_output=True, text=True)
        self.assertEqual(ok.returncode, 0, ok.stdout + ok.stderr)
        bad = subprocess.run(verify + ["0", str(out)], capture_output=True, text=True)
        self.assertEqual(bad.returncode, 1, bad.stdout + bad.stderr)

    def textured_source(self):
        # A tiny embedded PNG-style byte payload exercises byte-copy and the
        # source/extracted image parity gate without a private source GLB.
        image_bytes = __import__("base64").b64decode(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/rN8AAAAASUVORK5CYII="
        )
        g, b = make_glb()
        g["bufferViews"].append({"buffer": 0, "byteOffset": len(b), "byteLength": len(image_bytes)})
        g["images"] = [{"name": "texture", "mimeType": "image/png", "bufferView": 3}]
        g["samplers"] = [{"magFilter": 9729, "minFilter": 9729}]
        g["textures"] = [{"source": 0, "sampler": 0}]
        g["materials"][1]["pbrMetallicRoughness"] = {"baseColorTexture": {"index": 0}}
        g["materials"][1]["extensions"] = {"KHR_materials_unlit": {}}
        g["extensionsUsed"] = ["KHR_materials_unlit"]
        g["buffers"][0]["byteLength"] = len(b) + len(image_bytes)
        module.write_glb(self.src, g, b + image_bytes)
        return image_bytes

    def morphed_source(self):
        g, b = make_glb()
        delta = struct.pack("<9f", 0.125, 0, 0, 0, 0.25, 0, 0, 0, 0.375)
        g["bufferViews"].append({"buffer": 0, "byteOffset": len(b), "byteLength": len(delta)})
        index = len(g["accessors"])
        g["accessors"].append({"bufferView": len(g["bufferViews"]) - 1,
                               "componentType": 5126, "count": 3, "type": "VEC3"})
        g["meshes"][1]["primitives"][0]["targets"] = [{"POSITION": index}]
        g["meshes"][1]["weights"] = [0.35]
        g["nodes"][2]["weights"] = [0.5]
        g["buffers"][0]["byteLength"] = len(b) + len(delta)
        module.write_glb(self.src, g, b + delta)

    def verify_morphed(self, output):
        return subprocess.run(
            [sys.executable, "-I", str(SCRIPTS / "work-test-verify-scene-equal.py"),
             str(self.src), "1", str(output)],
            capture_output=True, text=True,
        )

    def test_verifier_rejects_changed_morph_target_buffer_bytes(self):
        self.morphed_source()
        output = self.extract()
        good = self.verify_morphed(output)
        self.assertEqual(good.returncode, 0, good.stdout + good.stderr)
        out_g, binary = module.read_glb(output)
        target = out_g["meshes"][0]["primitives"][0]["targets"][0]["POSITION"]
        acc = out_g["accessors"][target]
        view = out_g["bufferViews"][acc["bufferView"]]
        start = view["byteOffset"] + acc.get("byteOffset", 0)
        changed = bytearray(binary)
        changed[start:start + 4] = struct.pack("<f", 3.5)
        module.write_glb(output, out_g, bytes(changed))
        bad = self.verify_morphed(output)
        self.assertNotEqual(bad.returncode, 0, bad.stdout + bad.stderr)

    def test_verifier_rejects_changed_morph_weights(self):
        self.morphed_source()
        for change in ("mesh", "node"):
            output = self.extract(f"morph-{change}.glb")
            good = self.verify_morphed(output)
            self.assertEqual(good.returncode, 0, good.stdout + good.stderr)
            out_g, binary = module.read_glb(output)
            if change == "mesh":
                out_g["meshes"][0]["weights"] = [0.75]
            else:
                out_g["nodes"][1]["weights"] = [0.85]
            module.write_glb(output, out_g, binary)
            bad = self.verify_morphed(output)
            self.assertNotEqual(bad.returncode, 0, bad.stdout + bad.stderr)

    def test_embedded_texture_survives_scene_extract_byte_exact(self):
        original_image = self.textured_source()
        output = self.extract()
        g, binary = module.read_glb(output)
        self.assertEqual(len(g["scenes"]), 1)
        self.assertEqual(g["materials"][0]["pbrMetallicRoughness"]["baseColorTexture"]["index"], 0)
        self.assertEqual(g["textures"], [{"source": 0, "sampler": 0}])
        self.assertEqual(g["images"][0]["name"], "texture")
        view = g["bufferViews"][g["images"][0]["bufferView"]]
        start = view["byteOffset"]
        self.assertEqual(binary[start:start + view["byteLength"]], original_image)
        self.assertEqual(output.read_bytes(), self.extract("repeat.glb").read_bytes())
        verify = [sys.executable, "-I", str(SCRIPTS / "work-test-verify-scene-equal.py"),
                  str(self.src), "1", str(output)]
        match = subprocess.run(verify, capture_output=True, text=True)
        self.assertEqual(match.returncode, 0, match.stdout + match.stderr)

    def test_scene_verifier_rejects_changed_embedded_image_bytes(self):
        image = self.textured_source()
        output = self.extract()
        raw = output.read_bytes()
        self.assertEqual(raw.count(image), 1)
        output.write_bytes(raw.replace(image, image[:-1] + b"X"))
        verify = [sys.executable, "-I", str(SCRIPTS / "work-test-verify-scene-equal.py"),
                  str(self.src), "1", str(output)]
        match = subprocess.run(verify, capture_output=True, text=True)
        self.assertEqual(match.returncode, 1, match.stdout + match.stderr)

    def test_strips_historical_top_level_floor_selectors_but_keeps_provenance(self):
        g, b = make_glb()
        floor_maps = {
            "viewerFloorScenes": {"1F": 350, "2F": 351, "BOTH": 352},
            "latestWorkTestScenes": {"1F": 290, "2F": 293, "BOTH": 294},
            "previousViewerFloorScenes": {"1F": 290, "2F": 293, "BOTH": 294},
            "p02ParentOriginalFloorScenes": {"1F": 295, "2F": 296, "BOTH": 297},
        }
        g["asset"]["extras"] = {**floor_maps,
                                "sourceLinksStatus": "REBIND_REQUIRED_NOT_RUN",
                                "current": False, "HUMAN_REVIEW": "NOT_RUN"}
        module.write_glb(self.src, g, b)
        output = self.extract()
        source_after, _ = module.read_glb(self.src)
        extracted, _ = module.read_glb(output)
        self.assertEqual(source_after["asset"]["extras"], g["asset"]["extras"])
        for selector in floor_maps:
            self.assertNotIn(selector, extracted["asset"]["extras"])
        self.assertEqual(extracted["asset"]["extras"], {
            "sourceLinksStatus": "REBIND_REQUIRED_NOT_RUN",
            "current": False, "HUMAN_REVIEW": "NOT_RUN"})
        verify = [sys.executable, "-I", str(SCRIPTS / "work-test-verify-scene-equal.py"),
                  str(self.src), "1", str(output)]
        result = subprocess.run(verify, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(output.read_bytes(), self.extract("repeat.glb").read_bytes())

    def test_verifier_refuses_single_scene_with_stale_selector(self):
        output = self.extract()
        g, b = module.read_glb(output)
        g["asset"]["extras"] = {"viewerFloorScenes": {"BOTH": 352}}
        module.write_glb(output, g, b)
        verify = [sys.executable, "-I", str(SCRIPTS / "work-test-verify-scene-equal.py"),
                  str(self.src), "1", str(output)]
        result = subprocess.run(verify, capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("invalid extracted scene selector", result.stderr)

    def test_external_image_uri_is_refused(self):
        g, b = make_glb({"images": [{"uri": "https://example.test/texture.png", "mimeType": "image/png"}]})
        module.write_glb(self.src, g, b)
        with self.assertRaises(AssertionError):
            self.extract()

    def test_invalid_texture_reference_is_refused(self):
        self.textured_source()
        g, b = module.read_glb(self.src)
        g["textures"][0]["source"] = 9
        module.write_glb(self.src, g, b)
        with self.assertRaises(AssertionError):
            self.extract()

    def test_unsupported_features_are_refused(self):
        module.write_glb(self.src, *make_glb({"animations": [{"channels": [], "samplers": []}]}))
        with self.assertRaises(AssertionError):
            self.extract()


if __name__ == "__main__":
    unittest.main()
