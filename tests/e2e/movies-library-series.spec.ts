import { expect, test } from '@playwright/test';
import { isSeriesTitleType, mergeImport, movieCatalogView, parseImdbCsv, publicShortlist, setMovieStatus, setImdbWatchlist, rankMovieRecommendations, cleanRecommendationProfile, cleanMovieClassification, predictMovieGoal, cleanMovieNovelty, predictMovieNovelty, type Catalog, type Movie } from '../../src/features/movies/catalog';
import { handleMoviesRequest, type MoviesEnv } from '../../worker/movies';

const movie = (id: string, type: string, status: Movie['status'] = 'library'): Movie => ({
  id, title: 'Title ' + id, type, status, year: 2005, rating: 7, runtime: 95, genres: '', poster: null,
});
const film = movie('tt1000001', 'Movie', 'shortlist');
const tvMovie = movie('tt1000002', 'TV Movie');
const series = {...movie('tt1000003', 'TV Series', 'shortlist'), origin:'discovery' as const, discoveryOrder: 3, imdbWatchlist:'queued' as const};
const mini = movie('tt1000004', 'TV Mini Series');
const episode = movie('tt1000005', 'TV Episode');
const current: Catalog = {version:1,movies:[film,tvMovie,series]};
const ids = (catalog: Catalog) => catalog.movies.map(m => m.id);
const fresh = movie('tt1000006', 'Movie');

test('series are excluded from all active catalog views without erasing archived decisions', () => {
  for (const type of ['TV Series','TV Mini Series','Mini Series','TV Episode','tvSeries','tvMiniSeries','tvEpisode']) expect(isSeriesTitleType(type)).toBe(true);
  for (const type of ['Movie','TV Movie','Short','TV Special']) expect(isSeriesTitleType(type)).toBe(false);
  expect(ids(movieCatalogView(current))).toEqual([film.id,tvMovie.id]);
  expect(publicShortlist(current).map(m => m.id)).toEqual([film.id]);
  expect(setMovieStatus(current,series.id,'watched')).toBeNull();
  expect(setImdbWatchlist(current,series.id,'confirm')).toBeNull();
  expect(current.movies.find(m => m.id===series.id)).toEqual(series);
});

test('mixed IMDb and JSON imports admit films, not series or episodes', () => {
  for (const kind of ['library','suggested','discovery','imdb-sync'] as const) {
    const next=mergeImport(current,[fresh,mini,episode,{...series,type:'Movie'}],kind);
    expect(next).not.toBeNull();
    expect(ids(movieCatalogView(next!))).toContain(fresh.id);
    expect(ids(next!)).not.toContain(mini.id);
    expect(ids(next!)).not.toContain(episode.id);
    expect(next!.movies.find(m=>m.id===series.id)).toEqual(series);
    expect(mergeImport(current,[mini,episode],kind)).toBe(current);
    expect(mergeImport(current,[mini,{bad:true}],kind)).toBeNull();
  }
  const headers='Const,Title,Year,IMDb Rating,Runtime (mins),Title Type,Genres';
  const lines=[film,tvMovie,mini,series,episode].map(m=>[m.id,m.title,m.year,m.rating,m.runtime,m.type,m.genres].join(','));
  expect(parseImdbCsv([headers,...lines].join('\n')).map(m=>m.id)).toEqual([film.id,tvMovie.id]);
  expect(()=>parseImdbCsv([headers,lines[2]].join('\n'))).toThrow(/TV series/);
});

test('worker filters owner GET, owner mutations and public shortlist but preserves private archival data', async()=>{
  let data=JSON.stringify(current), revision='"one"';
  const env: MoviesEnv = {
    ASSETS: {fetch: async()=>new Response('unused')},
    MOVIES_BUCKET: {
      get: async()=>({size:new TextEncoder().encode(data).length,httpEtag:revision,text:async()=>data}),
      put: async(_key,value)=>{data=value;revision='"two"';return {};},
    },
  };
  const host='https://aapopihkala.fi', api=host+'/current/movies/manage/api/library';
  const verify=async()=>true;
  const get=await handleMoviesRequest(new Request(api),env,verify);
  expect(get.status).toBe(200);
  expect(ids((await get.json()).catalog)).toEqual([film.id,tvMovie.id]);
  const publicGet=await handleMoviesRequest(new Request(host+'/api/current/movies'),env,verify);
  expect((await publicGet.json()).movies.map((m:Movie)=>m.id)).toEqual([film.id]);
  const post=await handleMoviesRequest(new Request(api,{method:'POST',headers:{'content-type':'application/json',origin:host},body:JSON.stringify({revision,action:'import',kind:'imdb-sync',movies:[fresh,mini,episode]})}),env,verify);
  expect(post.status).toBe(200);
  expect(ids((await post.json()).catalog)).toEqual([film.id,tvMovie.id,fresh.id]);
  expect(JSON.parse(data).movies.find((m:Movie)=>m.id===series.id)).toEqual(series);
  const oldCard=await handleMoviesRequest(new Request(api,{method:'POST',headers:{'content-type':'application/json',origin:host},body:JSON.stringify({revision,action:'status',id:series.id,status:'watched'})}),env,verify);
  expect(oldCard.status).toBe(400);
});

test('goal-specific recommendations and explicit owner feedback remain private and persistent',async()=>{
  const action={...movie('tt2000001','Movie'),genres:'Action'};
  const drama={...movie('tt2000002','Movie'),genres:'Drama'};
  const dismissed=movie('tt2000003','Movie','dismissed');
  const watched=movie('tt2000004','Movie','watched');
  const catalog:Catalog={version:1,movies:[action,drama,dismissed,watched,series]};
  const raw={version:1,history:{Action:5},recent:{'Science fiction':-2},goals:{now:{Action:1},collection:{Drama:1},discovery:{}},selected:{now:[action.id,'invalid'],collection:[],discovery:[]}};
  const profile=cleanRecommendationProfile(raw)!;
  expect(profile.history).toEqual({action:1});
  expect(profile.recent).toEqual({'sci-fi':-1});
  expect(profile.selected.now).toEqual([action.id]);
  expect(rankMovieRecommendations(catalog.movies,'now',profile,[],30,[],()=>.5)[0].id).toBe(action.id);
  expect(rankMovieRecommendations(catalog.movies,'collection',profile,[],30,[],()=>.5)[0].id).toBe(drama.id);
  for(const goal of ['now','collection','discovery'] as const)expect(new Set(rankMovieRecommendations(catalog.movies,goal,profile,[],30,[],()=>.5).map(m=>m.id))).toEqual(new Set([action.id,drama.id]));
  let data=JSON.stringify(catalog),revision='"one"',sequence=0;
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('unused')},MOVIES_BUCKET:{
    get:async()=>({size:new TextEncoder().encode(data).length,httpEtag:revision,text:async()=>data}),
    put:async(_key,value)=>{data=value;revision='"'+(++sequence)+'"';return {};},
  }};
  const host='https://aapopihkala.fi',api=host+'/current/movies/manage/api/library';
  const update=(body:Record<string,unknown>,verify=async()=>true,origin=host)=>handleMoviesRequest(new Request(api,{method:'POST',headers:{'content-type':'application/json',origin},body:JSON.stringify({revision,...body})}),env,verify);
  expect((await update({action:'recommendation-profile',profile:raw},async()=>false)).status).toBe(404);
  expect((await update({action:'recommendation-profile',profile:raw},async()=>true,'https://example.com')).status).toBe(403);
  expect((await update({action:'recommendation-profile',profile:raw})).status).toBe(200);
  expect(JSON.parse(data).recommendationProfile).toEqual(profile);
  expect((await update({action:'status',id:action.id,status:'shortlist',goal:'now'})).status).toBe(200);
  expect(JSON.parse(data).recommendationFeedback).toEqual([{id:action.id,goal:'now',action:'shortlist'}]);
  expect(JSON.parse(data).movies.find((m:Movie)=>m.id===action.id).rating).toBe(action.rating);
  expect((await update({action:'status',id:action.id,status:'shortlist',goal:'now'})).status).toBe(200);
  expect(JSON.parse(data).recommendationFeedback).toHaveLength(1);
  expect((await update({action:'import',kind:'discovery',movies:[dismissed]})).status).toBe(200);
  expect(JSON.parse(data).recommendationProfile).toEqual(profile);
  expect(JSON.parse(data).movies.find((m:Movie)=>m.id===dismissed.id).status).toBe('dismissed');
  const publicResponse=await handleMoviesRequest(new Request(host+'/api/current/movies'),env,async()=>true);
  expect(await publicResponse.json()).toEqual({movies:[{id:action.id,title:action.title,year:action.year,rating:action.rating,runtime:action.runtime,poster:null}]});
});

test('private movie classifications weight goals without changing status or resurrecting films',async()=>{
  const primary=movie('tt3000001','Movie');
  const secondary=movie('tt3000002','Movie');
  const inferred=movie('tt3000003','Movie');
  const other=movie('tt3000004','Movie');
  const removed=movie('tt3000005','Movie','dismissed');
  const watched=movie('tt3000006','Movie','watched');
  const future={...movie('tt3000007','Movie'),genres:'Comedy'};
  const model={features:['genre:Comedy','rating'],members:[{intercept:0,coefficients:[1,0]}]};
  const raw={version:1,labels:{
    [primary.id]:{primary:'now',goals:['now']},
    [secondary.id]:{primary:'collection',goals:['collection','now']},
    [other.id]:{primary:'discovery',goals:['discovery']},
    [removed.id]:{primary:'now',goals:['now']},
    [series.id]:{primary:'now',goals:['now']},
    [watched.id]:{primary:'now',goals:['now']},
  },scores:{[primary.id]:[.1,.4,.5],[secondary.id]:[.2,.7,.5],[inferred.id]:[.99,.2,.6],[other.id]:[.99,.1,.4]},predictors:{now:model,collection:model,discovery:model}};
  const classification=cleanMovieClassification(raw)!;
  expect(classification).toBeTruthy();
  expect(cleanMovieClassification({...raw,scores:{[primary.id]:[1.1,.4,.6]}})).toBeNull();
  expect(cleanMovieClassification({...raw,labels:{[primary.id]:{primary:'now',goals:['discovery']}}})).toBeNull();
  expect(cleanMovieClassification({...raw,predictors:{...raw.predictors,now:{features:['unsupported'],members:[{intercept:0,coefficients:[1]}]}}})).toBeNull();
  expect(predictMovieGoal(future,'now',classification)).toBeCloseTo(1/(1+Math.exp(-1)));
  const catalog:Catalog={version:1,movies:[primary,secondary,inferred,other,removed,watched,series,future]};
  for(const goal of ['now','collection','discovery'] as const){
    const ranked=rankMovieRecommendations(catalog.movies,goal,undefined,[],30,[],()=>.5,classification);
    expect(new Set(ranked.map(m=>m.id))).toEqual(new Set([primary.id,secondary.id,inferred.id,other.id,future.id]));
  }
  expect(rankMovieRecommendations(catalog.movies,'now',undefined,[],2,[primary.id,secondary.id],()=>.5,classification).every(m=>![primary.id,secondary.id].includes(m.id))).toBe(true);
  expect(rankMovieRecommendations(catalog.movies,'now',undefined,[],2,[primary.id,secondary.id],()=>.5).every(m=>![primary.id,secondary.id].includes(m.id))).toBe(true);
  let data=JSON.stringify(catalog),revision='"one"',sequence=0;
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('unused')},MOVIES_BUCKET:{
    get:async()=>({size:new TextEncoder().encode(data).length,httpEtag:revision,text:async()=>data}),
    put:async(_key,value)=>{data=value;revision='"'+(++sequence)+'"';return {};},
  }};
  const host='https://aapopihkala.fi',api=host+'/current/movies/manage/api/library';
  const update=(body:Record<string,unknown>,verify=async()=>true,origin=host)=>handleMoviesRequest(new Request(api,{method:'POST',headers:{'content-type':'application/json',origin},body:JSON.stringify({revision,...body})}),env,verify);
  expect((await update({action:'recommendation-classification',classification:raw},async()=>false)).status).toBe(404);
  expect((await update({action:'recommendation-classification',classification:raw},async()=>true,'https://example.com')).status).toBe(403);
  expect((await update({action:'recommendation-classification',classification:{version:2}})).status).toBe(400);
  expect((await update({action:'recommendation-classification',classification:raw})).status).toBe(200);
  expect(JSON.parse(data).recommendationClassification).toEqual(classification);
  expect(JSON.parse(data).movies).toEqual(catalog.movies);
  const rawNovelty={version:1,recentCount:200,genres:{comedy:1},pairs:{},eras:{pre1970:1},runtimes:{under90:0},distribution:[-.5,0,.5,1],scores:{[primary.id]:.8}};
  const novelty=cleanMovieNovelty(rawNovelty)!;
  expect(novelty).toBeTruthy();
  expect((await update({action:'recommendation-novelty',novelty:rawNovelty},async()=>false)).status).toBe(404);
  expect((await update({action:'recommendation-novelty',novelty:rawNovelty},async()=>true,'https://example.com')).status).toBe(403);
  expect((await update({action:'recommendation-novelty',novelty:{...rawNovelty,distribution:[.5,-.5]}})).status).toBe(400);
  expect((await update({action:'recommendation-novelty',novelty:rawNovelty})).status).toBe(200);
  expect(JSON.parse(data).recommendationNovelty).toEqual(novelty);
  expect(JSON.parse(data).recommendationClassification).toEqual(classification);
  expect(JSON.parse(data).movies).toEqual(catalog.movies);
  expect((await update({action:'status',id:primary.id,status:'shortlist',goal:'now'})).status).toBe(200);
  expect((await update({action:'import',kind:'discovery',movies:[removed]})).status).toBe(200);
  expect(JSON.parse(data).recommendationClassification).toEqual(classification);
  expect(JSON.parse(data).movies.find((m:Movie)=>m.id===removed.id).status).toBe('dismissed');
  const get=await handleMoviesRequest(new Request(api),env,async()=>true);
  const ownerPayload=(await get.json()).catalog;
  expect(ownerPayload.recommendationClassification).toEqual(classification);
  expect(ownerPayload.recommendationNovelty).toEqual(novelty);
  const guest=await handleMoviesRequest(new Request(host+'/api/current/movies'),env,async()=>false);
  expect(await guest.json()).toEqual({movies:[{id:primary.id,title:primary.title,year:primary.year,rating:primary.rating,runtime:primary.runtime,poster:null}]});
});

test('all eligible movies are selectable in every intent; direct labels boost odds rather than pinning cards',()=>{
  const pool=Array.from({length:75},(_,i)=>({...movie('tt'+String(4000000+i),i===74?'Short':'Movie'),genres:'Comedy'}));
  const [positive,opposite,none]=pool;
  const model={features:['genre:comedy'],members:[{intercept:0,coefficients:[0]}]};
  const raw={version:1,labels:{
    [positive.id]:{primary:'now',goals:['now']},
    [opposite.id]:{primary:'collection',goals:['collection']},
    [none.id]:{primary:null,goals:[]},
    [pool[74].id]:{primary:null,goals:[]},
  },scores:{},predictors:{now:model,collection:model,discovery:model}};
  const classification=cleanMovieClassification(raw)!;
  for(const goal of ['now','collection','discovery'] as const){
    // Even the last, low-weight direct "none" title is reachable from the full
    // eligible pool, not just a pre-ranked top 30. Likewise every other title.
    for(const target of pool){
      const picks=rankMovieRecommendations(pool,goal,undefined,[],1,[],id=>id===target.id ? .999999 : .000001,classification);
      expect(picks[0].id).toBe(target.id);
    }
    const all=rankMovieRecommendations(pool,goal,undefined,[],100,[],()=>.5,classification);
    expect(new Set(all.map(m=>m.id)).size).toBe(pool.length);
  }
  let state=123456789;
  const random=()=>{state=(1664525*state+1013904223)>>>0;return (state+1)/4294967297};
  let directWins=0,otherWins=0,noneWins=0;
  for(let i=0;i<600;i++){
    const choice=rankMovieRecommendations([positive,opposite,none],'now',undefined,[],1,[],()=>random(),classification)[0];
    if(choice.id===positive.id)directWins++;else if(choice.id===opposite.id)otherWins++;else noneWins++;
  }
  expect(directWins).toBeGreaterThan(420);expect(otherWins).toBeGreaterThan(0);expect(noneWins).toBeGreaterThan(0);
  // Recent batches are excluded from the visible row when possible; if small,
  // exhaust the unseen alternatives and oldest history before the latest one.
  const history=[[pool[0].id,pool[1].id],[pool[2].id,pool[3].id]];
  expect(rankMovieRecommendations(pool,'now',undefined,[],6,history,()=>.5,classification).every(m=>!history.flat().includes(m.id))).toBe(true);
  const small=rankMovieRecommendations(pool.slice(0,5),'now',undefined,[],3,history,()=>.5,classification);
  expect(new Set(small.map(m=>m.id))).toEqual(new Set([pool[4].id,pool[2].id,pool[3].id]));
});

test('novelty uses bounded private aggregate features, exact known percentile and future-title CDF',()=>{
  const known={...movie('tt4100001','Movie'),genres:'Biography, Music',year:1960,runtime:150};
  const future={...known,id:'tt4100002'};
  const common={...future,id:'tt4100003',genres:'Thriller',year:2024,runtime:100};
  const raw={version:1,recentCount:200,genres:{biography:1.5,music:1.5,thriller:-1},pairs:{'biography|music':1.3},eras:{pre1970:1.4,'2020s':-.8},runtimes:{'90-119':-.4,'150plus':1},distribution:[-1,-.5,0,.5,1,1.5],scores:{[known.id]:.9}};
  const novelty=cleanMovieNovelty(raw)!;
  expect(novelty).toBeTruthy();
  expect(predictMovieNovelty(known,novelty)).toBe(.9);
  expect(predictMovieNovelty(future,novelty)).toBeGreaterThan(predictMovieNovelty(common,novelty));
  expect(cleanMovieNovelty({...raw,genres:{music:2.6}})).toBeNull();
  expect(cleanMovieNovelty({...raw,pairs:{'music|biography':1}})).toBeNull();
  expect(cleanMovieNovelty({...raw,distribution:[1,0]})).toBeNull();
  expect(cleanMovieNovelty({...raw,scores:{[known.id]:1.1}})).toBeNull();
});
test('Discover favors unusual but relevant films and Must-see concentrates fit more than Right now',()=>{
  const high={...movie('tt4200001','Movie'),genres:'Drama'},low={...movie('tt4200002','Movie'),genres:'Drama'};
  const model={features:['genre:drama'],members:[{intercept:0,coefficients:[0]}]};
  const classification=cleanMovieClassification({version:1,labels:{tt4200003:{primary:null,goals:[]}},scores:{[high.id]:[.92,.92,.6],[low.id]:[.3,.3,.6]},predictors:{now:model,collection:model,discovery:model}})!;
  const novelty=cleanMovieNovelty({version:1,recentCount:200,genres:{},pairs:{},eras:{},runtimes:{},distribution:[0],scores:{[high.id]:.85,[low.id]:.15}})!;
  function wins(goal:'now'|'collection'|'discovery'){
    let state=12345678,highWins=0;
    const random=()=>{state=(1664525*state+1013904223)>>>0;return (state+1)/4294967297};
    for(let i=0;i<800;i++){
      const pick=rankMovieRecommendations([high,low],goal,undefined,[],1,[],()=>random(),classification,novelty)[0];
      if(pick.id===high.id)highWins++;
    }
    return highWins;
  }
  const now=wins('now'),mustSee=wins('collection'),discover=wins('discovery');
  expect(mustSee).toBeGreaterThan(now);
  expect(discover).toBeGreaterThan(650);
  expect(mustSee).toBeLessThan(800);
  expect(discover).toBeLessThan(800);
  for(const goal of ['now','collection','discovery'] as const){
    expect(rankMovieRecommendations([high,low],goal,undefined,[],1,[],id=>id===low.id ? .999999 : .000001,classification,novelty)[0].id).toBe(low.id);
    expect(rankMovieRecommendations([high,low],goal,undefined,[],1,[[high.id]],()=>.5,classification,novelty)[0].id).toBe(low.id);
  }
});
