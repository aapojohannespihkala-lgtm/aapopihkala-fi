import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanRecommendationProfile,cleanRecommendationFeedback,setMovieStatusWithFeedback,mergeImport,publicShortlist,rankMovieRecommendations} from '../../src/features/movies/catalog.ts';
const movie=(n,status='library',genres='Action',type='Movie')=>({id:'tt'+String(n).padStart(7,'0'), title:'Title '+n,year:1995,rating:7,runtime:100,type,genres,poster:null,status});
const profile=()=>cleanRecommendationProfile({version:1,history:{Action:9,Fake:1},recent:{'Science fiction':-2},goals:{now:{Action:1},collection:{Drama:1},discovery:{}},selected:{now:['tt0000001','invalid'],collection:[],discovery:[]}});
test('Recommendation profile is bounded and normalized',()=>{
 const p=profile();assert.deepEqual(p.history,{action:1});assert.deepEqual(p.recent,{'sci-fi':-1});assert.deepEqual(p.selected.now,['tt0000001']);
 assert.equal(cleanRecommendationProfile({version:2}),null);
 assert.equal(cleanRecommendationFeedback([{id:'tt0000001',goal:'now',action:'opened'}]).length,0);
});
test('Goal-specific ranking excludes previously dismissed, watched and TV series',()=>{
 const p=profile(),pool=[movie(1),movie(2,'library','Drama'),movie(3,'dismissed'),movie(4,'watched'),movie(5,'library','Action','TV Series')];
 assert.equal(rankMovieRecommendations(pool,'now',p,[],30,[],()=>.5)[0].id,'tt0000001');
 assert.equal(rankMovieRecommendations(pool,'collection',p,[],30,[],()=>.5)[0].id,'tt0000002');
 for(const goal of ['now','collection','discovery'])assert.deepEqual(new Set(rankMovieRecommendations(pool,goal,p,[],30,[],()=>.5).map(m=>m.id)),new Set(['tt0000001','tt0000002']));
});
test('Explicit feedback is separate from rating and survives imports without resurrecting titles',()=>{
 const p=profile(),catalog={version:1,movies:[movie(1),movie(2,'dismissed')],recommendationProfile:p};
 const next=setMovieStatusWithFeedback(catalog,'tt0000001','shortlist','now');
 assert.equal(next.recommendationFeedback.length,1);assert.equal(next.movies.find(m=>m.id==='tt0000001').rating,7);
 assert.equal(setMovieStatusWithFeedback(next,'tt0000001','shortlist','now').recommendationFeedback.length,1);
 const merged=mergeImport(next,[movie(2)],'discovery');assert.equal(merged.recommendationProfile,p);
 assert.equal(merged.movies.find(m=>m.id==='tt0000002').status,'dismissed');
 assert.equal(publicShortlist(next)[0].id,'tt0000001');assert.ok(!('recommendationProfile' in publicShortlist(next)[0]));
});
