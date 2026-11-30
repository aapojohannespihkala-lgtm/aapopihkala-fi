"""Minimal GLB reader/writer helpers (pure Python + numpy) for the R11 build."""
import json, struct
import numpy as np

CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


def read_glb(path):
    data = open(path, 'rb').read()
    magic, ver, total = struct.unpack_from('<4sII', data, 0)
    assert magic == b'glTF' and ver == 2 and total == len(data), (magic, ver, total, len(data))
    jl, jt = struct.unpack_from('<II', data, 12)
    assert jt == 0x4E4F534A
    jbytes = data[20:20 + jl]
    off = 20 + jl
    bl, bt = struct.unpack_from('<II', data, off)
    assert bt == 0x004E4942
    bin_ = data[off + 8:off + 8 + bl]
    assert off + 8 + bl == len(data)
    return json.loads(jbytes.decode('utf8')), bin_, jbytes


def write_glb(path, j, bin_):
    jb = json.dumps(j, ensure_ascii=False, separators=(',', ':')).encode('utf8')
    jb += b' ' * ((4 - len(jb) % 4) % 4)
    bin_ = bytes(bin_) + b'\x00' * ((4 - len(bin_) % 4) % 4)
    total = 12 + 8 + len(jb) + 8 + len(bin_)
    with open(path, 'wb') as f:
        f.write(struct.pack('<4sII', b'glTF', 2, total))
        f.write(struct.pack('<II', len(jb), 0x4E4F534A)); f.write(jb)
        f.write(struct.pack('<II', len(bin_), 0x004E4942)); f.write(bin_)
    return total


def accessor(j, bin_, i):
    a = j['accessors'][i]
    bv = j['bufferViews'][a['bufferView']]
    dt = np.dtype(CT[a['componentType']]).newbyteorder('<')
    n = NC[a['type']]
    start = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    stride = bv.get('byteStride')
    if stride and stride != dt.itemsize * n:
        raw = np.frombuffer(bin_, dtype=np.uint8, count=stride * (a['count'] - 1) + dt.itemsize * n, offset=start)
        idx = (np.arange(a['count'])[:, None] * stride + np.arange(dt.itemsize * n)[None, :]).ravel()
        arr = raw[idx].view(dt).reshape(a['count'], n)
    else:
        arr = np.frombuffer(bin_, dtype=dt, count=a['count'] * n, offset=start).reshape(a['count'], n)
    return arr


def local_matrix(node):
    if 'matrix' in node:
        return np.array(node['matrix'], dtype=np.float64).reshape(4, 4).T
    t = np.array(node.get('translation', [0, 0, 0]), dtype=np.float64)
    q = np.array(node.get('rotation', [0, 0, 0, 1]), dtype=np.float64)
    s = np.array(node.get('scale', [1, 1, 1]), dtype=np.float64)
    x, y, z, w = q
    R = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                  [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                  [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
    M = np.eye(4)
    M[:3, :3] = R * s[None, :]
    M[:3, 3] = t
    return M


def scene_paths(j, scene):
    """Yield (path tuple, world matrix) for every node reachable in the scene."""
    out = []
    stack = [((r,), local_matrix(j['nodes'][r])) for r in j['scenes'][scene]['nodes']]
    while stack:
        path, M = stack.pop()
        out.append((path, M))
        for c in j['nodes'][path[-1]].get('children', []):
            stack.append((path + (c,), M @ local_matrix(j['nodes'][c])))
    return out


def mesh_world_tris(j, bin_, mesh_index, M):
    """Return list of (positions Nx3 world float64, indices Kx3, material)."""
    res = []
    for p in j['meshes'][mesh_index]['primitives']:
        if p.get('mode', 4) != 4:
            continue
        pos = accessor(j, bin_, p['attributes']['POSITION']).astype(np.float64)
        w = pos @ M[:3, :3].T + M[:3, 3]
        if 'indices' in p:
            idx = accessor(j, bin_, p['indices']).astype(np.int64).reshape(-1, 3)
        else:
            idx = np.arange(len(pos)).reshape(-1, 3)
        res.append((w, idx, p.get('material')))
    return res


def node_world_bbox(j, bin_, scene, node, paths=None):
    paths = paths or scene_paths(j, scene)
    lo = np.full(3, np.inf); hi = np.full(3, -np.inf)
    sub = [(p, M) for p, M in paths if node in p]
    for p, M in sub:
        nd = j['nodes'][p[-1]]
        if 'mesh' in nd:
            for w, idx, _ in mesh_world_tris(j, bin_, nd['mesh'], M):
                lo = np.minimum(lo, w.min(0)); hi = np.maximum(hi, w.max(0))
    return lo, hi


def crossings(TA,TB,eps=1e-7):
    """Number of (edge of A, triangle of B) pairs where the edge properly pierces the triangle interior."""
    if not len(TA) or not len(TB): return 0
    lo=TA.reshape(-1,3).min(0)-0.01; hi=TA.reshape(-1,3).max(0)+0.01
    TB=TB[(TB.max(1)>=lo).all(1)&(TB.min(1)<=hi).all(1)]
    if not len(TB): return 0
    E=np.concatenate([TA[:,[0,1]],TA[:,[1,2]],TA[:,[2,0]]]); P0=E[:,0]; P1=E[:,1]
    n=0
    for A,B,C in TB:
        N=np.cross(B-A,C-A); L=np.linalg.norm(N)
        if L<1e-12: continue
        N=N/L; d0=(P0-A)@N; d1=(P1-A)@N
        m=((d0>eps)&(d1<-eps))|((d0<-eps)&(d1>eps))
        if not m.any(): continue
        t=d0[m]/(d0[m]-d1[m]); X=P0[m]+t[:,None]*(P1[m]-P0[m])
        def side(U,V): return np.cross(V-U,X-U)@N
        s=(side(A,B)>eps*10)&(side(B,C)>eps*10)&(side(C,A)>eps*10)
        n+=int(s.sum())
    return n
