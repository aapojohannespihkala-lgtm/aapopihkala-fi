import { expect, test } from '@playwright/test';
import { isSeriesTitleType, mergeImport, movieCatalogView, parseImdbCsv, publicShortlist, setMovieStatus, setImdbWatchlist, type Catalog, type Movie } from '../../src/features/movies/catalog';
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
