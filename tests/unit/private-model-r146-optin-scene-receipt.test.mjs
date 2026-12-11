import assert from 'node:assert/strict';
import test from 'node:test';
import {inflateSync} from 'node:zlib';
import {R146_OPTIN_GLB_SHA256, R146_R141_PARENT_SHA256, R146_R141_ZIP_ID,
  r146OptInSceneReceipt} from '../../src/scripts/privateModelR146OptInSceneReceipt.mjs';

// Compressed root-ID lists, derived from the verified original R146 GLB.
// No original mesh, materials, model bytes, credentials or private photos enter the repo.
const ROOTS_BOTH_Z = 'eNoFwQl0TFcYAGCxtaVEJcjsZuYlZDLv3Tud8fL0zv//Uz2ldkKcLkoXS5TaORUSShFF6KKhrZaqUxJBUZxSu5CFCLIgsu+SkD1KtN9n1q3ml73ZXofNz+W0dXYptkYvtzV5Q33z3VGBQ3Vr3IWmItNK/qa0PzDM4DTIBsXADNxQqavAUlOZqdxUYVrE1vNKU5E1FqtM1aYaU7E1X5fAn+tG6N/Rn9df0DfYG+1N9mZ7i73V3mZvt2/gG3kc38S/5pv5Fr6V/42DfG3eRJNqSzYNk6L5Kh7DY/kIiywt5ZqtxFpqrbbWWh9bFSne1mh9SwqiXbajWjNdgx+1s1hjX8FHSEv4VO0HvoYflJKkmdox6bh0QproXtw7GFMhDSTMgBtwEzLhFmTBbbgDdyEbciAX8uAe3IcHkA8PoQAKoQiKoQRKoQzKoQIqoQqqoQYeQS3UQT08hifQAI3QBM3QAq3QBu3wFP6FZ/AcOuAF/Aed0A87Yxfsit2wO76EL+Mr2AN74qvYC3ujP/bB17AvBmAg9sP+OACDUId6NKARTWhGCw5EK9rQjsJYIMKcD8Vizpw/ycOYXh4sR7relifLJ9xT5Qg2id1kvbxnqTvt5PPcF423xDVjeuB1Y2ZgR79pWqoxvX9GfyalGdNFuvE4naC/6CSdomW65brVeJqO6qdo+3URhgxjh26kfpR+Bw9zzAyeFTw7OCq4yFxsLjGXmsvM5ebn5igWZnnX8p7lfQuXFC1L7Kc6e729UW1SQ6Wl0lfa6RBrSLRkD5mhRWp7NbOvW/ie0L2h+0J7Oqy+AEegY7m2TFuqBTl0jiXaYm2RZnKYHQu1Bdp8zeawOz7X5mlztWmu6a6FbJY22PmNOto5xjnWOc453jnBOdEZ4ZzknOxMch9yJ7sPu4+4q1g1q2GPWC2rY/XsMfOX+8hR8hw5Rn6q+oXHy7vlVvV7NVVOk9PlOWoBv+2ZxQo82Z4whSv+aoSyRFmlxCixympljSL5gn3rFFXOV8a5Atgc1qy0K5fcIT6VhTONDWVvMMHqcR1fy9ezDWwji2PbhazdYdksl91lOSyPBXEjjxe7+Da+ndt83/IiUSiqvQ5fjhjvmuCa6IpwJWk7RINahx9oqTyX5/EsXsjv8d6uZE+xx+BLcH2mZoir7kx3h7uXx+3zF4mew56TnkxPy5AUT6onw5Pnmc2KPAnaEG2AOpAK8Jn3O8F9H6qR6kh1lDpaHaOOVcerf1C02jX8P+8L73m0hMeJnaK71obt+BQP0EFKJD8wkonM1EP0EZPBJGQhxDAxXETCz2K3+EX8KvaIveI3sU/8Lg6IgyJRJEISHII2EeBNokOUTIfpCB2lP+kY5SNHF76ObvTgEOwE6XSVUugaXadUisA02omROAX/oXN0ni7QRbpEl+kKTceP8GP8BD/FGXif7lI25VAu5VEs3KM18CWshQy6QTcpk25RFt2mO7QZtsBWiIdtsB2qqZTKqJwqqJLmYhUdwPm4AB9QPj2kAiqkIiqmEvoCV2A0rsRVGIMpOA1SIAQH4QU8hcPxCl7CyxhMEsXhJtyMWzCEMvEMnsNszMInlIGdyI86UxfqSt2oLwWQhQbRYEqgM/SIaqmOGqiFWqmN7D7m+x/UkvRd';
const ROOTS_2F_Z = 'eNoBqgFV/g08vD8GP5gwbDPBHNA7xxzLFMgczxT9FV44yRzLFswWLyTKHMs7yxwwQLM/tD+1P7Y/tz91GXYZfz64P7AaVjilGVIbzBz9GUkaShqVMCsqZSVmJWclaCXgHuEe4h7jHuQe5R78HmgvKx9YH1kfWh8wJC440TulP+0j7iPyNvM2KSR0JIQ4uCYhJnokIyZkOFU4oTgeQCBAoCmhKaMpCyohQBMqFCp2OHU4dDgYKhkqczhyOHE4HSoeKnA4bzhuOCIqIyptOGw4azheMV8xcC9mOCgskTZLLEwsTSxOLE8sUCxRLFIsUyxULKszrDOtM64zrzPoL+kv6i/rL+wv7S/uL+8vDy0QLWgtaS19Lfk2ATeOLZ0tajeUNs8tyS3KLcstxjTJNMw09TUPNl02Ui5zLoMuNi1OMRMvaS+FL4Yvhy+IL9Iv1C/WL9gvGDAcMI8wkDAiQJIw4DvpPE8xUDFRMVIxqzi2NNcw2DDRMNkwG0CXMao0zDvFM/0zDTR6Nhc2ID/2NgQ3mDsHOLI7tDu2O/c7EzyrP6w/rT+uP68/sD+xP7I/3D4vQLGnl7w=';
const unpack = encoded => {
  const b = inflateSync(Buffer.from(encoded, 'base64'));
  assert.equal(b.length % 2, 0);
  return Array.from({length: b.length / 2}, (_, i) => b.readUInt16LE(2 * i));
};
const originalChildren = [16077,16078,14418,13333,13334,13336,13862,13863,13887,16433,
  13866,13888,13868,13869,13889,13871,13872,13890,13874,13875,13891,13877,13878,
  13892,13880,13881,13893,13883,13884,13894];
const before = unpack(ROOTS_BOTH_Z).map(n => n === 16435 ? 16434 : n);
const after = unpack(ROOTS_BOTH_Z), floor = unpack(ROOTS_2F_Z);
const bothName = 'Ylisrinne_R146_D2F_NORTH_K5_UPPER_UNVERIFIED_OFF_BOTH_WORK_TEST_HOST_HOLD__scene14601';
const floorName = 'Ylisrinne_R146_D2F_NORTH_K5_UPPER_UNVERIFIED_OFF_2F_WORK_TEST_HOST_HOLD__scene14602';

function fixture() {
  const scenes = Array.from({length:1301}, () => ({nodes: []}));
  const metadata = (sourceScene,newRoofRootNode) => ({
    r146:true, sourceScene, sourceZipDriveId:R146_R141_ZIP_ID,
    hostSource:'UNVERIFIED', upperRoofHost:'UNTOUCHED_UNMAPPED', upperShaft:'UNMODELED_SOURCE_HOLD',
    northX:'TRIAL_UNMEASURED', roofHost:'SOURCE_HOLD', CURRENT:false, HUMAN_REVIEW:'NOT_RUN',
    newRoofRootNode,
  });
  scenes[1297] = {nodes:[...before]};
  scenes[1298] = {nodes:[...floor]};
  scenes[1299] = {name:bothName,nodes:[...after],extras:metadata(1297,16435)};
  scenes[1300] = {name:floorName,nodes:[...floor],extras:metadata(1298,null)};
  const nodes=Array.from({length:16436},()=>({}));
  nodes[16434]={children:[...originalChildren]};
  nodes[16435]={children:originalChildren.filter(n => n !== 13862)};
  return {scenes,nodes,meshes:new Array(6507),accessors:new Array(14140)};
}
const receipt = (json,index,loaded=R146_OPTIN_GLB_SHA256,expected=R146_OPTIN_GLB_SHA256) =>
  r146OptInSceneReceipt(json,loaded,expected,index);

test('authentic R146 BOTH + 2F stay source-only and preserve R141/K17 geometry selection',()=>{
  const j=fixture();
  assert.equal(before.length,666);
  assert.equal(after.length,666);
  assert.equal(floor.length,213);
  const a=receipt(j,1299), b=receipt(j,1300);
  assert.equal(a?.floor,'BOTH');
  assert.equal(b?.floor,'2F');
  assert.equal(a?.removedActiveLegacyNode,13862);
  assert.equal(b?.removedActiveLegacyNode,null);
  assert.equal(a?.parentSha256,R146_R141_PARENT_SHA256);
  for(const x of [a,b]) {
    assert.equal(x.stage,'WORK_TEST_HOST_HOLD');
    assert.equal(x.current,false);
    assert.equal(x.asBuilt,false);
    assert.equal(x.publishReady,false);
    assert.equal(x.physicalRoofHostVerified,false);
  }
  assert.equal(receipt(j,1298),null,'prior R141 scene not R146');
});

test('wrong SHA and scene/roots cannot turn the opt-in into a publishable source',()=>{
  const j=fixture();
  assert.equal(receipt(j,1299,'0'.repeat(64)),null);
  assert.equal(receipt(j,1299,R146_OPTIN_GLB_SHA256,'0'.repeat(64)),null);
  assert.equal(receipt(j,1271),null);
  j.scenes[1299].nodes.reverse(); assert.equal(receipt(j,1299),null,'root order fingerprint');
  j.scenes[1299].nodes.reverse();
  j.scenes[1299].extras.CURRENT=true; assert.equal(receipt(j,1299),null);
  j.scenes[1299].extras.CURRENT=false;
  j.scenes[1299].extras.roofHost='VERIFIED'; assert.equal(receipt(j,1299),null);
  j.scenes[1299].extras.roofHost='SOURCE_HOLD';
  j.scenes[1299].name='fake__scene14601'; assert.equal(receipt(j,1299),null);
});

test('north upper wall cannot re-enter R146 and 2F must stay exactly inherited',()=>{
  const j=fixture();
  j.nodes[16435].children.splice(6,0,13862);
  assert.equal(receipt(j,1299),null,'forbidden detached upper K5 wall active');
  j.nodes[16435].children.splice(6,1);
  assert.ok(receipt(j,1299));
  j.scenes[1300].nodes=[...j.scenes[1300].nodes].reverse();
  assert.equal(receipt(j,1300),null,'2F root parity');
});
