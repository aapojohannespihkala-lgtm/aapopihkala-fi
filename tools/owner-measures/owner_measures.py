# Owner-measure regression register for the Ylisrinne D main chain (WORK_TEST geometry vs owner field measures).
# Usage: python3 -I owner_measures.py <glb> <sceneIndex,...> <out.json>   (needs /home/claude/r121/rlist.py)
# Viewer coords: X=glTF x, Y=-glTF z, Z=glTF y. Values in mm. Every measure names its owner source.
import sys,json,pickle,subprocess,hashlib,os
REG=[
 # id, floors, owner value, tol mm, source, formula
 ('SAVO600_LOWER_SHELL_TO_GLASS','2F',600,2,'MJ39 owner 11.11.2026 hood bottom -> induction glass 60 cm',
   lambda g:(g.lo('SAVO_I7603_WHITE_LOWER_SHELL',2)-g.hi('AEG_DIM_HK654200FB_AEG_HK654200FB_glass_upper',2))),
 ('SAVO_TOP_CEILING_JUNCTION','2F',5280,2,'MJ86 donor 7400a70d upperShellWorldMaxY 5.28 (keep roof junction)',
   lambda g:g.hi('SAVO_I7603_WHITE_UPPER_',2)),
 ('ISLAND_TOP_WIDTH','2F',960,2,'R61 register #07 owner 960 x 1855',lambda g:g.size('HOB32_OWNER2026_ISLAND_LIGHT_COUNTER',0)),
 ('ISLAND_TOP_LENGTH','2F',1855,2,'R61 register #07',lambda g:g.size('HOB32_OWNER2026_ISLAND_LIGHT_COUNTER',1)),
 ('ISLAND_TOP_HEIGHT','2F',915,3,'R61 register #07 owner 915 (model 913.3 accepted)',
   lambda g:g.hi('HOB32_OWNER2026_ISLAND_LIGHT_COUNTER',2)-g.hi('C80R2_V33_D2F_PALE_PLANK_FLOOR',2)),
 ('PILLAR_TO_WALL_PROJECTION','2F',1300,2,'R61 register 4B M1 owner 8.11.2026',
   lambda g:g.lo('OM_2F_WALL_V84_RAISED_TOP_TO_Z5_280',0)-g.hi('C80R2_V37_K17_FREEPOST_115x95',0)),
 ('PILLAR_TO_ISLAND_TOP','2F',445,2,'R61 register 4B M2 owner 8.11.2026',
   lambda g:g.lo('C80R2_V37_K17_FREEPOST_115x95',1)-g.hi('HOB32_OWNER2026_ISLAND_LIGHT_COUNTER',1)),
 ('WALL_PROJECTION_350','2F',350,2,'R61 register 4B M3',lambda g:g.size('OM_2F_WALL_V84_RAISED_TOP_TO_Z5_280',1)),
 ('WALL_PROJECTION_50','2F',50,2,'R61 register 4B M3',lambda g:g.size('OM_2F_WALL_V84_RAISED_TOP_TO_Z5_280',0)),
 ('TALL_CABINET_TOP','2F',2020,4,'R61 register #06 owner 2020 (model 2017 accepted)',
   lambda g:g.hi('V52_HIGH4_1_PAKASTIN_BODY',2)-g.hi('C80R2_V33_D2F_PALE_PLANK_FLOOR',2)),
 ('HIGH4_RUN','2F',2380,3,'R61 register #04/#05 4 x 595 (owner ~2400 group)',
   lambda g:g.hi('V52_HIGH4_1_PAKASTIN_BODY',1)-g.lo('V52_HIGH4_4_RUOKAKAAPPI_B_BODY',1)),
 ('LOW3_BAY1_595','2F',595,2,'R61 register #04',lambda g:g.size('C80R2_V69_P12_OPTIN__LOW3_BAY1',1)),
 ('LOW3_BAY3_795','2F',795,2,'R61 register #04',lambda g:g.size('C80R2_V69_P12_OPTIN__LOW3_BAY3_WIDE_RIGHT_795',1)),
 ('LED_2F_SPACING','2F',1000,2,'SUCC455 plan 2015 owner confirmed 2F 1000',
   lambda g:g.lo('K02_SMALL_GREY_LED24_GRID_ACCEPTED_2F_P03_TRIM',1)-g.lo('K02_SMALL_GREY_LED24_GRID_ACCEPTED_2F_P02_TRIM',1)),
 ('D2F_STAIR_SHORT_CAP','2F',1125,5,'R61 register #12 owner 1125 (model 1122 accepted)',
   lambda g:g.hi('V62_K17_SHORT_CAP_75',2)-g.hi('C80R2_V33_D2F_PALE_PLANK_FLOOR',2)),
 ('KITCHEN_WORKTOP_RUN_2190','2F',2190,15,'owner decision 2.12.2026 + photo 20261101_160441 perspective fit (R176)',
   lambda g:g.size('C80R2_V69_P12_OPTIN__V59P8_DARK_COUNTER',1)),
 ('KITCHEN_RIGHT_GAP_200','2F',200,20,'Mittauslista 14 owner ~200 + photo 20261101_160441 ~205 (R176)',
   lambda g:g.lo('C80R2_V69_P12_OPTIN__LOW3_BAY3_WIDE_RIGHT_795',1)-g.hi('HI20_C80-023_2F_OPTIN',1)),
 ('KITCHEN_LEFT_GAP_190','2F',190,30,'Mittauslista 14A owner 190 (3.11.2026); 25 mm residual open, left wall not in photos (R176)',
   lambda g:g.lo('R160_HOST_12437',1)-g.hi('V52_HIGH4_1_PAKASTIN_BODY',1)),
 ('SAUNA_BENCH_730','BOTH',730,2,'R61 register #16 owner 730 (R75 fix)',
   lambda g:g.hi('R75_K11_730_SOURCE_NODE_12476',2)-g.hi('K12_SAUNA_FLOOR_100x100',2)),
 ('SAUNA_WINDOW_SILL_1410','BOTH',1410,3,'R61 register #18 derived 730+680',
   lambda g:(g.lo('K11_XMIRROR_SAUNA_WINDOW_1_FRAME_BOTTOM',2) if g.has('K11_XMIRROR_SAUNA_WINDOW_1_FRAME_BOTTOM')
             else g.opening('IKKUNAMODUULI v18 | D 1F etela sauna 1')[2])-g.hi('K12_SAUNA_FLOOR_100x100',2)),  # R189g+: window module opening
 ('SAUNA_DRAIN_EDGE_330','BOTH',330,2,'R61 Liite 9 owner 24.10.2026',
   lambda g:g.hi('K12_SAUNA_FLOOR_100x100',1)-g.hi('C80R2_DR01_K11E_SAUNA_DRAIN_EAST',1)),
 ('SAUNA_DRAIN_EDGE_685','BOTH',685,2,'R61 Liite 9 owner 24.10.2026',
   lambda g:g.hi('C80R2_V16_D1F_SAUNA_SIDE_WALLS_HORIZONTAL_PANELLING',0)-g.hi('C80R2_DR01_K11E_SAUNA_DRAIN_EAST',0)),
 ('LED_1F_SPACING','BOTH',1015,2,'SUCC455 plan 2015 owner confirmed 1F 1015',
   lambda g:g.lo('K02_SMALL_GREY_LED24_GRID_ACCEPTED_1F_P10_TRIM',0)-g.lo('K02_SMALL_GREY_LED24_GRID_ACCEPTED_1F_P11_TRIM',0)),
 ('NORTH_DOOR_LEAF_895','BOTH',895,2,'R61 register #23 owner 895',lambda g:g.size('D1F_N_DOOR_V2_BROWN_LOWER',0)),
 ('TERRACE_DROP_165','BOTH',165,5,'R61 register #20 owner ~165 (168 accepted 2.12.2026)',
   lambda g:g.hi('C80R2_V34_D1F_GREY_450_TILE_FLOOR',2)-g.hi('K9_SC22_K7B_TERRACE_DECK_BOARD01',2)),
 ('KPH_FLOOR_STEP_80','BOTH',80,2,'G2 KPH07 owner 18.10.2026 bathroom floor +80 vs adjacent (R177)',
   lambda g:g.hi('K12_KPH_FLOOR_100x100',2)-g.hi('C80R2_V34_D1F_GREY_450_TILE_FLOOR',2)),
 ('KPH_DOOR_CLEAR_1935','BOTH',1935,2,'G2 KPH07 owner 18.10.2026 door clear top 1935 above bathroom floor (R177)',
   lambda g:g.lo('HI09_R5_FRAME_HEAD_SCENE1_WHITE',2)-g.hi('K12_KPH_FLOOR_100x100',2)),
]
class G:
    def __init__(s,R,X=None): s.R=R; s.X=X or {}
    def has(s,p): return any(x['name'].startswith(p) for x in s.R)
    def opening(s,p):
        # window module node extras carry the exact frame opening [X0, X1, Z0, Z1] in mm (D-ikkunamoduuli, R189g+)
        for x in s.ents(p):
            o=(s.X.get(x['node']) or {}).get('IKK2612COW',{}).get('opening_mm')
            if o: return o
        raise KeyError(p)
    def ents(s,p):
        e=[x for x in s.R if x['name'].startswith(p)]
        if not e: raise KeyError(p)
        return e
    def lo(s,p,a): return min(float(x['lo'][a]) for x in s.ents(p))*1000
    def hi(s,p,a): return max(float(x['hi'][a]) for x in s.ents(p))*1000
    def size(s,p,a): return s.hi(p,a)-s.lo(p,a)
if __name__=='__main__':
    glb,scs,out=sys.argv[1],[int(x) for x in sys.argv[2].split(',')],sys.argv[3]
    sha=hashlib.sha256(open(glb,'rb').read()).hexdigest()
    raw=open(glb,'rb').read(); jl=int.from_bytes(raw[12:16],'little'); X={i:n.get('extras',{}) for i,n in enumerate(json.loads(raw[20:20+jl])['nodes'])}
    res={'glbSha256':sha,'register':[{'id':r[0],'floors':r[1],'owner':r[2],'tolMm':r[3],'source':r[4]} for r in REG],'views':{}}
    for sc in scs:
        pk='/tmp/om_%s_%d.pkl'%(sha[:8],sc)
        if not os.path.exists(pk): subprocess.run(['python3','-I','/home/claude/r121/rlist.py',glb,str(sc),pk],check=True,capture_output=True)
        g=G(pickle.load(open(pk,'rb')),X); v={}
        for rid,fl,own,tol,src,f in REG:
            try: v[rid]=round(f(g),2)
            except KeyError as e: v[rid]=None
        res['views'][str(sc)]=v
    json.dump(res,open(out,'w'),indent=1)
    for sc,v in res['views'].items():
        bad=[(k,v[k]) for k,(own,tol) in {r[0]:(r[2],r[3]) for r in REG}.items() if v[k] is not None and abs(v[k]-own)>tol]
        print(sc,'present',sum(x is not None for x in v.values()),'/',len(v),'FAIL',bad)
