#!/usr/bin/env python3
"""Offline glTF GLB triangle-geometry diagnostic for explicitly selected active nodes.

Opt-in SOURCE / WORK_TEST diagnostic only. It does NOT establish physical
measurements, model acceptance, protected R2 outputSHA, WebGL, or CURRENT.
"""
import argparse
import json
import math
import struct
from pathlib import Path


class GeometryHold(ValueError):
    pass


def require(ok, reason):
    if not ok:
        raise GeometryHold(reason)


def glb_parts(data):
    require(len(data) >= 28, 'GLB_TOO_SHORT')
    magic, version, size = struct.unpack_from('<4sII', data)
    require((magic, version, size) == (b'glTF', 2, len(data)), 'GLB_HEADER_HOLD')
    json_size, kind = struct.unpack_from('<I4s', data, 12)
    require(kind == b'JSON' and json_size > 0 and json_size % 4 == 0, 'GLB_JSON_HOLD')
    offset = 20 + json_size
    require(offset + 8 <= len(data), 'GLB_BIN_MISSING')
    doc = json.loads(data[20:offset].decode('utf-8'))
    bin_size, bin_kind = struct.unpack_from('<I4s', data, offset)
    require(bin_kind == b'BIN\x00' and bin_size % 4 == 0 and
            offset + 8 + bin_size == len(data), 'GLB_BIN_LENGTH_HOLD')
    buffers = doc.get('buffers', [])
    require(len(buffers) == 1 and isinstance(buffers[0], dict) and
            'uri' not in buffers[0], 'GLB_BUFFER_LAYOUT_HOLD')
    declared = buffers[0].get('byteLength')
    require(type(declared) is int and 0 <= declared <= bin_size <= declared + 3,
            'GLB_DECLARED_BUFFER_HOLD')
    return doc, memoryview(data)[offset + 8:offset + 8 + declared]


def values(doc, binary, accessor_id, size, fmt):
    accessors, views = doc['accessors'], doc['bufferViews']
    require(type(accessor_id) is int and 0 <= accessor_id < len(accessors), 'ACCESSOR_ID_HOLD')
    a = accessors[accessor_id]
    require(a.get('type') == ('VEC3' if size == 3 else 'SCALAR') and
            a.get('componentType') == {'f': 5126, 'B': 5121, 'H': 5123, 'I': 5125}[fmt] and
            not a.get('normalized') and 'sparse' not in a, 'ACCESSOR_FORMAT_HOLD')
    view_id = a.get('bufferView')
    require(type(view_id) is int and 0 <= view_id < len(views), 'ACCESSOR_VIEW_HOLD')
    view = views[view_id]
    require(view.get('buffer') == 0, 'EXTERNAL_BUFFER_HOLD')
    offset, length = view.get('byteOffset', 0), view.get('byteLength')
    count, inside = a.get('count'), a.get('byteOffset', 0)
    item_size = struct.calcsize('<' + fmt * size)
    stride = view.get('byteStride', item_size)
    require(all(type(n) is int for n in (offset, length, count, inside, stride)) and
            offset >= 0 and length >= 0 and inside >= 0 and count > 0 and
            stride >= item_size and stride % struct.calcsize(fmt) == 0 and
            offset + length <= len(binary) and
            inside + (count - 1) * stride + item_size <= length,
            'ACCESSOR_BOUNDS_HOLD')
    decoder = struct.Struct('<' + fmt * size)
    return [decoder.unpack_from(binary, offset + inside + i * stride)
            for i in range(count)]


def active_nodes(doc, scene_index):
    scenes, nodes = doc['scenes'], doc['nodes']
    require(0 <= scene_index < len(scenes), 'SCENE_INDEX_HOLD')
    found, seen, pending = set(), set(), list(scenes[scene_index].get('nodes', []))
    while pending:
        node_id = pending.pop()
        require(type(node_id) is int and 0 <= node_id < len(nodes), 'SCENE_NODE_HOLD')
        if node_id in seen:
            continue
        seen.add(node_id)
        found.add(node_id)
        pending.extend(nodes[node_id].get('children', []))
    return found


def inspect(glb, scene_index, targets):
    require(targets and len(targets) == len(set(targets)), 'TARGETS_REQUIRED')
    doc, binary = glb_parts(glb)
    active = active_nodes(doc, scene_index)
    records = []
    for node_id in targets:
        require(type(node_id) is int and node_id in active, f'NODE_NOT_ACTIVE_{node_id}')
        node = doc['nodes'][node_id]
        mesh_id = node.get('mesh')
        require(type(mesh_id) is int and 0 <= mesh_id < len(doc['meshes']),
                f'ACTIVE_NODE_NO_MESH_{node_id}')
        primitives = doc['meshes'][mesh_id].get('primitives', [])
        require(primitives, f'MESH_PRIMITIVES_MISSING_{node_id}')
        triangles = collapsed = 0
        for prim in primitives:
            require(prim.get('mode', 4) == 4 and 'POSITION' in prim.get('attributes', {}),
                    f'UNSUPPORTED_TRIANGLE_PRIMITIVE_{node_id}')
            coords = values(doc, binary, prim['attributes']['POSITION'], 3, 'f')
            if 'indices' in prim:
                a = doc['accessors'][prim['indices']]
                component = {5121: 'B', 5123: 'H', 5125: 'I'}.get(a.get('componentType'))
                require(component is not None, 'INDEX_FORMAT_HOLD')
                indexes = [x[0] for x in values(doc, binary, prim['indices'], 1, component)]
            else:
                indexes = list(range(len(coords)))
            require(len(indexes) >= 3 and len(indexes) % 3 == 0,
                    f'INDEX_TRIPLETS_HOLD_{node_id}')
            for k in range(0, len(indexes), 3):
                a, b, c = indexes[k:k + 3]
                require(max(a, b, c) < len(coords), f'INDEX_BOUNDS_HOLD_{node_id}')
                p, q, r = coords[a], coords[b], coords[c]
                require(all(math.isfinite(x) for v in (p, q, r) for x in v),
                        f'NONFINITE_POSITION_{node_id}')
                u = [q[i] - p[i] for i in range(3)]
                v = [r[i] - p[i] for i in range(3)]
                cross = (u[1] * v[2] - u[2] * v[1],
                         u[2] * v[0] - u[0] * v[2],
                         u[0] * v[1] - u[1] * v[0])
                triangles += 1
                collapsed += (sum(x * x for x in cross) <= 1e-20)
        require(triangles > 0, f'NO_TRIANGLES_{node_id}')
        records.append({'node': node_id, 'mesh': mesh_id,
                        'triangles': triangles, 'zeroArea': collapsed})
        require(collapsed < triangles, f'ALL_TRIANGLES_DEGENERATE_NODE_{node_id}')
    return {'scene': scene_index, 'checkedActiveNodes': len(records),
            'meshes': records, 'physicalHost': 'NOT_VERIFIED',
            'authenticatedWebGL': 'NOT_VERIFIED', 'current': False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('glb', type=Path)
    parser.add_argument('--scene', type=int, required=True)
    parser.add_argument('--node', action='append', type=int, required=True)
    args = parser.parse_args()
    try:
        print(json.dumps(inspect(args.glb.read_bytes(), args.scene, args.node), sort_keys=True))
    except (OSError, GeometryHold, KeyError, TypeError, ValueError, IndexError,
            struct.error, UnicodeError) as e:
        parser.exit(1, f'ACTIVE_MESH_GEOMETRY_HOLD: {e}\n')


if __name__ == '__main__':
    main()
