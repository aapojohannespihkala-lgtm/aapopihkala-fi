import { verifyOwnerIndexRequest } from './ownerIndex';
import type { MoviesEnv } from './movies';

// The existing owner Index session is the identity authority. The shared private
// bucket uses a separate prefix, never the Movies/Gizmo catalogue keys.
const ROOT='/index/music';
const KEY='music/catalog-v1.json';
const LIMIT=2_000_000;
const IMAGE_LIMIT=350_000;
const HEADERS={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow, noarchive','Referrer-Policy':'no-referrer','Vary':'Cookie','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"};
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:HEADERS});
const denied=()=>json({error:'Not found'},404);
const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const idOK=(x:unknown):x is string=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(x);
const cleanText=(x:unknown,max:number)=>typeof x==='string'&&x.trim().length<=max?x.trim():'';
const groups=['discovery','library-discovery','favorite-candidate','personal'] as const;
type Group=typeof groups[number];
export const MUSIC_GENRES=["Rock","Hard rock","Metal","Psychedelic rock","Progressive rock","Alternative","Punk","Electronic","Ambient","Pop","Hip-hop","Jazz","Soul & funk","Blues","Folk & country","Classical","Soundtrack","Other"] as const;
export type MusicGenre=typeof MUSIC_GENRES[number];
const editionSources=['Discogs','MusicBrainz','Label','Retailer'] as const;
export type VinylEdition={discCount:1;source:typeof editionSources[number];releaseId:string;sourceUrl:string};
export type Album={id:string;artist:string;title:string;type:'album';group:Group;note?:string;year?:number;ytm?:string;cover?:boolean;genres?:MusicGenre[];vinylEdition?:VinylEdition};
const recommendationGoals=['now','collection','discovery'] as const;
type RecommendationGoal=typeof recommendationGoals[number];
type GenreWeights=Partial<Record<MusicGenre,number>>;
type RecommendationProfile={version:1;history:GenreWeights;recent:GenreWeights;goals:Record<RecommendationGoal,GenreWeights>;selected:Record<RecommendationGoal,string[]>};
type ClassificationLabel={goals:RecommendationGoal[];primary:RecommendationGoal|null;action:'classify'|'none'};
type FutureIntentModel={threshold:number;intercept:number;includeSourceGroup:boolean;coefficients:Record<string,number>};
export type MusicClassificationModel={version:1;direct:Record<string,ClassificationLabel>;models:Record<'now'|'discovery',FutureIntentModel>};
type Selection='wish'|'favorites'|'vinyl'|'dismissed'|'listened';
type RecommendationEvent={id:string;list:Selection;selected:boolean;goal:RecommendationGoal|null;at:number};
export type MusicCatalog={version:1;albums:Album[];wish:string[];favorites:string[];vinyl:string[];dismissed:string[];listened:string[];recommendationProfile?:RecommendationProfile;classificationModel?:MusicClassificationModel;recommendationEvents:RecommendationEvent[]};
const empty=():MusicCatalog=>({version:1,albums:[],wish:[],favorites:[],vinyl:[],dismissed:[],listened:[],recommendationEvents:[]});
const lists=['wish','favorites','vinyl','dismissed','listened'] as const;
const EVENT_LIMIT=300,PROFILE_ID_LIMIT=300,CLASSIFICATION_LABEL_LIMIT=15000,CLASSIFICATION_FEATURE_LIMIT=15000;
const identity=(a:Pick<Album,'artist'|'title'>)=>[a.artist,a.title].map(v=>v.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim()).join('\0');
const cleanEdition=(value:unknown):VinylEdition|null=>{
  if(!obj(value)||value.discCount!==1||!editionSources.includes(value.source as VinylEdition['source']))return null;
  const releaseId=cleanText(value.releaseId,180),sourceUrl=cleanText(value.sourceUrl,1024);
  if(!releaseId||!sourceUrl)return null;
  let url:URL;try{url=new URL(sourceUrl)}catch{return null;}
  if(url.protocol!=='https:'||url.username||url.password||!url.hostname.includes('.')||url.pathname==='/'||url.port)return null;
  const host=url.hostname.toLowerCase();
  if(value.source==='Discogs'){
    const match=(host==='discogs.com'||host==='www.discogs.com')?url.pathname.match(/^\/release\/(\d+)(?:[-/].*)?$/):host==='api.discogs.com'?url.pathname.match(/^\/releases\/(\d+)\/?$/):null;
    if(!match||match[1]!==releaseId)return null;
  }else if(value.source==='MusicBrainz'){
    const match=(host==='musicbrainz.org'||host==='www.musicbrainz.org')?url.pathname.match(/^\/release\/([a-f0-9-]{36})\/?$/i):null;
    if(!match||match[1].toLowerCase()!==releaseId.toLowerCase())return null;
  }
  return {discCount:1,source:value.source as VinylEdition['source'],releaseId,sourceUrl:url.href};
};
const clean=(value:unknown):Album|null=>{
  if(!obj(value)||!idOK(value.id))return null;
  const artist=cleanText(value.artist,120),title=cleanText(value.title,180);
  if(!artist||!title||value.type!=='album'||!groups.includes(value.group as Group))return null;
  const album:Album={id:value.id,artist,title,type:'album',group:value.group as Group};
  const note=cleanText(value.note,250);if(note)album.note=note;
  if(value.genres!==undefined){if(!Array.isArray(value.genres)||value.genres.length>4||value.genres.some(g=>!MUSIC_GENRES.includes(g as MusicGenre)))return null;const genres=[...new Set(value.genres as MusicGenre[])];if(genres.length)album.genres=genres;}
  if(typeof value.year==='number'&&Number.isInteger(value.year)&&value.year>=1900&&value.year<=2100)album.year=value.year;
  if(typeof value.ytm==='string'&&/^https:\/\/music\.youtube\.com\/browse\/[a-zA-Z0-9_-]{1,120}$/.test(value.ytm))album.ytm=value.ytm;
  if(value.vinylEdition!==undefined){const edition=cleanEdition(value.vinylEdition);if(!edition)return null;album.vinylEdition=edition;}
  if(value.cover===true)album.cover=true;
  return album;
};
const cleanWeights=(x:unknown):GenreWeights|null=>{
  if(!obj(x))return null;
  const out:GenreWeights={};
  for(const [g,w] of Object.entries(x)){if(!MUSIC_GENRES.includes(g as MusicGenre)||typeof w!=='number'||!Number.isFinite(w))return null;out[g as MusicGenre]=Math.max(-1,Math.min(1,w));}
  return out;
};
const cleanProfile=(x:unknown,ids:Set<string>):RecommendationProfile|null=>{
  if(!obj(x)||x.version!==1||!obj(x.goals)||!obj(x.selected))return null;
  const history=cleanWeights(x.history),recent=cleanWeights(x.recent);if(!history||!recent)return null;
  const goals={} as RecommendationProfile['goals'],selected={} as RecommendationProfile['selected'];
  for(const goal of recommendationGoals){const weights=cleanWeights(x.goals[goal]),picks=x.selected[goal];if(!weights||!Array.isArray(picks)||picks.length>PROFILE_ID_LIMIT||picks.some(v=>!idOK(v)))return null;goals[goal]=weights;selected[goal]=[...new Set(picks.filter(v=>ids.has(v)))] as string[];}
  return {version:1,history,recent,goals,selected};
};
const finiteBounded=(x:unknown,max:number):x is number=>typeof x==='number'&&Number.isFinite(x)&&Math.abs(x)<=max;
const cleanFutureIntent=(x:unknown):FutureIntentModel|null=>{
  if(!obj(x)||!finiteBounded(x.threshold,1)||x.threshold<=0||x.threshold>=1||!finiteBounded(x.intercept,30)||typeof x.includeSourceGroup!=='boolean'||!obj(x.coefficients))return null;
  const entries=Object.entries(x.coefficients);if(entries.length<1||entries.length>CLASSIFICATION_FEATURE_LIMIT)return null;
  const coefficients:Record<string,number>=Object.create(null);
  for(const [key,value] of entries){
    const genre=key.startsWith('genre:')&&MUSIC_GENRES.includes(key.slice(6) as MusicGenre);
    const artist=key.startsWith('artist:')&&key.slice(7).length>0&&key.slice(7).length<=240&&!/[\x00-\x1f\x7f]/.test(key.slice(7))&&key.slice(7).trim()===key.slice(7);
    const group=x.includeSourceGroup&&key.startsWith('source:')&&groups.includes(key.slice(7) as Group);
    if(!(key==='year_scaled'||genre||artist||group)||!finiteBounded(value,30))return null;
    coefficients[key]=value;
  }
  return {threshold:x.threshold,intercept:x.intercept,includeSourceGroup:x.includeSourceGroup,coefficients};
};
const cleanClassificationModel=(x:unknown,ids:Set<string>):MusicClassificationModel|null=>{
  if(!obj(x)||x.version!==1||!obj(x.direct)||!obj(x.models)||Object.keys(x.models).length!==2)return null;
  const entries=Object.entries(x.direct);if(entries.length<1||entries.length>CLASSIFICATION_LABEL_LIMIT)return null;
  const direct:Record<string,ClassificationLabel>=Object.create(null);
  for(const [id,value] of entries){
    if(!idOK(id)||!ids.has(id)||!obj(value)||(value.action!=='classify'&&value.action!=='none')||!Array.isArray(value.goals)||value.goals.length>recommendationGoals.length||value.goals.some(g=>!recommendationGoals.includes(g as RecommendationGoal))||new Set(value.goals).size!==value.goals.length)return null;
    const goalList=value.goals as RecommendationGoal[],primary=value.primary;
    if((value.action==='none'&&(goalList.length!==0||primary!==null))||(value.action==='classify'&&(!goalList.length||(primary!==null&&!goalList.includes(primary as RecommendationGoal)))))return null;
    direct[id]={action:value.action,goals:goalList,primary:primary as RecommendationGoal|null};
  }
  const now=cleanFutureIntent(x.models.now),discovery=cleanFutureIntent(x.models.discovery);if(!now||!discovery)return null;
  return {version:1,direct,models:{now,discovery}};
};
const cleanEvent=(x:unknown,ids:Set<string>):RecommendationEvent|null=>{
  if(!obj(x)||!idOK(x.id)||!ids.has(x.id)||!lists.includes(x.list as Selection)||typeof x.selected!=='boolean'||(x.goal!==null&&!recommendationGoals.includes(x.goal as RecommendationGoal))||typeof x.at!=='number'||!Number.isFinite(x.at))return null;
  return {id:x.id,list:x.list as Selection,selected:x.selected,goal:x.goal as RecommendationGoal|null,at:x.at};
};
const recordSelection=(catalog:MusicCatalog,id:string,list:Selection,selected:boolean,context:unknown)=>{
  const goal=recommendationGoals.includes(context as RecommendationGoal)?context as RecommendationGoal:null;
  catalog.recommendationEvents.push({id,list,selected,goal,at:Date.now()});catalog.recommendationEvents=catalog.recommendationEvents.slice(-EVENT_LIMIT);
};
const cleanCatalog=(raw:unknown):MusicCatalog=>{
  if(!obj(raw)||raw.version!==1||!Array.isArray(raw.albums)||raw.albums.length>15000)throw new Error('shape');
  const catalog=empty(),ids=new Set<string>(),keys=new Set<string>();
  for(const entry of raw.albums){const a=clean(entry);if(!a||ids.has(a.id)||keys.has(identity(a)))throw new Error('album');catalog.albums.push(a);ids.add(a.id);keys.add(identity(a));}
  for(const list of lists){const values=raw[list]??(list==='listened'?[]:undefined);if(!Array.isArray(values)||values.some(v=>!idOK(v)||!ids.has(v))||new Set(values).size!==values.length)throw new Error('selection');catalog[list]=values as string[];}
  if(catalog.vinyl.some(id=>catalog.wish.includes(id)))throw new Error('ownership');
  if(raw.recommendationProfile!==undefined){const profile=cleanProfile(raw.recommendationProfile,ids);if(!profile)throw new Error('profile');catalog.recommendationProfile=profile;}
  if(raw.classificationModel!==undefined){const model=cleanClassificationModel(raw.classificationModel,ids);if(!model)throw new Error('classification model');catalog.classificationModel=model;}
  if(raw.recommendationEvents!==undefined){if(!Array.isArray(raw.recommendationEvents)||raw.recommendationEvents.length>EVENT_LIMIT)throw new Error('events');for(const entry of raw.recommendationEvents){const event=cleanEvent(entry,ids);if(!event)throw new Error('event');catalog.recommendationEvents.push(event);}}
  return catalog;
};
type Bucket=NonNullable<MoviesEnv['MOVIES_BUCKET']>;
const read=async(bucket:Bucket)=>{const entry=await bucket.get(KEY);if(!entry)return {catalog:empty(),revision:null};if(entry.size>LIMIT)throw new Error('size');return {catalog:cleanCatalog(JSON.parse(await entry.text())),revision:entry.httpEtag};};
const coverKey=(id:string)=>'music/covers/'+id+'.base64';
const image=(x:unknown)=>typeof x==='string'&&x.length<=IMAGE_LIMIT&&/^\/9j\/[a-zA-Z0-9+/=]+$/.test(x)?x:null;
export const isMusicPath=(p:string)=>p===ROOT||p.startsWith(ROOT+'/')||p==='/current/music'||p==='/current/music/';
export async function handleMusicRequest(request:Request,env:MoviesEnv,verify=verifyOwnerIndexRequest):Promise<Response>{
  const url=new URL(request.url),path=url.pathname;
  if(path==='/current/music'||path==='/current/music/')return new Response(null,{status:302,headers:{...HEADERS,Location:ROOT+'/'}});
  if(!await verify(request,env))return denied();
  if(path===ROOT)return new Response(null,{status:302,headers:{...HEADERS,Location:ROOT+'/'}});
  if(path===ROOT+'/'||path===ROOT+'/index.html'||path===ROOT+'/style.css'||path===ROOT+'/music.js'){
    if(request.method!=='GET'&&request.method!=='HEAD')return json({error:'Method not allowed'},405);
    const asset=await env.ASSETS.fetch(request);const h=new Headers(asset.headers);for(const [k,v] of Object.entries(HEADERS))h.set(k,v);
    return new Response(asset.body,{status:asset.status,headers:h});
  }
  const bucket=env.MOVIES_BUCKET;if(!bucket)return json({error:'Music storage is not configured'},503);
  try{
    const cover=path.match(/^\/index\/music\/cover\/([a-zA-Z0-9_-]{1,100})$/);
    if(cover){if(request.method!=='GET'&&request.method!=='HEAD')return json({error:'Method not allowed'},405);const entry=await bucket.get(coverKey(cover[1]));if(!entry||entry.size>IMAGE_LIMIT)return denied();const b64=image(await entry.text());if(!b64)return denied();const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));return new Response(request.method==='HEAD'?null:bytes,{headers:{...HEADERS,'Content-Type':'image/jpeg','Cache-Control':'private, no-store'}});}
    if(path!==ROOT+'/api')return denied();
    const current=await read(bucket);
    if(request.method==='GET')return json(current);
    if(request.method!=='POST')return json({error:'Method not allowed'},405);
    if(request.headers.get('origin')!==url.origin)return json({error:'Forbidden'},403);
    const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>LIMIT)return json({error:'Request too large'},413);
    let body:unknown;try{body=JSON.parse(raw)}catch{return json({error:'Invalid JSON'},400)}
    if(!obj(body)||body.revision!==current.revision)return json({error:'Library changed. Refresh and retry.'},409);
    const next=current.catalog;
    if(body.action==='classificationModel'){
      const model=cleanClassificationModel(body.model,new Set(next.albums.map(a=>a.id)));if(!model)return json({error:'Invalid classification model or unknown album ID'},400);
      if(next.classificationModel&&Object.keys(next.classificationModel.direct).some(id=>!Object.prototype.hasOwnProperty.call(model.direct,id)))return json({error:'Classification import omits previously labelled albums'},400);
      next.classificationModel=model;
    }else if(body.action==='recommendationProfile'){
      const p=cleanProfile(body.profile,new Set(next.albums.map(a=>a.id)));if(!p)return json({error:'Invalid recommendation profile'},400);next.recommendationProfile=p;
    }else if(body.action==='import'&&Array.isArray(body.albums)&&body.albums.length>0&&body.albums.length<=30){
      const prepared:{a:Album;art:string|null;replace:boolean}[]=[];
      for(const row of body.albums){if(!obj(row))return json({error:'Unknown album format'},400);const a=clean(row);if(!a)return json({error:'Invalid album'},400);delete a.cover;const art=row.coverData===undefined?null:image(row.coverData);if(row.coverData!==undefined&&!art)return json({error:'Invalid cover'},400);const replace=row.replaceCover===true;if(replace&&(!art||body.albums.length!==1||!next.albums.some(x=>x.id===a.id&&identity(x)===identity(a)&&x.cover)))return json({error:'Cover replacement requires one existing album with matching ID and artwork'},400);prepared.push({a,art,replace});}
      for(const {a,art,replace} of prepared){
        const existing=next.albums.find(x=>identity(x)===identity(a));
        if(a.vinylEdition&&existing&&existing.id!==a.id)return json({error:'Vinyl edition requires matching album ID and identity'},400);
        if(!existing&&next.albums.some(x=>x.id===a.id))return json({error:'Album ID collision'},400);
        const record=existing??a;
        if(existing){if(a.vinylEdition){if(!record.vinylEdition)record.vinylEdition=a.vinylEdition;}else{if(a.ytm)record.ytm=a.ytm;if(a.year)record.year=a.year;if(a.note)record.note=a.note;if(a.genres?.length)record.genres=a.genres;if(record.group==='personal'||(a.group==='favorite-candidate'&&record.group==='library-discovery'))record.group=a.group;}}
        else next.albums.push(record);
        if(art&&replace){const prior=await bucket.get(coverKey(record.id));if(!prior)return json({error:'Cover no longer exists. Reload and retry.'},409);const saved=await bucket.put(coverKey(record.id),art,{onlyIf:new Headers({'If-Match':prior.httpEtag}),httpMetadata:{contentType:'text/plain',cacheControl:'private, no-store'}});if(saved===null)return json({error:'Cover changed. Reload and retry.'},409);record.cover=true;}
        else if(art&&!record.cover){const saved=await bucket.put(coverKey(record.id),art,{onlyIf:new Headers({'If-None-Match':'*'}),httpMetadata:{contentType:'text/plain',cacheControl:'private, no-store'}});if(saved!==null||await bucket.get(coverKey(record.id)))record.cover=true;}
      }
    }else if(body.action==='add'&&obj(body.album)&&(body.list==='wish'||body.list==='vinyl')){
      const a=clean({...body.album,type:'album',group:'personal'});if(!a)return json({error:'Invalid album'},400);delete a.cover;
      const existing=next.albums.find(x=>identity(x)===identity(a));if(!existing&&next.albums.some(x=>x.id===a.id))return json({error:'Album ID collision'},400);
      if(!existing)next.albums.push(a);const id=(existing??a).id;
      if(body.list==='vinyl'){if(!next.vinyl.includes(id)){next.vinyl.push(id);recordSelection(next,id,'vinyl',true,body.goal);}next.wish=next.wish.filter(x=>x!==id);}
      else if(!next.vinyl.includes(id)&&!next.wish.includes(id)){next.wish.push(id);recordSelection(next,id,'wish',true,body.goal);}
    }else if(body.action==='select'&&idOK(body.id)&&next.albums.some(a=>a.id===body.id)&&typeof body.selected==='boolean'&&lists.includes(body.list as typeof lists[number])){
      const list=body.list as typeof lists[number],id=body.id,wasSelected=next[list].includes(id);
      if(body.selected&&!(list==='wish'&&next.vinyl.includes(id))&&!next[list].includes(id))next[list].push(id);
      else if(!body.selected)next[list]=next[list].filter(x=>x!==id);
      if(wasSelected!==next[list].includes(id))recordSelection(next,id,list,next[list].includes(id),body.goal);
      if(list==='vinyl'&&body.selected)next.wish=next.wish.filter(x=>x!==id);
      if(list==='vinyl'&&!body.selected&&body.back===true&&!next.wish.includes(id)){next.wish.push(id);recordSelection(next,id,'wish',true,body.goal);}
    }else return json({error:'Invalid update'},400);
    const serialized=JSON.stringify(cleanCatalog(next));if(new TextEncoder().encode(serialized).byteLength>LIMIT)return json({error:'Library size limit reached'},413);
    const saved=await bucket.put(KEY,serialized,{onlyIf:new Headers(current.revision?{'If-Match':current.revision}:{'If-None-Match':'*'}),httpMetadata:{contentType:'application/json',cacheControl:'private, no-store'}});
    if(saved===null)return json({error:'Library changed. Refresh and retry.'},409);
    return json(await read(bucket));
  }catch{return json({error:'Music storage is unavailable'},503);}
}
