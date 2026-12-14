import test from 'node:test';
import assert from 'node:assert/strict';
import {
  encodeCameraViewFragment, decodeCameraViewFragment, makeCameraViewLink,
  cameraLinkSourceMatches, cameraSceneIndexForView,
} from '../../src/scripts/privateModelCameraPermalink.mjs';

const sha = 'a'.repeat(64);
const persp = {sha256:sha, kind:'persp', target:[1.25, 2.5, -3],
  offset:[0, 0, 1], halfHeight:4.125, distance:0};
const iso = {...persp,kind:'iso',offset:[0,1,0],distance:14.5};

test('T74: perspective and isometric poses round-trip with model hash', () => {
  for (const pose of [persp,iso]) {
    const fragment=encodeCameraViewFragment(pose);
    assert.ok(fragment.startsWith('#cam='));
    assert.deepEqual(decodeCameraViewFragment(fragment),pose);
    assert.ok(fragment.length < 450);
  }
});
test('T74: bookmark contains fragment, never camera position in query', () => {
  const link=makeCameraViewLink('https://example.test/private-model/',persp);
  const u=new URL(link);
  assert.equal(u.pathname,'/private-model/');
  assert.equal(u.search,'');
  assert.deepEqual(decodeCameraViewFragment(u.hash),persp);
});
test('T74: query parameters and other fragment workflows are rejected', () => {
  assert.equal(makeCameraViewLink('https://example.test/private-model/?review=source',persp),null);
  assert.equal(makeCameraViewLink('https://example.test/private-model/#workTestImport=x',persp),null);
  assert.equal(makeCameraViewLink('http://external.example/private-model/',persp),null);
  assert.equal(decodeCameraViewFragment('#workTestImport=abc'),null);
});
test('T74: wrong version, malformed hash, or extra fragment key fail closed', () => {
  const frag=encodeCameraViewFragment(persp);
  assert.equal(decodeCameraViewFragment(frag.replace('v1','v2')),null);
  assert.equal(decodeCameraViewFragment(frag+'&workTestImport=x'),null);
  assert.equal(decodeCameraViewFragment(frag.slice(0,-8)),null);
  assert.equal(decodeCameraViewFragment('#cam=%ZZ'),null);
});
test('T74: coordinates and direction must be finite bounded and nondegenerate', () => {
  for (const pose of [
    {...persp,target:[NaN,0,0]},
    {...persp,target:[10001,0,0]},
    {...persp,offset:[0,0,0]},
    {...persp,offset:[2,0,0]},
    {...persp,halfHeight:0},
    {...persp,kind:'iso',distance:0},
    {...persp,sha256:'b'.repeat(63)},
  ]) assert.equal(encodeCameraViewFragment(pose),null);
});
test('T74: source hash is an exact binding, not a way to authorize other sources', () => {
  const decoded=decodeCameraViewFragment(encodeCameraViewFragment(persp));
  assert.equal(decoded.sha256,sha);
  assert.notEqual(decoded.sha256,'b'.repeat(64));
});
test('T74: an existing camera bookmark can be deliberately refreshed', () => {
  const first=makeCameraViewLink('https://example.test/private-model/',persp);
  const second=makeCameraViewLink(first,{...persp,target:[3,2,1]});
  assert.deepEqual(decodeCameraViewFragment(new URL(second).hash).target,[3,2,1]);
});


const pinned = 'c80-r187-3a42d9e5-v12a-d-sahkokalusteet-vq-sc18701-sc18704-work-test';
const sourceGate = {
  sourceKind: 'work-test', candidateId: pinned, selectedCandidateId: pinned,
  expectedCandidateId: pinned, loadedSha256: sha, expectedSha256: sha,
  activeView: 'dNormal',
};

test('T74: source gate accepts all four mounted R187 views after authenticated load', () => {
  for (const activeView of ['dNormal', 'dService', 'upperNormal', 'upperService'])
    assert.equal(cameraLinkSourceMatches({...sourceGate, activeView}), true, activeView);
});

test('T74: CURRENT switch and stale dropdown never authorize a R187 bookmark', () => {
  assert.equal(cameraLinkSourceMatches({...sourceGate, sourceKind: 'current'}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, sourceKind: 'current',
    loadedSha256: 'b'.repeat(64)}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, loadedSha256: 'b'.repeat(64)}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, candidateId: 'other-work-test'}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, selectedCandidateId: 'other-work-test'}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, activeView: null}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, activeView: 'historical-scene'}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, expectedSha256: ''}), false);
});

test('T74: failed CURRENT fallback is denied, manual R187 reload restores eligibility', () => {
  const duringFallback = {...sourceGate, sourceKind: 'current',
    candidateId: undefined, activeView: null};
  assert.equal(cameraLinkSourceMatches(duringFallback), false);
  assert.equal(cameraLinkSourceMatches({...duringFallback, sourceKind: 'work-test',
    candidateId: pinned, activeView: 'upperNormal'}), true);
});

test('T74: source gate rejects missing identity or forged candidate', () => {
  assert.equal(cameraLinkSourceMatches(), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, expectedCandidateId: ''}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, expectedCandidateId: null}), false);
  assert.equal(cameraLinkSourceMatches({...sourceGate, expectedCandidateId: 'other'}), false);
});

const v2Views = {dNormal:1422, dService:1423, upperNormal:1424, upperService:1425};

test('T74 v2: all four SHA-locked R187 scene roles survive camera links', () => {
  for (const [view,sceneIndex] of Object.entries(v2Views)) {
    assert.equal(cameraSceneIndexForView(view), sceneIndex);
    for (const pose of [persp, iso]) {
      const scoped = {...pose,view,sceneIndex};
      const fragment = encodeCameraViewFragment(scoped);
      assert.ok(fragment.startsWith('#cam=v2%7C'));
      assert.ok(fragment.length < 450);
      assert.deepEqual(decodeCameraViewFragment(fragment),scoped);
      const link = makeCameraViewLink('https://example.test/private-model/',scoped);
      assert.equal(new URL(link).search,'');
      assert.deepEqual(decodeCameraViewFragment(new URL(link).hash),scoped);
    }
  }
});

test('T74 v2: incomplete, unknown or mismatched role and glTF index fail closed', () => {
  const scoped={...persp,view:'upperService',sceneIndex:1425};
  for (const bad of [
    {...scoped,sceneIndex:1422},
    {...scoped,view:'upperNormal'},
    {...scoped,sceneIndex:0},
    {...scoped,view:'__scene18704'},
    {...scoped,view:'__proto__'},
    {...scoped,sceneIndex:null},
    {...persp,view:'dNormal'},
    {...persp,sceneIndex:1422},
  ]) assert.equal(encodeCameraViewFragment(bad),null);
  const parts=new URLSearchParams(encodeCameraViewFragment(scoped).slice(1)).get('cam').split('|');
  for (const [i,value] of [[3,'dNormal'],[4,'1424'],[4,'01425'],[4,'-1'],[0,'v3']]) {
    const bad=[...parts];bad[i]=value;
    assert.equal(decodeCameraViewFragment('#cam='+encodeURIComponent(bad.join('|'))),null);
  }
  assert.equal(cameraSceneIndexForView('__proto__'),null);
  assert.equal(decodeCameraViewFragment('#cam=v2'),null);
});

test('T74 v1: legacy bookmarks keep camera-only shape, no invented scene authorization', () => {
  const fragment=encodeCameraViewFragment(persp);
  assert.ok(fragment.startsWith('#cam=v1%7C'));
  const parsed=decodeCameraViewFragment(fragment);
  assert.deepEqual(parsed,persp);
  assert.equal(Object.hasOwn(parsed,'view'),false);
  assert.equal(Object.hasOwn(parsed,'sceneIndex'),false);
});
