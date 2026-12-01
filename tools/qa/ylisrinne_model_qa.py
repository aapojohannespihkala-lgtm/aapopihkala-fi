"""Ylisrinne-mallitarkistus (CLAUDE-R44-QA-ZFIGHT-20261129). Kaytto: ylisrinne_model_qa.py GLB SCENE [OUT.json]
Tarkistukset (G1: x itaan, y pohjoiseen, z ylos):
 1 COPLANAR  : eri meshien opaakit akselitasopinnat samassa tasossa (<=0.5 mm) ja limittain (>0.05 m2), varieroiset = nakyva valkkyminen
 2 FLOATING  : sahkolaitteet (pistorasia/kytkin/valaisin/rasia) joiden bbox ei ole 3 cm sisalla mistaan suuresta pinnasta
 5 COLOURS   : saman osaluokan (kouru, syoksytorvi, ovi, ikkunakarmi, raystas, laudoitus) eri varit
 7 CUTPLANES : pinnat jotka ovat <=2 mm D-nakymien leikkaustasoista (D-rajaus x/z, korkeudet 2.43/2.755/5.24) ilman viewerin 4 mm marginaalia
 3 ROUTES    : piiloon tarkoitetut reitit (kaapelit/putkivedot, extras routeModel/ylisElectricalNetwork/concealed) joiden osuus seinien,
               valipohjien ja kalusteiden sisalla on <70 % (naytetaan muuten seinan ulkopuolella)
 4 WRONGSIDE : ulkoverhouksen (ruskea laudoitus/paaty) sisaan pain osoittavat pinnat rakennuksen vaipan sisalla (ehdokkaita, ei hylkays)
 6 UNITS     : ulkoiset vastinosat asunnoittain D/C/B/A (x-kaistat), osaluokittain lukumaarat; poikkeama D:sta listataan
"""
import sys, json, re
import numpy as np
from collections import defaultdict
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ylisrinne_glb import read_glb, scene_paths, accessor
if len(sys.argv) < 3: sys.exit(__doc__)
GLB, SC = sys.argv[1], int(sys.argv[2]); OUT = sys.argv[3] if len(sys.argv) > 3 else None
j, b, _ = read_glb(GLB)
mats = j['materials']
def col(m):
    if m is None: return (0.8, 0.8, 0.8, 1.0)
    return tuple(mats[m].get('pbrMetallicRoughness', {}).get('baseColorFactor', [1, 1, 1, 1]))
def opaque(m):
    return m is None or (mats[m].get('alphaMode', 'OPAQUE') != 'BLEND' and col(m)[3] > 0.99)
meshes = []   # (node, path, name, tris(G1), mat per tri)
for p, M in scene_paths(j, SC):
    n = j['nodes'][p[-1]]
    if 'mesh' not in n: continue
    Ts, Ms = [], []
    for pr in j['meshes'][n['mesh']]['primitives']:
        if pr.get('mode', 4) != 4: continue
        V = accessor(j, b, pr['attributes']['POSITION']).astype(float)
        W = (M @ np.c_[V, np.ones(len(V))].T).T[:, :3]; G = np.c_[W[:, 0], -W[:, 2], W[:, 1]]
        I = accessor(j, b, pr['indices']).astype(int).reshape(-1, 3) if 'indices' in pr else np.arange(len(V)).reshape(-1, 3)
        Ts.append(G[I]); Ms += [pr.get('material')] * len(I)
    if not Ts: continue
    T = np.concatenate(Ts)
    meshes.append(dict(node=p[-1], path=list(p), name=n.get('name', ''), T=T, mat=np.array(Ms, dtype=object),
                       lo=T.reshape(-1, 3).min(0), hi=T.reshape(-1, 3).max(0)))
report = {'glb': GLB, 'scene': SC, 'meshes': len(meshes)}
# ---- 1 COPLANAR
planes = defaultdict(list)
for k, m in enumerate(meshes):
    if re.search(r'TERRAIN_CONTOURS', m['name']): continue
    T = m['T']; nr = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); ar = np.linalg.norm(nr, axis=1); ok = ar > 1e-7
    for ax in range(3):
        sel = ok.copy(); sel[ok] &= np.abs(nr[ok, ax] / ar[ok]) > 0.999
        if not sel.any(): continue
        TT = T[sel]; MM = m['mat'][sel]; key = np.round(TT[:, :, ax].mean(1) / 0.0005).astype(int)
        o = [a for a in range(3) if a != ax]
        for kk in np.unique(key):
            s = key == kk; S = TT[s]; mm = [x for x in set(MM[s]) if opaque(x)]
            if not mm: continue
            lo = S[:, :, o].reshape(-1, 2).min(0); hi = S[:, :, o].reshape(-1, 2).max(0)
            if (hi - lo).min() < 0.02: continue
            planes[(ax, int(kk))].append((k, mm, lo, hi))
pairs = []
for (ax, kk), L in planes.items():
    for a in range(len(L)):
        for c in range(a + 1, len(L)):
            A, C = L[a], L[c]
            if meshes[A[0]]['node'] == meshes[C[0]]['node']: continue
            lo = np.maximum(A[2], C[2]); hi = np.minimum(A[3], C[3]); d = hi - lo
            if (d > 0.05).all() and d[0] * d[1] > 0.05:
                diff = min(sum(abs(x - y) for x, y in zip(col(ma)[:3], col(mc)[:3])) for ma in A[1] for mc in C[1])
                pairs.append(dict(axis='xyz'[ax], plane=round(kk * 0.0005, 4), a=meshes[A[0]]['node'], c=meshes[C[0]]['node'],
                                  aName=meshes[A[0]]['name'][:70], cName=meshes[C[0]]['name'][:70], area=round(float(d[0] * d[1]), 2),
                                  colourDiff=round(float(diff), 2), visible=bool(diff > 0.15), ka=A[0], kc=C[0]))
report['coplanar'] = {'pairs': len(pairs), 'visible': sum(p['visible'] for p in pairs)}
# ---- 2 FLOATING devices
DEV = re.compile(r'PISTORASIA|SOCKET|SCHUKO|KYTKIN|SWITCH|_SW0|VALAISIN|LUMINAIRE|LED\d|RASIA|EXXACT', re.I)
big = [m for m in meshes if np.prod(np.sort(m['hi'] - m['lo'])[1:]) > 0.5 and not DEV.search(m['name'])]
blo = np.array([m['lo'] for m in big]); bhi = np.array([m['hi'] for m in big])
floating = []
for m in meshes:
    if not DEV.search(m['name']) or re.search(r'CABLE|KAAPELI|ROUTE|REITTI|VERKKO|TUBE|MARKER|ARROW', m['name'], re.I): continue
    if (m['hi'] - m['lo']).max() > 0.6: continue
    gap = np.maximum(0, np.maximum(blo - m['hi'], m['lo'] - bhi)).max(1)
    g = float(gap.min()) if len(gap) else 9
    if g > 0.03: floating.append(dict(node=m['node'], name=m['name'][:70], gap_m=round(g, 3), at=[round(float(x), 2) for x in (m['lo'] + m['hi']) / 2]))
report['floating'] = floating
# ---- 5 COLOURS per part class
CLS = {'kouru/gutter': r'GUTTER|KOURU', 'syoksytorvi/downpipe': r'DOWNPIPE|SYOKSY|SYÖKSY|DOWNSPOUT', 'ovi/door leaf': r'DOOR_LEAF|OVILEHTI',
       'ikkunakarmi/window frame': r'WINDOW.*FRAME|IKKUNA.*KARMI', 'raystas/fascia': r'FASCIA|OTSALAUTA|RAYSTAS(?!KOURU)', 'pystylaudoitus/vertical boarding': r'VERTICAL_BOARD'}
colours = {}
for cls, rx in CLS.items():
    seen = defaultdict(list)
    for m in meshes:
        if re.search(rx, m['name'], re.I) and not re.search(r'HANDLE|HINGE|KAHVA', m['name'], re.I):
            for mt in set(m['mat']):
                if mt is None: continue
                seen[(mats[mt].get('name', '')[:40], tuple(round(x, 2) for x in col(mt)[:3]))].append(m['node'])
    colours[cls] = [dict(material=k[0], rgb=k[1], count=len(v), nodes=v[:6]) for k, v in sorted(seen.items(), key=lambda kv: -len(kv[1]))]
report['colours'] = colours
# ---- 7 CUT PLANES (D views): faces within 2 mm of a cut plane
FOOT = dict(x0=-0.14, x1=6.50, z0=-10.83, z1=5.93)   # viewer world x/z of the D scope (G1 y = -z)
cuts = [('x', FOOT['x0']), ('x', FOOT['x1']), ('y', -FOOT['z1']), ('y', -FOOT['z0']), ('z', 2.43), ('z', 2.755), ('z', 5.24)]
cutHits = []
for ax, v in cuts:
    a = 'xyz'.index(ax); n = 0; names = []
    for m in meshes:
        T = m['T']; nr = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); ar = np.linalg.norm(nr, axis=1); ok = ar > 1e-7
        sel = ok.copy(); sel[ok] &= np.abs(nr[ok, a] / ar[ok]) > 0.999
        if sel.any() and (np.abs(T[sel][:, :, a].mean(1) - v) < 0.002).any(): n += 1; names.append(m['name'][:50])
    cutHits.append(dict(axis=ax, value=v, meshes=n, examples=names[:5]))
report['cutPlanes'] = cutHits

# ---- 3 ROUTES that should be concealed but run in the open
ROUTE = re.compile(r'CABLE|KAAPELI|SAHKOVERKKO|ROUTE|REITTI|VETO|_RUN_|PEX|PIPE_RUN', re.I)
HOSTX = re.compile(r'WALL|SEINA|SEINÄ|FLOOR|LATTIA|SLAB|POHJA|CEILING|KATTO|CABINET|KAAPPI|STUD|RANKA|INSULATION|ERISTE|SOKKEL', re.I)
hosts = [m for m in meshes if HOSTX.search(m['name']) and not ROUTE.search(m['name']) and np.sort(m['hi'] - m['lo'])[1] > 0.3]
hlo = np.array([m['lo'] for m in hosts]) - 0.01; hhi = np.array([m['hi'] for m in hosts]) + 0.01
routes = []; nroutes = 0
for m in meshes:
    exs = [j['nodes'][x].get('extras', {}) for x in m['path']]
    concealed = any(e.get('ylisElectricalNetwork') or e.get('routeModel') or e.get('v72ReplacedByConcealedRoute') for e in exs) \
        or (ROUTE.search(m['name']) and re.search(r'CONCEAL|PIILO|INWALL|VALIPOHJA|YLAPOHJA', m['name'], re.I))
    if concealed and DEV.search(m['name']) and not ROUTE.search(m['name']): concealed = False   # devices themselves are visible
    if not concealed: continue
    nroutes += 1
    C = m['T'].mean(1)
    inside = np.zeros(len(C), bool)
    for k0 in range(0, len(hosts), 256):
        lo_, hi_ = hlo[k0:k0+256], hhi[k0:k0+256]
        inside |= ((C[:, None, :] >= lo_[None]) & (C[:, None, :] <= hi_[None])).all(2).any(1)
    frac = float(inside.mean()) if len(C) else 1.0
    if frac < 0.7: routes.append(dict(node=m['node'], name=m['name'][:70], insideFraction=round(frac, 2), tris=len(C)))
report['routesChecked'] = nroutes
report['routesExposed'] = sorted(routes, key=lambda r: r['insideFraction'])
# Match only mirrored triangles in the SAME thin cladding mesh. Box/slat backfaces
# must not be mistaken for separate, inward-facing cladding installations.
def paired_thin_backfaces(T, nr, ar, inward, thickness_m=0.03, quantize_m=0.001):
    """Suppress inward faces only within the SAME CLOSED thin mesh shell.

    Matching projected triangles alone is insufficient: two disconnected,
    opposing cladding surfaces may be stored in a single glTF mesh.
    """
    paired = np.zeros(len(T), dtype=bool)
    if not len(T):
        return paired
    # Weld geometrically shared edges, including glTF meshes with duplicated
    # vertex indices. 0.1 mm avoids joining neighbouring panels across a gap.
    vertices = np.rint(T / 0.0001).astype(np.int64)
    parents = list(range(len(T)))
    def root(k):
        while parents[k] != k:
            parents[k] = parents[parents[k]]
            k = parents[k]
        return k
    def join(a, b):
        a, b = root(a), root(b)
        if a != b:
            parents[b] = a
    edges = defaultdict(list)
    degenerate = np.zeros(len(T), dtype=bool)
    for i, face in enumerate(vertices):
        for a, b in ((0, 1), (1, 2), (2, 0)):
            u, v = tuple(face[a]), tuple(face[b])
            if u == v:
                degenerate[i] = True
                continue
            edges[(u, v) if u < v else (v, u)].append(i)
    for ids in edges.values():
        for i in ids[1:]:
            join(ids[0], i)
    groups = np.array([root(i) for i in range(len(T))], dtype=np.int64)
    closed = {int(g): True for g in groups}
    for i in np.flatnonzero(degenerate):
        closed[int(groups[i])] = False
    for ids in edges.values():
        if len(ids) != 2:
            closed[int(groups[ids[0]])] = False
    for ax in (0, 1):
        perpendicular = (ar > 1e-7) & (np.abs(nr[:, ax]) >= 0.98 * ar)
        sides = [d for d in range(3) if d != ax]
        quantized = np.rint(T[:, :, sides] / quantize_m).astype(np.int64)
        outward_by_shape = defaultdict(list)
        for k in np.flatnonzero(perpendicular & ~inward):
            if closed.get(int(groups[k]), False):
                key = tuple(sorted(map(tuple, quantized[k])))
                outward_by_shape[key].append(k)
        for k in np.flatnonzero(perpendicular & inward):
            if not closed.get(int(groups[k]), False):
                continue
            key = tuple(sorted(map(tuple, quantized[k])))
            for other in outward_by_shape.get(key, ()):
                if groups[k] != groups[other]:
                    continue
                distance = abs(float(T[k, :, ax].mean() - T[other, :, ax].mean()))
                if (1e-5 < distance <= thickness_m and
                        np.dot(nr[k], nr[other]) <= -0.98 * ar[k] * ar[other]):
                    paired[k] = True
                    break
        # A closed quad can use opposite diagonals on its front and rear.
        # Require two complete coplanar triangles on EACH side of the SAME
        # closed component; never match disconnected or partial sheets.
        by_component = defaultdict(list)
        for f in np.flatnonzero(perpendicular):
            if closed.get(int(groups[f]), False):
                by_component[int(groups[f])].append(int(f))
        for faces in by_component.values():
            if len(faces) > 80:  # conservative fallback for complex components
                continue
            outward_quads = defaultdict(list)
            for pos, f in enumerate(faces):
                if inward[f]:
                    continue
                vf = set(map(tuple, quantized[f]))
                for g in faces[pos + 1:]:
                    if inward[g]:
                        continue
                    vg = set(map(tuple, quantized[g]))
                    if (len(vf & vg) != 2 or len(vf | vg) != 4 or
                            abs(float(T[f, :, ax].mean() - T[g, :, ax].mean())) > 0.0002 or
                            np.dot(nr[f], nr[g]) < 0.98 * ar[f] * ar[g]):
                        continue
                    outward_quads[tuple(sorted(vf | vg))].append((f, g))
            for pos, k in enumerate(faces):
                if not inward[k] or paired[k]:
                    continue
                vk = set(map(tuple, quantized[k]))
                for j in faces[pos + 1:]:
                    if not inward[j] or paired[j]:
                        continue
                    vj = set(map(tuple, quantized[j]))
                    if (len(vk & vj) != 2 or len(vk | vj) != 4 or
                            abs(float(T[k, :, ax].mean() - T[j, :, ax].mean())) > 0.0002 or
                            np.dot(nr[k], nr[j]) < 0.98 * ar[k] * ar[j]):
                        continue
                    key = tuple(sorted(vk | vj))
                    if key not in outward_quads:
                        continue
                    points = np.asarray(key, dtype=float)
                    centre = points.mean(axis=0)
                    angles = np.arctan2(points[:, 1] - centre[1],
                                        points[:, 0] - centre[0])
                    q = points[np.argsort(angles)]
                    corner = [np.linalg.det(np.stack((q[(i + 1) % 4] - q[i],
                                      q[(i + 2) % 4] - q[(i + 1) % 4])))
                              for i in range(4)]
                    if min(corner) <= 0:  # only convex, fully covered quads
                        continue
                    quad_area = abs(sum(q[i, 0] * q[(i + 1) % 4, 1] -
                                        q[(i + 1) % 4, 0] * q[i, 1]
                                        for i in range(4))) / 2
                    def projected_area(f):
                        v = quantized[f].astype(float)
                        return abs(np.linalg.det(np.stack((v[1] - v[0],
                                                          v[2] - v[0])))) / 2
                    if abs(projected_area(k) + projected_area(j) - quad_area) > max(1, quad_area * 0.001):
                        continue
                    for f, g in outward_quads[key]:
                        if abs(projected_area(f) + projected_area(g) - quad_area) > max(1, quad_area * 0.001):
                            continue
                        gap = abs(float(T[k, :, ax].mean() - T[f, :, ax].mean()))
                        if not (1e-5 < gap <= thickness_m):
                            continue
                        if (np.dot(nr[k], nr[f]) > -0.98 * ar[k] * ar[f] or
                                np.dot(nr[j], nr[g]) > -0.98 * ar[j] * ar[g]):
                            continue
                        paired[k] = paired[j] = True
                        break
                    if paired[k]:
                        break
    return paired

# ---- 4 WRONG SIDE candidates: brown exterior cladding faces facing inward inside the envelope
BROWN = lambda m: m is not None and 'BROWN' in mats[m].get('name', '').upper()
walls = [m for m in meshes if re.search(r'EXTERIOR|ULKO|FACADE|JULKISIVU|ENVELOPE', m['name'], re.I)]
if walls:
    elo = np.min([m['lo'] for m in walls], 0); ehi = np.max([m['hi'] for m in walls], 0)
    cx, cy = (elo[0] + ehi[0]) / 2, (elo[1] + ehi[1]) / 2
    wrong = []
    for m in meshes:
        sel = np.array([BROWN(x) for x in m['mat']])
        if not sel.any() or not re.search(r'BOARD|LAUDOITUS|GABLE|PAATY|PÄÄTY|CLADDING', m['name'], re.I): continue
        T = m['T'][sel]; nr = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); ar = np.linalg.norm(nr, axis=1); ok = ar > 1e-7
        C = T.mean(1); outward = C[:, :2] - np.array([cx, cy])
        inner = ok & ((nr[:, :2] * outward).sum(1) < 0) & (np.abs(nr[:, 2]) < 0.5 * ar)
        inside_env = (C[:, 0] > elo[0] + 0.3) & (C[:, 0] < ehi[0] - 0.3) & (C[:, 1] > elo[1] + 0.3) & (C[:, 1] < ehi[1] - 0.3)
        thin_backfaces = paired_thin_backfaces(T, nr, ar, inner & inside_env)
        matched_area = float((ar[thin_backfaces & inner & inside_env]).sum() / 2)
        area = float((ar[inner & inside_env & ~thin_backfaces]).sum() / 2)
        if matched_area > 0.5:
            report.setdefault('thinCladdingBackfacesPaired', []).append(
                dict(node=m['node'], name=m['name'][:70], pairedArea_m2=round(matched_area, 2)))
        if area > 0.5: wrong.append(dict(node=m['node'], name=m['name'][:70], inwardBrownArea_m2=round(area, 2)))
    report['wrongSideCandidates'] = sorted(wrong, key=lambda w: -w['inwardBrownArea_m2'])[:20]
# ---- 6 UNITS: exterior counterparts per apartment band (G1 x)
BANDS = [('D', -0.5, 6.38), ('C', 6.38, 12.70), ('B', 12.70, 19.05), ('A', 19.05, 25.6)]
UCLS = {'ikkuna': r'WINDOW|IKKUNA', 'ovi': r'DOOR|OVI(?!N)', 'syoksytorvi': r'DOWNPIPE|SYOKSY|SYÖKSY', 'kouru': r'GUTTER|KOURU',
        'ulkovalaisin': r'(OUTDOOR|ULKO|FACADE|SEINA).*(LAMP|VALAISIN|LIGHT)|(LAMP|VALAISIN).*(ULKO|OUTDOOR)', 'varasto': r'STORAGE|VARASTO',
        'terassi/parveke': r'TERRACE|TERASSI|BALCONY|PARVEKE', 'venttiili/hormi': r'VENT|HORMI|CHIMNEY|PIIPPU', 'ulkoyksikko': r'ILP|OUTDOOR_UNIT|ULKOYKSIKKO'}
units = {}
for cls, rx in UCLS.items():
    row = {}
    for u, x0, x1 in BANDS:
        row[u] = len({m['node'] for m in meshes if re.search(rx, m['name'], re.I) and x0 <= (m['lo'][0] + m['hi'][0]) / 2 < x1
                      and ((m['lo'][1] < -5.0) or (m['hi'][1] > 10.5) or m['lo'][2] > 4.8 or re.search(r'EXT|ULKO|FACADE|JULKISIVU|STORAGE|VARASTO|GUTTER|DOWNPIPE|KOURU|TERR|PARV', m['name'], re.I))})
    row['poikkeama'] = [u for u in 'CBA' if row[u] < row['D']]
    units[cls] = row
report['units'] = units
if OUT:
    json.dump({**report, 'coplanarPairs': pairs}, open(OUT, 'w'), indent=1, ensure_ascii=False, default=str)
print(json.dumps({**report, 'floating': report['floating'][:12], 'colours': {k: v[:4] for k, v in colours.items()}, 'routesExposed': report['routesExposed'][:15]}, ensure_ascii=False, default=str)[:9000])
