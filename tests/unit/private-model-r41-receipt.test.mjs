import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {
  C80_R41_SOURCE, C80_R41_VIEWS, C80_R41_WORK_TEST_ID,
  C80_R39_SOURCE, C80_R31_REVIEW_ROLES,
  isC80R32HSceneSource, r31ViewerLayerSceneReceipt, r31WorkTestReview,
} from '../../src/scripts/privateModelC80R31ReviewRuntime.mjs';
import {c80R31Scene752RootsFnv32} from '../../src/scripts/privateModelC80R31Scene752SourceReceipt.mjs';
import {r31ViewerSourceCapabilities} from '../../src/scripts/privateModelR31SourceCapabilities.mjs';
import {R41_ELECTRICAL_NETWORK_ROOTS} from '../../src/scripts/privateModelConcealedTechnicalPresentation.mjs';

// R41 scene lists were checked against the 29.11.2026 original Drive ZIP GLB:
// R39 scene roots in unchanged order, 14337/14338 -> 14348/14349,
// and the canonical KP011 A1 west-ladder root appended for BOTH or 2F.
const base=JSON.parse(readFileSync(new URL('../fixtures/private-model-r39-scene-roots.json',import.meta.url),'utf8'));
const SHA='0cc6f4958e3d9d1486ff6a796e0df8f453c6ce258863afe786f6f57f3a23951f';
const FNV=['4fa6c6e2','3570cc40','8ed40d08','8a2af8c1'];
function fixtureJson() {
  const s=C80_R41_SOURCE;
  const scenes=Array.from({length:s.sceneCount},()=>({name:'unselected',nodes:[]}));
  for(const [k,view] of Object.entries(C80_R41_VIEWS)) {
    const parent=k==='dNormal'?917:k==='dService'?918:k==='upperNormal'?919:920;
    const roots=base.scenes[parent].nodes.map(n=>n===14337?14348:n===14338?14349:n);
    roots.push(view.floor==='BOTH'?14342:14343);
    scenes[view.sceneIndex]={name:view.name,nodes:roots,extras:{current:false,asBuilt:false}};
  }
  return {scene:s.defaultScene,asset:{extras:{...base.asset}},
    scenes,nodes:Array.from({length:s.nodeCount},()=>({})),
    meshes:Array.from({length:s.meshCount},()=>({})),
    materials:Array.from({length:s.materialCount},()=>({})),
    accessors:Array.from({length:s.accessorCount},()=>({})),
    bufferViews:Array.from({length:s.bufferViewCount},()=>({}))};
}
test('R41 original ZIP/GLB identity and append-only scene receipts remain SHA locked',()=>{
  const s=C80_R41_SOURCE,j=fixtureJson();
  assert.equal(s.glbSha256,SHA);
  assert.equal(s.glbBytes,72812208);
  assert.equal(s.zipDriveId,'1cXjFg5PO6WjAmh7nssP36cB94VXFblYS');
  assert.equal(s.zipSha256,'79683b5314422fa093d8aaec4b2d14564684a33b364d1c8a0bcd132a6fe9e4b4');
  assert.equal(s.baseGlbSha256,'777bfa76ce0f5592cd114ae658c95344e2c760549971dfc4b5c198b47c88a854');
  assert.deepEqual([s.sceneCount,s.nodeCount,s.meshCount,s.materialCount,s.accessorCount,s.bufferViewCount],
    [929,14350,5517,861,12180,12187]);
  assert.equal(s.defaultScene,292);
  for(const [i,view] of Object.values(C80_R41_VIEWS).entries()){
    const roots=j.scenes[view.sceneIndex].nodes;
    assert.equal(view.sceneIndex,925+i);
    assert.equal(roots.length,view.rootCount);
    assert.equal(c80R31Scene752RootsFnv32(roots),FNV[i]);
    assert.equal(view.rootFnv32,FNV[i]);
    assert.ok(roots.includes(view.floor==='BOTH'?14342:14343));
    assert.ok(!roots.includes(14337)&&!roots.includes(14338));
    assert.equal(roots.includes(14348),view.floor==='BOTH');
    assert.ok(roots.includes(14349));
    assert.ok(isC80R32HSceneSource(j,SHA,view.sceneIndex,view.role,view.floor));
    assert.ok(r31ViewerLayerSceneReceipt(j,SHA,view.sceneIndex));
    assert.ok(C80_R31_REVIEW_ROLES[view.role]);
  }
  assert.equal(isC80R32HSceneSource(j,C80_R39_SOURCE.glbSha256,925,C80_R41_VIEWS.dNormal.role,'BOTH'),false);
  j.scenes[927].nodes.pop();
  assert.equal(isC80R32HSceneSource(j,SHA,927,C80_R41_VIEWS.upperNormal.role,'2F'),false);
  j.scenes[927].nodes.push(14343);
  j.asset.extras.ModelStage='CURRENT';
  assert.equal(isC80R32HSceneSource(j,SHA,925,C80_R41_VIEWS.dNormal.role,'BOTH'),false);
});
test('R41 registry and technical network nodes retain verified roles, not as-built authority',()=>{
  const registry=JSON.parse(readFileSync(new URL('../../.github/work-test-candidates.json',import.meta.url),'utf8'));
  assert.equal(registry.candidates[C80_R41_WORK_TEST_ID].driveFileId,C80_R41_SOURCE.zipDriveId);
  const worker=readFileSync(new URL('../../worker/privateWorkTest.ts',import.meta.url),'utf8');
  assert.ok(worker.includes(`id: '${C80_R41_WORK_TEST_ID}'`));
  assert.ok(worker.includes(`expectedSha256: '${SHA}'`));
  const source=r31WorkTestReview({id:C80_R41_WORK_TEST_ID,path:`/private-model/work-test/${C80_R41_WORK_TEST_ID}.glb`});
  assert.equal(source.source,C80_R41_SOURCE);
  assert.equal(r31ViewerSourceCapabilities(SHA).label,'R41 0cc6f495 (scene925)');
  assert.deepEqual(R41_ELECTRICAL_NETWORK_ROOTS.map(x=>[x.node,x.semantic[2]]),[
    [14348,'R39T2_SWITCH_GROUP_BEST_ESTIMATE'],
    [14349,'R39T2_SWITCH_GROUP_BEST_ESTIMATE']]);
  assert.equal(C80_R41_SOURCE.electricalNetworkRoots[0],14348);
  assert.equal(C80_R41_SOURCE.electricalNetworkRoots[1],14349);
});
