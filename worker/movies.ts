import {verifyPrivateModelAccessToken} from './privateModel';
import {initialCatalog,isRecord,isMovieStatus,mergeImport,publicShortlist,setMovieStatus,cleanMovie,cleanPoster,type Catalog,type Movie} from '../src/features/movies/catalog';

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
  MOVIES_OWNER_EMAIL?:string;
};
const PUBLIC='/api/current/movies';
const MANAGE='/current/movies/manage';
const API=MANAGE+'/api/library';
const KEY='library-v1.json';
const MAX_BYTES=900_000;
const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow, noarchive','Referrer-Policy':'no-referrer'};
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers});
const notFound=()=>reply({error:'Not found'},404);
export const isMoviesPath=(path:string)=>path===PUBLIC||path===MANAGE||path.startsWith(MANAGE+'/');
export const ownerClaimError=(payload:{email?:string;sub?:string},owner:string|undefined)=> {
  const expected=owner?.trim().toLowerCase();
  return expected&&payload.sub&&payload.email?.toLowerCase()===expected?null:'movies-owner';
};
export async function verifyMoviesOwner(request:Request,env:MoviesEnv) {
  if(!env.MOVIES_OWNER_EMAIL||!env.CF_MOVIES_ACCESS_AUD)return false;
  return verifyPrivateModelAccessToken(request,env.CF_ACCESS_TEAM_DOMAIN,env.CF_MOVIES_ACCESS_AUD,payload=>ownerClaimError(payload,env.MOVIES_OWNER_EMAIL));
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
    const movie=cleanMovie(entry,entry.status);
    if(!movie||ids.has(movie.id))throw new Error('movie');
    movies.push(movie); ids.add(movie.id);
  }
  return {catalog:{version:1,movies},revision:object.httpEtag};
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
// Injection point is used only by local tests; production always uses the verified JWT guard.
export async function handleMoviesRequest(request:Request,env:MoviesEnv,verify=verifyMoviesOwner):Promise<Response> {
  const url=new URL(request.url);
  const isPublic=url.pathname===PUBLIC;
  if(!isPublic && !await verify(request,env))return notFound();
  if(!isPublic&&url.pathname!==API){
    if(url.pathname!==MANAGE&&url.pathname!==MANAGE+'/'&&url.pathname!==MANAGE+'/index.html')return notFound();
    if(request.method!=='GET'&&request.method!=='HEAD')return reply({error:'Method not allowed'},405);
    const asset=await env.ASSETS.fetch(request);
    const h=new Headers(asset.headers);for(const [k,v] of Object.entries(headers))h.set(k,v);
    return new Response(asset.body,{status:asset.status,headers:h});
  }
  const bucket=env.MOVIES_BUCKET;
  if(!bucket)return reply({error:'Movies storage is not configured'},503);
  try{
    if(request.method==='GET'){
      const {catalog,revision}=await readCatalog(bucket,isPublic);
      return isPublic?reply({movies:publicShortlist(catalog)}):reply({catalog,revision});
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
    if(body.action==='status'&&typeof body.id==='string'&&isMovieStatus(body.status)){
      next=setMovieStatus(current.catalog,body.id,body.status);
    }else if(body.action==='import'&&Array.isArray(body.movies)&&(body.kind==='library'||body.kind==='suggested')){
      next=mergeImport(current.catalog,body.movies,body.kind);
    }else if(body.action==='poster'&&typeof body.id==='string'){
      const poster=cleanPoster(body.poster);
      const movie=current.catalog.movies.find(m=>m.id===body.id);
      if(movie&&poster)next={version:1,movies:current.catalog.movies.map(m=>m.id===body.id?{...m,poster}:m)};
    }
    if(!next)return reply({error:'Invalid update'},400);
    const serialized=JSON.stringify(next);
    if(new TextEncoder().encode(serialized).byteLength>MAX_BYTES)return reply({error:'Library size limit reached'},413);
    const onlyIf=new Headers(current.revision?{'If-Match':current.revision}:{'If-None-Match':'*'});
    const saved=await bucket.put(KEY,serialized,{onlyIf,httpMetadata:{contentType:'application/json',cacheControl:'private, no-store'}});
    if(saved===null)return reply({error:'The library changed. Refresh and retry.'},409);
    const committed=await readCatalog(bucket);
    return reply({catalog:committed.catalog,revision:committed.revision});
  }catch{return reply({error:'Movie storage is unavailable'},503);}
}
