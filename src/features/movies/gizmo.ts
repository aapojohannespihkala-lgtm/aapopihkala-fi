import {cleanMovie,isRecord,type Movie} from './catalog';
export const GIZMO_CATEGORIES=['Action & heroes','Disasters & apocalypse','Dinosaurs & monsters','Ancient mysteries & adventure','Romance & rom-coms','Crime & whodunits','Family & feel-good','Exceptional cinema'] as const;
export type GizmoCategory=typeof GIZMO_CATEGORIES[number];
export type GizmoScores={alignment:number;entertainment:number;story:number;rewatch:number;atmosphere:number};
export type GizmoMovie=Movie&{categories:GizmoCategory[];scores:GizmoScores;compatibility:number;description:string;why:string;similar:string[];source:'confirmed'|'ai';gizmoOrigin:'watchlist'|'discovery';feedback:'none'|'favorite'|'rejected';watched:boolean;userRating:number|null};
export type GizmoCatalog={version:1;movies:GizmoMovie[]};
export const initialGizmo=():GizmoCatalog=>({version:1,movies:[]});
const scoreKeys=['alignment','entertainment','story','rewatch','atmosphere'] as const;
const weighted=(scores:GizmoScores)=>Math.round(scores.alignment*.35+scores.entertainment*.25+scores.story*.20+scores.rewatch*.10+scores.atmosphere*.10);
const hasCategory=(x:unknown):x is GizmoCategory=>typeof x==='string'&&(GIZMO_CATEGORIES as readonly string[]).includes(x);
const bounded=(x:unknown,n:number)=>typeof x==='string'?x.trim().slice(0,n):'';
const isScore=(x:unknown):x is number=>typeof x==='number'&&Number.isInteger(x)&&x>=0&&x<=100;
export function cleanGizmo(raw:unknown,persisted=false):GizmoMovie|null{
  if(!isRecord(raw))return null;
  const movie=cleanMovie(raw,'library',persisted);
  if(!movie||!['Movie','TV Movie'].includes(movie.type)||!Array.isArray(raw.categories)||!raw.categories.length||raw.categories.some(x=>!hasCategory(x))||!isRecord(raw.scores))return null;
  const scoreRecord=raw.scores;
  if(scoreKeys.some(k=>!isScore(scoreRecord[k])))return null;
  const scores=Object.fromEntries(scoreKeys.map(k=>[k,scoreRecord[k]])) as GizmoScores;
  if(!['confirmed','ai'].includes(String(raw.source)))return null;
  const source=raw.source==='confirmed'?'confirmed':'ai';
  if(raw.gizmoOrigin!=='watchlist'&&raw.gizmoOrigin!=='discovery')return null;
  const gizmoOrigin=raw.gizmoOrigin;
  const description=bounded(raw.description,420),why=bounded(raw.why,360);
  if(!description||!why||!Array.isArray(raw.similar))return null;
  const similar=raw.similar.slice(0,5).map(x=>bounded(x,110)).filter(Boolean);
  if(!similar.length)return null;
  const feedback=persisted&&(raw.feedback==='favorite'||raw.feedback==='rejected'||raw.feedback==='none')?raw.feedback:source==='confirmed'?'favorite':'none';
  const watched=persisted&&typeof raw.watched==='boolean'?raw.watched:source==='confirmed';
  const userRating=persisted&&typeof raw.userRating==='number'&&Number.isInteger(raw.userRating)&&raw.userRating>=1&&raw.userRating<=5?raw.userRating:null;
  // Strip any personal library status/IMDb state: this is a separate collection.
  const {origin,discoveryOrder,imdbWatchlist,...base}=movie;
  return {...base,categories:[...new Set(raw.categories as GizmoCategory[])],scores,compatibility:weighted(scores),description,why,similar,source,gizmoOrigin,feedback,watched,userRating};
}
export function mergeGizmo(current:GizmoCatalog,source:unknown[]):GizmoCatalog|null{
  if(!Array.isArray(source)||!source.length||source.length>200)return null;
  const next=new Map(current.movies.map(m=>[m.id,m]));
  for(const raw of source){
    const movie=cleanGizmo(raw);if(!movie)return null;
    const existing=next.get(movie.id);
    // A reimport cannot overwrite explicit feedback, rating, watched state or confirmed provenance.
    next.set(movie.id,existing?{...movie,source:existing.source,feedback:existing.feedback,watched:existing.watched,userRating:existing.userRating,poster:movie.poster??existing.poster,...(existing.posterCheckedAt?{posterCheckedAt:existing.posterCheckedAt}:{})}:movie);
  }
  return next.size<=1000?{version:1,movies:[...next.values()]}:null;
}
export function changeGizmo(current:GizmoCatalog,id:string,field:unknown,value:unknown):GizmoCatalog|null{
  if(!current.movies.some(m=>m.id===id))return null;
  // A single CAS-backed update records both watched and liked; undo restores recommendation status.
  if(field==='watchedLiked'&&typeof value==='boolean')return {version:1,movies:current.movies.map(m=>m.id===id?{...m,watched:value,feedback:value?'favorite':'none'}:m)};
  if(field==='watched'&&typeof value==='boolean')return {version:1,movies:current.movies.map(m=>m.id===id?{...m,watched:value}:m)};
  if(field==='feedback'&&(value==='none'||value==='favorite'||value==='rejected'))return {version:1,movies:current.movies.map(m=>m.id===id?{...m,feedback:value}:m)};
  if(field==='userRating'&&(value===null||typeof value==='number'&&Number.isInteger(value)&&value>=1&&value<=5))return {version:1,movies:current.movies.map(m=>m.id===id?{...m,userRating:value as number|null}:m)};
  return null;
}
export function rotateGizmo(pool:readonly GizmoMovie[],size:number,previous:readonly string[],randomFor:(id:string)=>number):GizmoMovie[]{
  const old=new Set(previous);
  const candidates=pool.filter(x=>x.feedback!=='rejected'&&!x.watched&&x.source==='ai'&&x.compatibility>=60);
  const ranked=candidates.map(movie=>({movie,repeat:old.has(movie.id)?1:0,key:-Math.log(Math.max(Number.EPSILON,Math.min(1,randomFor(movie.id))))/(1+Math.pow(movie.compatibility/45,2))})).sort((a,b)=>a.repeat-b.repeat||a.key-b.key);
  const selected:GizmoMovie[]=[],used=new Set<string>(),groups=new Map<string,number>();
  for(const repeat of [0,1])for(const relax of [false,true])for(const entry of ranked){
    if(selected.length>=size)return selected;
    if(entry.repeat!==repeat||used.has(entry.movie.id))continue;
    const key=entry.movie.categories[0];
    if(!relax&&(groups.get(key)??0)>=2)continue;
    selected.push(entry.movie);used.add(entry.movie.id);groups.set(key,(groups.get(key)??0)+1);
  }
  return selected;
}
