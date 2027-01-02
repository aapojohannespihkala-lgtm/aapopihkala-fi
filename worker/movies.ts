import {verifyPrivateModelAccessToken} from './privateModel';
import { verifiedOwnerIndexCookie } from './ownerIndexSession';
import {initialCatalog,isRecord,isMovieStatus,mergeImport,publicShortlist,setMovieStatus,setImdbWatchlist,cleanMovie,cleanPoster,needsPosterLookup,isMovieLibraryEntry,movieCatalogView,cleanRecommendationProfile,cleanRecommendationFeedback,cleanMovieClassification,cleanMovieNovelty,setMovieStatusWithFeedback,type Catalog,type Movie} from '../src/features/movies/catalog';

import {initialGizmo,cleanGizmo,mergeGizmo,changeGizmo,type GizmoCatalog,type GizmoMovie} from '../src/features/movies/gizmo';

type ObjectBody={size:number;httpEtag:string;text():Promise<string>};
type MoviesBucket={
  get(key:string):Promise<ObjectBody|null>;
  put(key:string,value:string,options:{onlyIf:Headers;httpMetadata:{contentType:string;cacheControl:string}}):Promise<unknown|null>;
};
export type MoviesEnv={
  ASSETS:{fetch(request:Request):Promise<Response>};
  MOVIES_BUCKET?:MoviesBucket;
  CF_ACCESS_TEAM_DOMAIN?:string;
  CF_MOVIES_ACCESS_AUD?:string;
  CF_GIZMO_ACCESS_AUD?:string;
  GIZMO_GUEST_EMAIL?:string;
  MOVIES_OWNER_EMAIL?:string;
  MOVIES_TMDB_READ_TOKEN?:string;
};
const PUBLIC='/api/current/movies';
const MANAGE='/current/movies/manage';
const API=MANAGE+'/api/library';
const KEY='library-v1.json';
const GIZMO_API=MANAGE+'/api/gizmo';
const SHARED='/current/movies/gizmo';
const SHARED_API=SHARED+'/api';
const GIZMO_KEY='gizmo-v1.json';
const MAX_BYTES=900_000;
const POSTER_BATCH=8;
const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow, noarchive','Referrer-Policy':'no-referrer'};
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers});
const notFound=()=>reply({error:'Not found'},404);
export const isMoviesPath=(path:string)=>path===PUBLIC||path===MANAGE||path.startsWith(MANAGE+'/')||path===SHARED||path.startsWith(SHARED+'/');
export const ownerClaimError=(payload:{email?:string;sub?:string},owner:string|undefined)=> {
  const expected=owner?.trim().toLowerCase();
  return expected&&payload.sub&&payload.email?.toLowerCase()===expected?null:'movies-owner';
};
export async function verifyMoviesOwner(request:Request,env:MoviesEnv) {
  if(!env.MOVIES_OWNER_EMAIL||!env.CF_MOVIES_ACCESS_AUD)return false;
  return verifyPrivateModelAccessToken(request,env.CF_ACCESS_TEAM_DOMAIN,env.CF_MOVIES_ACCESS_AUD,payload=>ownerClaimError(payload,env.MOVIES_OWNER_EMAIL));
}
export const sharedGizmoClaimError=(payload:{email?:string;sub?:string},guest:string|undefined,owner:string|undefined)=>{
  const allowed=[guest,owner].flatMap(value=>value?.trim()?[value.trim().toLowerCase()]:[]);
  return guest?.trim()&&payload.sub&&payload.email&&allowed.includes(payload.email.toLowerCase())?null:'gizmo-guest';
};
export async function verifySharedGizmo(request:Request,env:MoviesEnv){
  if(!env.GIZMO_GUEST_EMAIL?.trim()||!env.CF_GIZMO_ACCESS_AUD?.trim()||new URL(request.url).hostname!=='aapopihkala.fi')return false;
  return verifyPrivateModelAccessToken(request,env.CF_ACCESS_TEAM_DOMAIN,env.CF_GIZMO_ACCESS_AUD,payload=>sharedGizmoClaimError(payload,env.GIZMO_GUEST_EMAIL,env.MOVIES_OWNER_EMAIL));
}
const readCatalog=async(bucket:MoviesBucket,shortlistOnly=false):Promise<{catalog:Catalog;revision:string|null}>=>{
  const object=await bucket.get(KEY);
  if(!object)return {catalog:initialCatalog(),revision:null};
  if(object.size>MAX_BYTES)throw new Error('size');
  const raw:unknown=JSON.parse(await object.text());
  if(!isRecord(raw)||raw.version!==1||!Array.isArray(raw.movies)||raw.movies.length>3000)throw new Error('shape');
  // Validate persisted fields and uniqueness, not arbitrary supplied object keys.
  const movies:Movie[]=[];const ids=new Set<string>();
  for(const entry of raw.movies){
    if(!isRecord(entry)||!isMovieStatus(entry.status))throw new Error('status');
    if(shortlistOnly&&entry.status!=='shortlist')continue;
    const movie=cleanMovie(entry,entry.status,true);
    if(!movie||ids.has(movie.id))throw new Error('movie');
    movies.push(movie); ids.add(movie.id);
  }
  const profile=shortlistOnly?null:cleanRecommendationProfile(raw.recommendationProfile);
  const feedback=shortlistOnly?[]:cleanRecommendationFeedback(raw.recommendationFeedback);
  const classification=shortlistOnly?null:cleanMovieClassification(raw.recommendationClassification);
  const novelty=shortlistOnly?null:cleanMovieNovelty(raw.recommendationNovelty);
  return {catalog:{version:1,movies,...(profile?{recommendationProfile:profile}:{}),...(feedback.length?{recommendationFeedback:feedback}:{}),...(classification?{recommendationClassification:classification}:{}),...(novelty?{recommendationNovelty:novelty}:{})},revision:object.httpEtag};
};
async function readJson(request:Request):Promise<unknown> {
  const type=request.headers.get('content-type')?.split(';')[0];
  const length=request.headers.get('content-length');
  if(type!=='application/json'||(length&&Number(length)>MAX_BYTES)||!request.body)throw new Error('request');
  const reader=request.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
  const chunks:string[]=[];let total=0;
  const deadline=Date.now()+5000;let timer:ReturnType<typeof setTimeout>|undefined;
  try {
    for(;;){
      const remaining=deadline-Date.now();if(remaining<=0)throw new Error('timeout');
      const item=await Promise.race([reader.read(),new Promise<null>(resolve=>{timer=setTimeout(()=>resolve(null),remaining);})]);
      clearTimeout(timer);
      if(!item)throw new Error('timeout');
      if(item.done){chunks.push(decoder.decode());break;}
      total+=item.value.byteLength;if(total>MAX_BYTES)throw new Error('size');
      chunks.push(decoder.decode(item.value,{stream:true}));
    }
    return JSON.parse(chunks.join(''));
  } finally {clearTimeout(timer);void reader.cancel().catch(()=>undefined);}
}
type PosterFetch=(input:string,init:RequestInit)=>Promise<Response>;
type PosterResult={id:string;poster:string|null;retry:boolean};
// Fixed TMDB host and an existing, validated IMDb ID; never forward private status or ratings.
async function lookupPoster(movie:Movie,token:string,fetcher:PosterFetch):Promise<PosterResult>{
  try{
    const response=await fetcher('https://api.themoviedb.org/3/find/'+movie.id+'?external_source=imdb_id&language=en-US',{
      headers:{Accept:'application/json',Authorization:'Bearer '+token},signal:AbortSignal.timeout(6000),
    });
    if(response.status===404)return {id:movie.id,poster:null,retry:false};
    if(!response.ok)return {id:movie.id,poster:null,retry:true};
    const payload:unknown=await response.json();
    if(!isRecord(payload)||!Array.isArray(payload.movie_results)||!Array.isArray(payload.tv_results))return {id:movie.id,poster:null,retry:true};
    // IMDb external IDs disambiguate title names. Respect the media type; never guess by title.
    const expected=/TV Series|Mini Series|TV Mini Series/i.test(movie.type)?payload.tv_results:payload.movie_results;
    const match=expected.length===1&&isRecord(expected[0])?expected[0]:null;
    const path=typeof match?.poster_path==='string'?match.poster_path:'';
    const poster=cleanPoster('https://image.tmdb.org/t/p/w500'+path);
    return {id:movie.id,poster,retry:false};
  }catch{return {id:movie.id,poster:null,retry:true};}
}
async function readGizmo(bucket:MoviesBucket):Promise<{catalog:GizmoCatalog;revision:string|null}>{
  const object=await bucket.get(GIZMO_KEY);
  if(!object)return {catalog:initialGizmo(),revision:null};
  if(object.size>MAX_BYTES)throw new Error('size');
  const raw:unknown=JSON.parse(await object.text());
  if(!isRecord(raw)||raw.version!==1||!Array.isArray(raw.movies)||raw.movies.length>1000)throw new Error('shape');
  const movies:GizmoMovie[]=[],ids=new Set<string>();
  for(const entry of raw.movies){
    const movie=cleanGizmo(entry,true);
    if(!movie||ids.has(movie.id))throw new Error('gizmo movie');
    movies.push(movie);ids.add(movie.id);
  }
  return {catalog:{version:1,movies},revision:object.httpEtag};
}
// This handler is reached only after the same Movies owner JWT check. Separate R2 key, revision and feedback.
async function handleGizmo(request:Request,env:MoviesEnv,fetcher:PosterFetch):Promise<Response>{
  const bucket=env.MOVIES_BUCKET;if(!bucket)return reply({error:'Movies storage is not configured'},503);
  const token=env.MOVIES_TMDB_READ_TOKEN?.trim(),posterLookupEnabled=!!token;
  try{
    if(request.method==='GET')return reply({...await readGizmo(bucket),posterLookupEnabled});
    if(request.method!=='POST')return reply({error:'Method not allowed'},405);
    if(request.headers.get('origin')!==new URL(request.url).origin)return reply({error:'Forbidden'},403);
    let body:unknown;
    try{body=await readJson(request);}catch{return reply({error:'Invalid request'},400);}
    if(!isRecord(body)||!(body.revision===null||typeof body.revision==='string'))return reply({error:'Invalid revision'},400);
    const current=await readGizmo(bucket);
    if(body.revision!==current.revision)return reply({error:'Gizmo changed. Refresh and retry.'},409);
    let next:GizmoCatalog|null=null,posterLookup:{checked:number;found:number;notFound:number;retry:number}|undefined;
    if(body.action==='import'&&Array.isArray(body.movies))next=mergeGizmo(current.catalog,body.movies);
    else if(body.action==='feedback'&&typeof body.id==='string')next=changeGizmo(current.catalog,body.id,body.field,body.value);
    else if(body.action==='lookup-posters'){
      if(!token)return reply({error:'TMDB poster lookup is not configured'},503);
      const ids=body.ids;
      if(!Array.isArray(ids)||!ids.length||ids.length>POSTER_BATCH||ids.some(id=>typeof id!=='string'||!/^tt\d{7,12}$/.test(id)))return reply({error:'Invalid poster batch'},400);
      const requested=new Set(ids as string[]);
      if([...requested].some(id=>!current.catalog.movies.some(m=>m.id===id)))return reply({error:'Unknown movie ID'},400);
      const candidates=current.catalog.movies.filter(m=>requested.has(m.id)&&needsPosterLookup(m));
      if(!candidates.length)return reply({...current,posterLookupEnabled,posterLookup:{checked:0,found:0,notFound:0,retry:0}});
      const results=await Promise.all(candidates.map(m=>lookupPoster(m,token,fetcher)));
      const successful=results.filter(r=>!r.retry),found=successful.filter(r=>!!r.poster).length;
      posterLookup={checked:successful.length,found,notFound:successful.length-found,retry:results.length-successful.length};
      if(!successful.length)return reply({error:'TMDB lookup temporarily unavailable; retry later'},502);
      const resolved=new Map(successful.map(r=>[r.id,r]));
      next={version:1,movies:current.catalog.movies.map(m=>{const result=resolved.get(m.id);return result?{...m,poster:result.poster,posterCheckedAt:Date.now()}:m;})};
    }
    if(!next)return reply({error:'Invalid Gizmo update'},400);
    const serialized=JSON.stringify(next);
    if(new TextEncoder().encode(serialized).byteLength>MAX_BYTES)return reply({error:'Gizmo size limit reached'},413);
    const onlyIf=new Headers(current.revision?{'If-Match':current.revision}:{'If-None-Match':'*'});
    const saved=await bucket.put(GIZMO_KEY,serialized,{onlyIf,httpMetadata:{contentType:'application/json',cacheControl:'private, no-store'}});
    if(saved===null)return reply({error:'Gizmo changed. Refresh and retry.'},409);
    return reply({...await readGizmo(bucket),posterLookupEnabled,...(posterLookup?{posterLookup}:{})});
  }catch{return reply({error:'Gizmo storage is unavailable'},503);}
}
// This separate projection never reads the personal catalog. In particular, no IMDb/List state,
// origin, scores, recommendations rationale, or other private fields leave the guest endpoint.
function sharedGizmoPayload(current:{catalog:GizmoCatalog;revision:string|null}){
  const movies=[...current.catalog.movies].reverse()
    .map(m=>({id:m.id,title:m.title,year:m.year,rating:m.rating,runtime:m.runtime,genres:m.genres,poster:m.poster,description:m.description,categories:m.categories,watched:m.watched,removed:m.feedback==='rejected'}));
  return {movies,revision:current.revision};
}
async function handleSharedGizmo(request:Request,env:MoviesEnv){
  const bucket=env.MOVIES_BUCKET;if(!bucket)return reply({error:'Gizmo storage is not configured'},503);
  try{
    if(request.method==='GET')return reply(sharedGizmoPayload(await readGizmo(bucket)));
    if(request.method!=='POST')return reply({error:'Method not allowed'},405);
    if(request.headers.get('origin')!==new URL(request.url).origin)return reply({error:'Forbidden'},403);
    let body:unknown;
    try{body=await readJson(request);}catch{return reply({error:'Invalid request'},400);}
    if(!isRecord(body)||!(body.revision===null||typeof body.revision==='string')||typeof body.id!=='string')return reply({error:'Invalid request'},400);
    if(!['watched','remove','restore'].includes(String(body.action)))return reply({error:'Forbidden'},403);
    const current=await readGizmo(bucket);
    if(body.revision!==current.revision)return reply({error:'Gizmo changed. Refresh and retry.'},409);
    const movie=current.catalog.movies.find(m=>m.id===body.id);
    if(!movie)return notFound();
    let next:GizmoCatalog|null=null;
    if(body.action==='watched'&&typeof body.watched==='boolean'&&movie.feedback!=='rejected')next=changeGizmo(current.catalog,movie.id,'watchedLiked',body.watched);
    if(body.action==='remove'&&movie.feedback!=='rejected')next=changeGizmo(current.catalog,movie.id,'feedback','rejected');
    if(body.action==='restore'&&movie.feedback==='rejected')next=changeGizmo(current.catalog,movie.id,'feedback',movie.watched?'favorite':'none');
    if(!next)return reply({error:'Invalid Gizmo update'},400);
    const serialized=JSON.stringify(next);
    if(new TextEncoder().encode(serialized).byteLength>MAX_BYTES)return reply({error:'Gizmo size limit reached'},413);
    const onlyIf=new Headers(current.revision?{'If-Match':current.revision}:{'If-None-Match':'*'});
    const saved=await bucket.put(GIZMO_KEY,serialized,{onlyIf,httpMetadata:{contentType:'application/json',cacheControl:'private, no-store'}});
    if(saved===null)return reply({error:'Gizmo changed. Refresh and retry.'},409);
    return reply(sharedGizmoPayload(await readGizmo(bucket)));
  }catch{return reply({error:'Gizmo storage is unavailable'},503);}
}
// Injection points are used only by local tests; production always uses the verified JWT guards and fetch.
export async function handleMoviesRequest(request:Request,env:MoviesEnv,verify=verifyMoviesOwner,fetcher:PosterFetch=fetch,verifyShared=verifySharedGizmo):Promise<Response> {
  const url=new URL(request.url);
  if(url.pathname===SHARED||url.pathname.startsWith(SHARED+'/')){
    if(!await verifyShared(request,env))return notFound();
    if(url.pathname===SHARED_API)return handleSharedGizmo(request,env);
    if(url.pathname!==SHARED&&url.pathname!==SHARED+'/'&&url.pathname!==SHARED+'/index.html')return notFound();
    if(request.method!=='GET'&&request.method!=='HEAD')return reply({error:'Method not allowed'},405);
    const asset=await env.ASSETS.fetch(request);
    const h=new Headers(asset.headers);for(const [k,v] of Object.entries(headers))h.set(k,v);
    return new Response(asset.body,{status:asset.status,headers:h});
  }
  const isPublic=url.pathname===PUBLIC;
  if(!isPublic && !await verify(request,env))return notFound();
  if(url.pathname===GIZMO_API)return handleGizmo(request,env,fetcher);
  if(!isPublic&&url.pathname!==API){
    if(url.pathname!==MANAGE&&url.pathname!==MANAGE+'/'&&url.pathname!==MANAGE+'/index.html')return notFound();
    if(request.method!=='GET'&&request.method!=='HEAD')return reply({error:'Method not allowed'},405);
    const asset=await env.ASSETS.fetch(request);
    const h=new Headers(asset.headers);for(const [k,v] of Object.entries(headers))h.set(k,v);
    // The owner check above succeeded; silently recognize this existing session at the Index.
    // No change to library routes, data, guest Gizmo, or Access policy.
    if(asset.ok){const cookie=verifiedOwnerIndexCookie(request);if(cookie)h.append('Set-Cookie',cookie);}
    return new Response(asset.body,{status:asset.status,headers:h});
  }
  const posterLookupEnabled=!!env.MOVIES_TMDB_READ_TOKEN?.trim();
  const bucket=env.MOVIES_BUCKET;
  if(!bucket)return reply({error:'Movies storage is not configured'},503);
  try{
    if(request.method==='GET'){
      const {catalog,revision}=await readCatalog(bucket,isPublic);
      return isPublic?reply({movies:publicShortlist(catalog)}):reply({catalog:movieCatalogView(catalog),revision,posterLookupEnabled});
    }
    if(isPublic||request.method!=='POST')return reply({error:'Method not allowed'},405);
    // Browser sends Origin on same-origin POST; never accept cross-site or originless writes.
    if(request.headers.get('origin')!==url.origin)return reply({error:'Forbidden'},403);
    let body:unknown;
    try{body=await readJson(request);}catch{return reply({error:'Invalid or too large request'},400);}
    if(!isRecord(body)||!(body.revision===null||typeof body.revision==='string'))return reply({error:'Invalid revision'},400);
    const current=await readCatalog(bucket);
    if(body.revision!==current.revision)return reply({error:'The library changed. Refresh and retry.'},409);
    let next:Catalog|null=null;
    let posterLookup:{checked:number;found:number;notFound:number;retry:number}|undefined;
    if(body.action==='status'&&typeof body.id==='string'&&isMovieStatus(body.status)){
      next=setMovieStatusWithFeedback(current.catalog,body.id,body.status,body.goal);
    }else if(body.action==='recommendation-profile'){
      const profile=cleanRecommendationProfile(body.profile);
      if(profile)next={...current.catalog,recommendationProfile:profile};
    }else if(body.action==='recommendation-classification'){
      const classification=cleanMovieClassification(body.classification);
      if(classification)next={...current.catalog,recommendationClassification:classification};
    }else if(body.action==='recommendation-novelty'){
      const novelty=cleanMovieNovelty(body.novelty);
      if(novelty)next={...current.catalog,recommendationNovelty:novelty};
    }else if(body.action==='imdb-watchlist'&&typeof body.id==='string'&&(body.command==='queue'||body.command==='cancel'||body.command==='confirm')){
      next=setImdbWatchlist(current.catalog,body.id,body.command);
    }else if(body.action==='gizmo-personal'&&typeof body.id==='string'&&(body.command==='shortlist'||body.command==='queue')){
      // An explicit corner bookmark adds exactly the requested Gizmo film to the owner's own list.
      const source=(await readGizmo(bucket)).catalog.movies.find(m=>m.id===body.id);
      if(!source||source.feedback==='rejected')return reply({error:'Unknown or rejected Gizmo title'},400);
      const existing=current.catalog.movies.find(m=>m.id===source.id);
      if(existing)return reply({error:'Already in your library. Refresh to use its controls.'},409);
      const merged=mergeImport(current.catalog,[source],'discovery');
      if(merged){
        const moved=setMovieStatus(merged,source.id,body.command==='shortlist'?'shortlist':'library');
        next=moved&&body.command==='queue'?setImdbWatchlist(moved,source.id,'queue'):moved;
      }
    }else if(body.action==='import'&&Array.isArray(body.movies)&&(body.kind==='library'||body.kind==='suggested'||body.kind==='discovery'||body.kind==='imdb-sync')){
      next=mergeImport(current.catalog,body.movies,body.kind);
    }else if(body.action==='poster'&&typeof body.id==='string'){
      const poster=cleanPoster(body.poster);
      const movie=current.catalog.movies.find(m=>m.id===body.id);
      if(movie&&isMovieLibraryEntry(movie)&&poster)next={...current.catalog,movies:current.catalog.movies.map(m=>m.id===body.id?{...m,poster}:m)};
    }else if(body.action==='lookup-posters'){
      const token=env.MOVIES_TMDB_READ_TOKEN?.trim();
      if(!token)return reply({error:'TMDB poster lookup is not configured'},503);
      const ids=body.ids;
      if(!Array.isArray(ids)||ids.length===0||ids.length>POSTER_BATCH||ids.some(id=>typeof id!=='string'||!/^tt\d{7,12}$/.test(id)))return reply({error:'Invalid poster batch'},400);
      const requested=new Set(ids as string[]);
      // Every ID must belong to the visible authenticated movie catalog. No general-purpose API proxy.
      if([...requested].some(id=>!current.catalog.movies.some(m=>m.id===id&&isMovieLibraryEntry(m))))return reply({error:'Unknown movie ID'},400);
      const candidates=current.catalog.movies.filter(m=>requested.has(m.id)&&needsPosterLookup(m));
      if(!candidates.length)return reply({catalog:movieCatalogView(current.catalog),revision:current.revision,posterLookupEnabled,posterLookup:{checked:0,found:0,notFound:0,retry:0}});
      const results=await Promise.all(candidates.map(m=>lookupPoster(m,token,fetcher)));
      const successful=results.filter(r=>!r.retry),found=successful.filter(r=>!!r.poster).length;
      posterLookup={checked:successful.length,found,notFound:successful.length-found,retry:results.length-successful.length};
      if(!successful.length)return reply({error:'TMDB lookup temporarily unavailable; retry later'},502);
      const resolved=new Map(successful.map(r=>[r.id,r]));
      const now=Date.now();
      next={...current.catalog,movies:current.catalog.movies.map(m=>{
        const result=resolved.get(m.id);return result?{...m,poster:result.poster,posterCheckedAt:now}:m;
      })};
    }
    if(!next)return reply({error:'Invalid update'},400);
    if(next===current.catalog)return reply({catalog:movieCatalogView(current.catalog),revision:current.revision,posterLookupEnabled});
    const serialized=JSON.stringify(next);
    if(new TextEncoder().encode(serialized).byteLength>MAX_BYTES)return reply({error:'Library size limit reached'},413);
    const onlyIf=new Headers(current.revision?{'If-Match':current.revision}:{'If-None-Match':'*'});
    const saved=await bucket.put(KEY,serialized,{onlyIf,httpMetadata:{contentType:'application/json',cacheControl:'private, no-store'}});
    if(saved===null)return reply({error:'The library changed. Refresh and retry.'},409);
    const committed=await readCatalog(bucket);
    return reply({catalog:movieCatalogView(committed.catalog),revision:committed.revision,posterLookupEnabled,...(posterLookup?{posterLookup}:{})});
  }catch{return reply({error:'Movie storage is unavailable'},503);}
}
