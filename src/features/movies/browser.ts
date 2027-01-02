import {imdbUrl,parseImdbCsv,type Movie,type Catalog,type MovieStatus,cleanMovie,isRecord,needsPosterLookup,newestDiscoveries,onImdbWatchlist,isMovieLibraryEntry,rankMovieRecommendations,freshRecommendationOrder,cleanRecommendationProfile,cleanMovieClassification,cleanMovieNovelty,type MovieClassification,type MovieNovelty,type MovieGoal,type RecommendationProfile,type RecommendationFeedback} from './catalog';
import {GIZMO_CATEGORIES,cleanGizmo,rotateGizmo,type GizmoMovie,type GizmoCatalog} from './gizmo';
type View='gizmo'|'shortlist'|'library'|'suggested'|'watched'|'random'|'imdb-queue';
type PublicMovie=Pick<Movie,'id'|'title'|'year'|'rating'|'runtime'|'poster'>;
// Sample without replacement from the whole eligible pool. Prefer fresh titles on reroll.
export function sampleMovieIds(pool:readonly Movie[],size:number,previous:readonly string[]=[]):string[]{
  const old=new Set(previous),fresh=pool.filter(m=>!old.has(m.id));
  const n=Math.min(Math.max(0,size),pool.length);
  const candidates=fresh.length>=n?fresh:[...pool];
  for(let i=0;i<n;i++){
    const j=i+Math.floor(Math.random()*(candidates.length-i));
    [candidates[i],candidates[j]]=[candidates[j],candidates[i]];
  }
  return candidates.slice(0,n).map(m=>m.id);
}
// A rotating, weighted selection from the entire original unwatched movie pool.
const watchlistCandidate=(m:Movie)=>onImdbWatchlist(m)&&(m.status==='library'||m.status==='suggested')&&isMovieLibraryEntry(m);
const movieGenres=(m:Movie)=>m.genres.toLowerCase().split(',').map(g=>g.trim()).filter(Boolean);
const preferredGenres=new Set(['animation','comedy','crime','fantasy','mystery','sci-fi','science fiction','thriller']);
export function curateWatchlist(pool:readonly Movie[],size=6,previous:readonly string[]=[],randomFor:(id:string)=>number=()=>Math.random()):Movie[]{
  const old=new Set(previous);
  const ranked=pool.filter(watchlistCandidate).map(movie=>{
    const genres=movieGenres(movie);
    const rating=movie.rating??0,runtime=movie.runtime??0;
    const preferred=rating>=6.5&&runtime>=70&&runtime<=125;
    // Favor strong ratings, manageable runtime and distinctive genres, but no hard genre filter.
    const weight=(1+Math.max(0,rating-6.5)*.8)*(runtime>=75&&runtime<=115?1.35:1)*(genres.some(g=>preferredGenres.has(g))?1.8:1);
    const key=-Math.log(Math.max(Number.EPSILON,Math.min(1,randomFor(movie.id))))/weight;
    return {movie,genre:genres[0]??'',tier:preferred?0:1,repeat:old.has(movie.id)?1:0,key};
  }).sort((a,b)=>a.tier-b.tier||a.repeat-b.repeat||a.key-b.key);
  const picks:Movie[]=[],selected=new Set<string>(),genres=new Map<string,number>();
  // Soft diversity cap; relax it before settling for something outside the preferred tier.
  for(const tier of [0,1])for(const repeat of [0,1])for(const relax of [false,true]){
    for(const entry of ranked){
      if(picks.length>=size)return picks;
      if(entry.tier!==tier||entry.repeat!==repeat||selected.has(entry.movie.id))continue;
      if(!relax&&entry.genre&&(genres.get(entry.genre)??0)>=2)continue;
      picks.push(entry.movie);selected.add(entry.movie.id);
      if(entry.genre)genres.set(entry.genre,(genres.get(entry.genre)??0)+1);
    }
  }
  return picks;
}
type RecommendationGroup='watchlist'|'discovery'|'shortlist'|'gizmo';
type RecommendationHistory=Partial<Record<MovieGoal,Partial<Record<RecommendationGroup,string[][]>>>>;
const recommendationHistoryKey='movies-recommendation-history-v2';
const recentBatchLimit=4;
const activeViewKey='movies-active-view';
const ownerViews:readonly View[]=['suggested','library','shortlist','gizmo','watched','random','imdb-queue'];
function readRecentIds(value:unknown):string[]{
  return Array.isArray(value)?[...new Set(value.filter((id):id is string=>typeof id==='string'&&/^tt\d{7,12}$/.test(id)))].slice(0,6):[];
}
function restoreRecommendationHistory(activeGoal:MovieGoal):RecommendationHistory{
  const result:RecommendationHistory={};
  try{
    const raw:unknown=JSON.parse(sessionStorage.getItem(recommendationHistoryKey)??'null');
    if(isRecord(raw)){
      for(const goal of ['now','collection','discovery'] as const){
        const source=raw[goal];if(!isRecord(source))continue;
        const rows:Partial<Record<RecommendationGroup,string[][]>>={};
        for(const row of ['watchlist','discovery','shortlist','gizmo'] as const){
          const batches=source[row];if(!Array.isArray(batches))continue;
          rows[row]=batches.slice(0,recentBatchLimit).map(readRecentIds).filter(ids=>ids.length>0);
        }
        result[goal]=rows;
      }
    }else{
      // One-time migration of the previous version's latest visible picks.
      const watchlist=readRecentIds(JSON.parse(sessionStorage.getItem('movies-recent-watchlist-picks')??'[]'));
      const gizmo=readRecentIds(JSON.parse(sessionStorage.getItem('movies-recent-gizmo-picks')??'[]'));
      result[activeGoal]={...(watchlist.length?{watchlist:[watchlist]}:{}),...(gizmo.length?{gizmo:[gizmo]}:{})};
    }
  }catch{}
  return result;
}
function restoreOwnerView():View {
  try{
    if(performance.getEntriesByType('navigation').some(e=>(e as PerformanceNavigationTiming).type==='reload')){
      const saved=sessionStorage.getItem(activeViewKey) as View|null;
      if(saved&&ownerViews.includes(saved))return saved;
    }
  }catch{}
  return 'suggested';
}
function rememberOwnerView(view:View){try{sessionStorage.setItem(activeViewKey,view);}catch{}}
export function initializeMovies(){
  const found=document.querySelector<HTMLElement>('.cinema[data-manage]');
  if(!found)return;
  const root=found;
  const manage=root.dataset.manage==='yes';
  // Owner 30.12.2026 21.28: one header row, title first and then the buttons (A).
  // B (title on its own row) stays only as an explicit comparison URL.
  // A is the approved stable layout; its phone version still has two rows.
  const headerParam=new URLSearchParams(location.search).get('header');
  const headerPreview=manage?(headerParam==='b'?'b':'a'):null;
  if(headerPreview==='a'||headerPreview==='b'){
    root.dataset.headerPreview=headerPreview;
    if(headerPreview==='a'){
      const tabs=root.querySelector<HTMLElement>('.control-tabs');
      const heading=root.querySelector<HTMLElement>('.heading');
      const shuffle=heading?.querySelector('.shuffle-control');
      if(tabs&&heading&&shuffle)heading.insertBefore(tabs,shuffle);
    }
  }
  const api=manage?'/current/movies/manage/api/library':'/api/current/movies';
  const gizmoApi='/current/movies/manage/api/gizmo';
  const grid=root.querySelector<HTMLUListElement>('#movie-grid')!;
  const count=root.querySelector<HTMLElement>('#movie-count')!;
  const band=root.querySelector<HTMLElement>('#movie-view-band');
  const bandTitle=root.querySelector<HTMLElement>('#movie-view-title');
  const bandArrows=root.querySelector<HTMLElement>('#movie-band-arrows');
  const notice=root.querySelector<HTMLElement>('#movies-notice')!;
  const order=root.querySelector<HTMLSelectElement>('#movie-order')!;
  const search=root.querySelector<HTMLInputElement>('#movie-search');
  const genre=root.querySelector<HTMLSelectElement>('#library-genre');
  const runtime=root.querySelector<HTMLSelectElement>('#library-runtime');
  const libraryPanel=root.querySelector<HTMLElement>('#library-panel');
  const searchRow=root.querySelector<HTMLElement>('.search-filter-row');
  const more=root.querySelector<HTMLButtonElement>('#movies-more');
  const posterSync=root.querySelector<HTMLButtonElement>('#poster-sync');
  const posterStatus=root.querySelector<HTMLElement>('#poster-sync-status');
  let profile:RecommendationProfile|undefined,feedback:RecommendationFeedback[]=[],classification:MovieClassification|undefined,novelty:MovieNovelty|undefined;
  let goal:MovieGoal='now';
  try{const saved=sessionStorage.getItem('movies-recommendation-goal');if(saved==='now'||saved==='collection'||saved==='discovery')goal=saved;}catch{}
  const goalButtons=root.querySelectorAll<HTMLButtonElement>('[data-movie-goal]');
  const goalNav=root.querySelector<HTMLElement>('#movie-goals');
  const movieFilters=root.querySelector<HTMLElement>('#movie-filters');
  let movies:Movie[]=[],revision:string|null=null,view:View=manage?restoreOwnerView():'shortlist',limit=48,busy=false;
  if(manage)rememberOwnerView(view);
  const recommendationPages:Record<RecommendationGroup,number>={watchlist:0,discovery:0,shortlist:0,gizmo:0};
  // Width alone determines card columns. Mobile Suggestions still page in six-title batches.
  function recommendationSize(){return window.innerWidth<=700?6:window.innerWidth>1049?5:window.innerWidth>850?4:3;}
  const searchable=(v:View)=>v==='library'||v==='shortlist'||v==='gizmo'||v==='watched';
  const viewTitles:Record<View,string>={suggested:'Top Picks from Your Watchlist',library:'Watchlist',shortlist:'Shortlist',gizmo:'♡ Gizmo',watched:'Watched',random:'Shuffle','imdb-queue':'IMDb Queue'};
  let gizmos:GizmoMovie[]=[],gizmoRevision:string|null=null,gizmoBusy=false,gizmoReady=false,gizmoUnavailable=false,gizmoPosterEnabled=false,gizmoPosterRunning=false;
  const gizmoPanel=root.querySelector<HTMLElement>('#gizmo-panel');
  const gRandom=new Map<string,number>(),gizmoRandom=(id:string)=>{let r=gRandom.get(id);if(r===undefined){r=Math.random();gRandom.set(id,r);}return r;};
  const gFilter=(id:string)=>root.querySelector<HTMLSelectElement|HTMLInputElement>('#gizmo-'+id)?.value??'';
  const gMatch=(m:GizmoMovie)=>{const term=view==='gizmo'?(search?.value.trim().toLowerCase()??''):'';return !term||[m.title,m.genres,m.year??'',...m.categories].join(' ').toLowerCase().includes(term);};
  // Freeze prior history for this page load so poster updates, goal switches and
  // pagination never reroll existing cards. Record the actual visible page, not
  // just the initial roster; a reload then avoids the last several visible batches.
  const priorHistory:RecommendationHistory=manage?restoreRecommendationHistory(goal):{};
  const nextHistory:RecommendationHistory=JSON.parse(JSON.stringify(priorHistory));
  const recentFor=(row:RecommendationGroup)=>priorHistory[goal]?.[row]??[];
  function rememberVisible(row:RecommendationGroup,ids:string[]){
    if(!manage||!ids.length)return;
    const rows=nextHistory[goal]??(nextHistory[goal]={});
    const old=rows[row]??[];
    if(old[0]?.length===ids.length&&old[0].every((id,i)=>id===ids[i]))return;
    rows[row]=[ids,...old.filter(batch=>batch.length!==ids.length||batch.some((id,i)=>id!==ids[i]))].slice(0,recentBatchLimit);
    try{sessionStorage.setItem(recommendationHistoryKey,JSON.stringify(nextHistory));}catch{}
  }
  const watchlistRandom=new Map<string,number>();
  const stableRandom=(id:string)=>{let value=watchlistRandom.get(id);if(value===undefined){value=Math.random();watchlistRandom.set(id,value);}return value;};
  // A new page load gets fresh shortlist ranks; rerenders retain the same order.
  const shortlistRanks=new Map<string,number>();
  let randomIds:string[]=[],lastRandomSize=0;
  let posterLookupEnabled=false,posterRunning=false,posterPaused=false,posterTimer:ReturnType<typeof setTimeout>|undefined,visiblePosterIds:string[]=[];
  const tell=(text:string,error=false)=>{notice.textContent=text;notice.dataset.error=String(error);};
  function el<K extends keyof HTMLElementTagNameMap>(tag:K,classname?:string,text?:string){
    const node=document.createElement(tag);if(classname)node.className=classname;if(text)node.textContent=text;return node;
  }
  function button(text:string,label:string,callback:()=>void,classname='action-button'){
    const node=el('button',classname,text);node.type='button';node.title=label;node.setAttribute('aria-label',label);
    node.disabled=busy||gizmoBusy;node.addEventListener('click',callback);return node;
  }
  function actionMenu(title:string,content:HTMLElement,icon='⋯'){
    const details=el('details','card-menu'),summary=el('summary','',icon);
    const label=icon==='ⓘ'?'Movie information':'More actions';
    summary.setAttribute('aria-label',label+' for '+title);summary.title=label;
    details.append(summary,content);return details;
  }
  // Overlay buttons stay separate from the poster's link. Text labels and symbols distinguish the two lists.
  function bookmark(symbol:string,name:string,label:string,callback:(()=>void)|null,side:'imdb'|'shortlist',state:'empty'|'selected'|'pending'){
    const node=callback?button('',label,callback,'movie-bookmark') : el('span','movie-bookmark');
    node.classList.add('bookmark-'+side);node.dataset.state=state;
    if(!callback){node.setAttribute('aria-label',label);node.title=label;node.setAttribute('role','img');}
    node.append(el('span','bookmark-symbol',symbol),el('span','bookmark-label',name));
    return node;
  }
  function card(movie:Movie,index:number,ownerActions=manage,showPersonalText=true){
    const li=el('li',manage?'has-actions':'');li.dataset.id=movie.id;
    if(manage)li.dataset.origin=movie.origin==='discovery'?'discovery':'watchlist';
    const link=el('a','film');link.href=imdbUrl(movie.id);link.target='_blank';link.rel='noopener noreferrer';
    const title=movie.title+(movie.year?' ('+movie.year+')':'');
    link.setAttribute('aria-label',title+', IMDb '+(movie.rating?.toFixed(1)??'unrated')+(movie.runtime?', '+movie.runtime+' minutes':'')+' (opens in a new tab)');
    const art=el('div','artwork');
    const placeholder=()=>{
      const fallback=el('div','placeholder poster-placeholder');fallback.setAttribute('aria-hidden','true');
      fallback.append(el('span','poster-placeholder-label','Poster unavailable'),el('strong','poster-placeholder-title',movie.title),el('span','poster-placeholder-year',movie.year?.toString()));
      art.replaceChildren(fallback);
    };
    if(movie.poster){
      const image=el('img');image.alt=movie.title+' – movie poster';image.width=592;image.height=841;
      image.loading=index<4?'eager':'lazy';image.decoding='async';image.referrerPolicy='no-referrer';
      image.addEventListener('error',placeholder,{once:true});image.src=movie.poster;art.append(image);
    }else placeholder();
    const info=el('div','film-info');const name=el('h2','',title);name.title=title;info.append(name);
    const gizmo=manage?gizmos.find(g=>g.id===movie.id&&g.feedback!=='rejected'):undefined;
    if(gizmo&&showPersonalText)info.append(el('span','gizmo-chip',(gizmo.feedback==='favorite'?'♥':'♡')+' Gizmo'));
    const meta=el('div','metadata');const rating=el('span','','');const star=el('span','rating-star','★ ');star.setAttribute('aria-hidden','true');rating.append(star,el('strong','',movie.rating===null?'—':movie.rating.toFixed(1)));rating.setAttribute('aria-label','IMDb '+(movie.rating?.toFixed(1)??'unrated'));meta.append(rating,el('span','runtime',movie.runtime===null?'— min':movie.runtime+' min'));if(manage&&movie.type!=='Movie')meta.append(el('span','entry-type',movie.type));info.append(meta);link.append(art,info);li.append(link);
    if(ownerActions){
      // Left: separate IMDb queue, visibly pending until the actual IMDb addition is confirmed.
      if(movie.origin==='discovery'){
        if(movie.imdbWatchlist==='queued'){
          li.append(bookmark('…','IMDb','Cancel IMDb Watchlist request for '+movie.title,()=>{void update({action:'imdb-watchlist',id:movie.id,command:'cancel'});},'imdb','pending'));
        }else if(movie.imdbWatchlist==='saved'){
          li.append(bookmark('✓','IMDb','On IMDb Watchlist: '+movie.title,null,'imdb','selected'));
        }else if(movie.status!=='watched'&&movie.status!=='dismissed'){
          li.append(bookmark('+','IMDb','Queue '+movie.title+' for IMDb Watchlist',()=>{void update({action:'imdb-watchlist',id:movie.id,command:'queue'});},'imdb','empty'));
        }
      }else{
        // Non-discovery titles come from the imported watchlist, not a new unverified save.
        li.append(bookmark('✓','IMDb','From your imported IMDb Watchlist: '+movie.title,null,'imdb','selected'));
      }
      // Right: own shortlist, fully independent of the IMDb state.
      if(movie.status==='shortlist'){
        li.append(bookmark('✓','List','Remove '+movie.title+' from shortlist',()=>{void update({action:'status',id:movie.id,status:'library'});},'shortlist','selected'));
      }else if(movie.status!=='watched'){
        li.append(bookmark('+','List','Add '+movie.title+' to shortlist',()=>{void update({action:'status',id:movie.id,status:'shortlist'});},'shortlist','empty'));
      }
      // Direct, compact actions; details show only genre information. Shortlist removal stays on the List bookmark.
      const actions=el('div','gizmo-footer personal-footer');
      if(movie.status!=='watched'&&movie.status!=='dismissed'){
        const watched=button('','Mark '+movie.title+' watched',()=>{void update({action:'status',id:movie.id,status:'watched'});},'text-action personal-watched');
        const ns='http://www.w3.org/2000/svg',eye=document.createElementNS(ns,'svg');
        for(const [key,value] of Object.entries({viewBox:'0 0 24 24',width:'20',height:'20',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))eye.setAttribute(key,value);
        const shape=document.createElementNS(ns,'path');shape.setAttribute('d','M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z');
        const pupil=document.createElementNS(ns,'circle');pupil.setAttribute('cx','12');pupil.setAttribute('cy','12');pupil.setAttribute('r','2.5');eye.append(shape,pupil);watched.append(eye);actions.append(watched);
      }
      if(movie.status==='suggested'||(view==='suggested'&&watchlistCandidate(movie)))actions.append(button('×','Dismiss '+movie.title,()=>{void update({action:'status',id:movie.id,status:'dismissed'});},'text-action personal-dismiss'));
      if(movie.status==='watched'||movie.status==='dismissed')actions.append(button('↶','Restore '+movie.title+' to library',()=>{void update({action:'status',id:movie.id,status:'library'});},'text-action personal-restore'));
      const panel=el('div','gizmo-card-panel');
      if(movie.genres)panel.append(el('div','gizmo-categories',(movie.type!=='Movie'?movie.type+' · ':'')+movie.genres));
      else panel.append(el('div','gizmo-categories','No genre information.'));
      actions.append(actionMenu(movie.title,panel,'ⓘ'));
      if(view==='imdb-queue'&&movie.imdbWatchlist==='queued'){
        // Keep this essential handoff action visible only in the queue.
        li.append(button('Confirm saved','Confirm '+movie.title+' was saved on IMDb',()=>{
          if(window.confirm('Only confirm after IMDb shows the title on your Watchlist. Confirm saved?'))void update({action:'imdb-watchlist',id:movie.id,command:'confirm'});
        },'text-action imdb-confirm'));
      }
      if(showPersonalText)li.append(actions);
    }
    return li;
  }
  function gizmoCard(movie:GizmoMovie,index:number){
    const personal=movies.find(m=>m.id===movie.id);
    // The usual bookmarks remain available without inventing personal Watchlist membership.
    const li=card(personal?{...personal,poster:personal.poster??movie.poster}:movie,index,!!personal,false);
    delete li.dataset.origin;delete li.dataset.id;li.dataset.gizmoId=movie.id;li.dataset.gizmoWatched=String(movie.watched);li.classList.add('gizmo-card');
    if(!personal&&movie.feedback!=='rejected'){
      li.append(bookmark('+','IMDb','Queue '+movie.title+' for IMDb Watchlist',()=>{void update({action:'gizmo-personal',id:movie.id,command:'queue'});},'imdb','empty'));
      li.append(bookmark('+','List','Add '+movie.title+' to shortlist',()=>{void update({action:'gizmo-personal',id:movie.id,command:'shortlist'});},'shortlist','empty'));
    }
    const panel=el('div','gizmo-card-panel');
    const genres=movie.genres.split(',').map(g=>g.trim()).filter(Boolean).join(', ');
    if(genres)panel.append(el('div','gizmo-categories',genres));
    // Keep a single, very short spoiler-free synopsis. The full data stays private and unchanged.
    const firstSentence=movie.description.trim().split(/(?<=[.!?])\s+/)[0]??'';
    const shortSynopsis=firstSentence.length<=140?firstSentence:firstSentence.slice(0,137).replace(/\s+\S*$/,'')+'…';
    panel.append(el('p','gizmo-synopsis',shortSynopsis));
    const footer=el('div','gizmo-footer');
    const setFeedback=(field:string,value:unknown)=>{void updateGizmo({action:'feedback',id:movie.id,field,value});};
    if(movie.feedback==='rejected'){
      footer.append(button('↶','Restore '+movie.title+' to Gizmo',()=>setFeedback('feedback',movie.watched?'favorite':'none'),'text-action gizmo-remove'));
    }else{
      const heart=button('',movie.watched?'Undo Gizmo Watched: '+movie.title:'Gizmo Watched: '+movie.title,()=>setFeedback('watchedLiked',!movie.watched),'text-action gizmo-watched gizmo-chip');
      const symbol=el('span','gizmo-heart',movie.watched?'♥':'♡');symbol.setAttribute('aria-hidden','true');
      heart.append(symbol,el('span','gizmo-label',' Gizmo'));heart.setAttribute('aria-pressed',String(movie.watched));
      footer.append(button('×','Remove '+movie.title+' from Gizmo',()=>setFeedback('feedback','rejected'),'text-action gizmo-remove gizmo-dismiss'),heart);
    }
    footer.append(actionMenu(movie.title,panel,'ⓘ'));li.append(footer);
    return li;
  }
  function filteredGizmo(){
    const category=gFilter('category'),state=gFilter('state');
    const rows=gizmos.filter(m=>gMatch(m)&&(!category||m.categories.includes(category as typeof GIZMO_CATEGORIES[number]))&&
      (state==='rejected'?m.feedback==='rejected':m.feedback!=='rejected'&&(state==='watched'?m.watched:state==='unwatched'?!m.watched:true)));
    // Catalog insertion order is preserved on imports and feedback; newest additions first.
    return rows.reverse();
  }
  function matchingMovies(){
    const libraryFilters=searchable(view)&&view!=='gizmo';
    const term=libraryFilters?(search?.value.trim().toLowerCase()??''):'';
    const chosenGenre=libraryFilters?genre?.value.toLowerCase():'';
    const maxRuntime=libraryFilters?Number(runtime?.value||0):0;
    return movies.filter(m=>{
      const matchView=view==='imdb-queue'?m.imdbWatchlist==='queued':view==='random'?m.status==='library'||m.status==='shortlist'||m.status==='suggested':view==='library'?m.status==='library'||m.status==='dismissed'||(onImdbWatchlist(m)&&m.status==='suggested'):view==='suggested'?(!onImdbWatchlist(m)&&m.status==='suggested')||watchlistCandidate(m):m.status===view;
      const matchType=view!=='random'||m.type==='Movie'||m.type==='TV Movie';
      return matchView&&matchType&&(!chosenGenre||movieGenres(m).includes(chosenGenre))&&(!maxRuntime||(m.runtime!==null&&m.runtime<=maxRuntime))&&(!term||[m.title,m.genres,m.year??''].join(' ').toLowerCase().includes(term));
    });
  }
  function updateGenreOptions(){
    if(!genre)return;
    const selected=genre.value;
    const names=[...new Set(movies.flatMap(movie=>movie.genres.split(',').map(g=>g.trim()).filter(Boolean)))].sort((a,b)=>a.localeCompare(b));
    genre.replaceChildren(new Option('All genres',''),...names.map(name=>new Option(name,name)));
    genre.value=names.includes(selected)?selected:'';
  }
  function randomSize(){
    const columns=Math.max(1,getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length);
    return Math.min(12,columns*2);
  }
  function shuffledShortlist(rows:Movie[]){
    for(const m of rows)if(!shortlistRanks.has(m.id))shortlistRanks.set(m.id,Math.random());
    return rows.sort((a,b)=>shortlistRanks.get(a.id)!-shortlistRanks.get(b.id)!);
  }
  function drawRandom(fresh=false){
    randomIds=sampleMovieIds(matchingMovies(),12,fresh?randomIds:[]);
  }
  // Owner-approved 280 ms horizontal page slide. Only visible cards in the
  // selected recommendation group are animated; the actual grid and arrows
  // stay in their settled positions. Respect the user's motion preference.
  const recommendationMotionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const recommendationMotionMs=280;
  let cancelRecommendationMotion=()=>{};
  recommendationMotionPreference.addEventListener('change',()=>cancelRecommendationMotion());
  type MotionCard={node:HTMLElement;clone:HTMLElement;x:number;y:number;width:number;height:number};
  function captureRecommendationCards(group:RecommendationGroup):MotionCard[]{
    if(recommendationMotionPreference.matches||typeof Element.prototype.animate!=='function')return [];
    const base=grid.getBoundingClientRect();
    return Array.from(grid.querySelectorAll<HTMLElement>(':scope > [data-recommendation-row]'))
      .filter(node=>node.dataset.recommendationRow===group)
      .map(node=>{
        const box=node.getBoundingClientRect();
        const clone=node.cloneNode(true) as HTMLElement;
        // The temporary visual copy must never masquerade as a movie or a
        // live navigation/control target, including in accessibility APIs.
        for(const attribute of Array.from(clone.attributes)){
          if(attribute.name.startsWith('data-')||attribute.name==='id')clone.removeAttribute(attribute.name);
        }
        clone.classList.remove('recommendation-edge');
        clone.querySelectorAll('.recommendation-arrow').forEach(arrow=>arrow.remove());
        clone.querySelectorAll('[id]').forEach(element=>element.removeAttribute('id'));
        clone.querySelectorAll('details[open]').forEach(element=>element.removeAttribute('open'));
        clone.querySelectorAll('img').forEach(image=>{image.loading='eager';});
        return {node,clone,x:box.left-base.left,y:box.top-base.top,width:box.width,height:box.height};
      });
  }
  function slideRecommendationPage(group:RecommendationGroup,direction:-1|1,before:MotionCard[]){
    if(!before.length||recommendationMotionPreference.matches)return;
    const after=captureRecommendationCards(group);
    if(!after.length)return;
    const overlays:HTMLElement[]=[],animations:Animation[]=[],hidden:HTMLElement[]=[];
    const width=grid.getBoundingClientRect().width;
    if(width<=0)return;
    const rows=[...new Set(after.map(card=>Math.round(card.y)))];
    let ended=false;
    const cleanup=()=>{
      if(ended)return;
      ended=true;
      for(const animation of animations)animation.cancel();
      for(const overlay of overlays)overlay.remove();
      for(const card of hidden)card.removeAttribute('data-recommendation-motion-hidden');
      cancelRecommendationMotion=()=>{};
    };
    cancelRecommendationMotion=cleanup;
    try{
      // One clip per visual row keeps the same portrait size on phones.
      // A partial final page can contain fewer rows; do not invent extra cards.
      for(const y of rows){
        const old=before.filter(card=>Math.abs(card.y-y)<2);
        const next=after.filter(card=>Math.abs(card.y-y)<2);
        if(!old.length||!next.length)continue;
        const overlay=el('li','recommendation-motion-overlay');
        overlay.dataset.motionGroup=group;
        overlay.setAttribute('aria-hidden','true');
        overlay.inert=true;
        Object.assign(overlay.style,{left:'0px',top:next[0].y+'px',width:width+'px',height:Math.max(...next.map(card=>card.height))+'px'});
        const track=(cards:MotionCard[])=>{
          const strip=el('ul','recommendation-motion-track');
          for(const card of cards){
            Object.assign(card.clone.style,{left:card.x+'px',top:'0px',width:card.width+'px',height:card.height+'px'});
            strip.append(card.clone);
          }
          overlay.append(strip);
          return strip;
        };
        const outgoing=track(old),incoming=track(next);
        grid.append(overlay);overlays.push(overlay);
        for(const card of next){card.node.setAttribute('data-recommendation-motion-hidden','');hidden.push(card.node);}
        const distance=width+12;
        const options:KeyframeAnimationOptions={duration:recommendationMotionMs,easing:'cubic-bezier(.22,.72,.26,1)',fill:'both'};
        animations.push(outgoing.animate([{transform:'translateX(0px)'},{transform:'translateX('+(-direction*distance)+'px)'}],options));
        animations.push(incoming.animate([{transform:'translateX('+(direction*distance)+'px)'},{transform:'translateX(0px)'}],options));
      }
      if(!animations.length){cleanup();return;}
      void Promise.allSettled(animations.map(animation=>animation.finished)).then(cleanup);
    }catch{cleanup();}
  }
  function recommendationRow<T>(key:RecommendationGroup,title:string,items:T[],size:number,makeCard:(item:T,index:number)=>HTMLElement,empty='No titles in this section.'){
    const last=Math.max(0,Math.ceil(items.length/size)-1);
    const page=recommendationPages[key]=Math.min(recommendationPages[key],last);
    const selection=items.slice(page*size,(page+1)*size);
    const header=el('li','recommendation-heading');
    header.dataset.recommendationGroup=key;
    const heading=el('h2','',title);
    heading.append(el('span','recommendation-count',String(items.length)));
    header.append(heading);
    const cards=selection.map(makeCard);
    cards.forEach(card=>{card.dataset.recommendationRow=key;});
    function makeArrow(direction:-1|1){
      const label=(direction===-1?'Previous ':'Next ')+title.replace('♡ ','');
      const arrow=button('',label,()=>{
        cancelRecommendationMotion();
        const before=captureRecommendationCards(key);
        recommendationPages[key]=page+direction;
        render();
        const all=[...root.querySelectorAll<HTMLButtonElement>('.recommendation-arrow')];
        (all.find(b=>b.dataset.group===key&&b.dataset.direction===String(direction))??all.find(b=>b.dataset.group===key))?.focus({preventScroll:true});
        slideRecommendationPage(key,direction,before);
      },'recommendation-arrow '+(direction===-1?'recommendation-prev':'recommendation-next'));
      // A symmetric vector chevron avoids the font-dependent baseline of ‹ and ›.
      const ns='http://www.w3.org/2000/svg',icon=document.createElementNS(ns,'svg');
      for(const [name,value] of Object.entries({viewBox:'0 0 24 24',width:'24',height:'24',fill:'none',stroke:'currentColor','stroke-width':'3.5','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'}))icon.setAttribute(name,value);
      const shape=document.createElementNS(ns,'path');shape.setAttribute('d',direction===-1?'M17 3 7 12 17 21':'M7 3 17 12 7 21');icon.append(shape);arrow.append(icon);
      arrow.dataset.group=key;arrow.dataset.direction=String(direction);
      return arrow;
    }
    const arrows:HTMLButtonElement[]=[];
    if(page>0)arrows.push(makeArrow(-1));
    if(page<last)arrows.push(makeArrow(1));
    if(window.innerWidth<=700&&arrows.length){
      const control=el('div','recommendation-mobile-nav');control.append(...arrows);header.append(control);
    }else if(cards.length){
      for(const arrow of arrows){const index=arrow.dataset.direction==='-1'?0:cards.length-1;cards[index].classList.add('recommendation-edge');cards[index].append(arrow);}
    }
    return {selection,children:[header,...(cards.length?cards:[el('li','recommendation-empty',empty)])]};
  }
  function render(){
    cancelRecommendationMotion();
    const eligible=matchingMovies();
    let filtered=eligible;
    const random=view==='random';
    if(random){
      if(!randomIds.length&&eligible.length)drawRandom();
      const byId=new Map(eligible.map(m=>[m.id,m]));
      filtered=randomIds.flatMap(id=>{const m=byId.get(id);return m?[m]:[];}).slice(0,randomSize());
      lastRandomSize=randomSize();
    }else if(manage&&view==='shortlist'){
      filtered=shuffledShortlist(filtered);
    }
    if(!manage||view==='library'||view==='watched'||view==='shortlist'){
      if(order.value==='rating')filtered.sort((a,b)=>(b.rating??-1)-(a.rating??-1));
      if(order.value==='runtime')filtered.sort((a,b)=>(a.runtime??Infinity)-(b.runtime??Infinity));
      if(order.value==='title')filtered.sort((a,b)=>a.title.localeCompare(b.title));
    }
    const lengths=filtered.flatMap(m=>m.runtime===null?[]:[m.runtime]);
    count.textContent=random?filtered.length+' random picks · '+eligible.length+' eligible':
      filtered.length+' '+(view==='imdb-queue'?'pending IMDb Watchlist requests':view==='library'?'titles':'movies')+(lengths.length&&view==='shortlist'?' · '+Math.min(...lengths)+'–'+Math.max(...lengths)+' min':'');
    count.title=random?movies.length+' total titles in your collection':'';
    if(bandTitle)bandTitle.textContent=viewTitles[view];
    if(band){delete band.dataset.recommendationGroup;bandArrows?.replaceChildren();}
    const goalVisible=manage&&view==='suggested';
    if(searchRow)searchRow.hidden=!searchable(view)&&!goalVisible;
    if(search)search.hidden=!searchable(view);
    if(movieFilters)movieFilters.hidden=!searchable(view);
    if(goalNav)goalNav.hidden=!goalVisible;
    goalButtons.forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.movieGoal===goal)));
    if(search)search.placeholder='Search '+(view==='gizmo'?'Gizmo':viewTitles[view]);
    if(libraryPanel)libraryPanel.hidden=!searchable(view)||view==='gizmo';
    if(gizmoPanel)gizmoPanel.hidden=view!=='gizmo';
    const queueHelp=root.querySelector<HTMLElement>('#imdb-queue-help');
    if(queueHelp)queueHelp.hidden=view!=='imdb-queue';
    const suggestions=manage&&view==='suggested';
    grid.classList.toggle('recommendation-grid',suggestions);
    if(suggestions){
      // Stable session rosters; only the page size depends on the window.
      const eligibleIds=new Set(eligible.map(m=>m.id));
      const discoveryPool=newestDiscoveries(movies).filter(m=>!onImdbWatchlist(m)&&eligibleIds.has(m.id));
      const watchlistPool=eligible.filter(watchlistCandidate);
      // Supply the complete catalog to feedback scoring while ranking only each eligible row.
      const watchlist=rankMovieRecommendations([...watchlistPool,...movies.filter(m=>m.status==='watched'||m.status==='dismissed'||m.status==='shortlist')],goal,profile,feedback,30,recentFor('watchlist'),stableRandom,classification,novelty);
      const discoveries=(classification||(goal==='discovery'&&novelty))?rankMovieRecommendations([...discoveryPool,...movies.filter(m=>m.status==='watched'||m.status==='dismissed'||m.status==='shortlist')],goal,profile,feedback,discoveryPool.length,recentFor('discovery'),stableRandom,classification,novelty):freshRecommendationOrder(discoveryPool,recentFor('discovery'));
      const shortlisted=freshRecommendationOrder(shuffledShortlist(movies.filter(m=>m.status==='shortlist')),recentFor('shortlist'));
      const otherIds=new Set([...watchlist,...discoveries,...shortlisted].map(m=>m.id));
      const unavailable=new Set(movies.filter(m=>m.status==='watched'||m.status==='dismissed').map(m=>m.id));
      const pool=gizmos.filter(m=>gMatch(m)&&!otherIds.has(m.id)&&!unavailable.has(m.id));
      const gizmoPicks=freshRecommendationOrder(rotateGizmo(pool,pool.length,[],gizmoRandom),recentFor('gizmo')).slice(0,30);
      const size=recommendationSize();
      const watchlistRow=recommendationRow('watchlist','Top Picks from Your Watchlist',watchlist,size,(m,i)=>card(m,i));
      const discoveryRow=recommendationRow('discovery','Top Picks',discoveries,size,(m,i)=>card(m,i));
      // The first heading occupies the same fixed band as every collection heading.
      if(band&&bandTitle){
        band.dataset.recommendationGroup='watchlist';
        count.textContent=String(watchlist.length);
        const arrows=watchlistRow.children[0].querySelector('.recommendation-mobile-nav');
        if(arrows)bandArrows?.append(arrows);
      }
      const children=[...watchlistRow.children.slice(1),...discoveryRow.children];
      const displayed=[...watchlistRow.selection,...discoveryRow.selection];
      if(shortlisted.length){
        const row=recommendationRow('shortlist','Shortlist',shortlisted,size,(m,i)=>card(m,i));
        children.push(...row.children);displayed.push(...row.selection);rememberVisible('shortlist',row.selection.map(m=>m.id));
      }
      if(gizmos.length){
        const row=recommendationRow('gizmo','♡ Gizmo',gizmoPicks,size,gizmoCard,'No matching unwatched Gizmo picks.');
        children.push(...row.children);rememberVisible('gizmo',row.selection.map(m=>m.id));
      }
      visiblePosterIds=displayed.map(m=>m.id);
      grid.replaceChildren(...children);
      rememberVisible('watchlist',watchlistRow.selection.map(m=>m.id));
      rememberVisible('discovery',discoveryRow.selection.map(m=>m.id));
      if(more)more.hidden=true;
    }else if(view==='gizmo'){
      const rows=filteredGizmo();visiblePosterIds=[];
      count.textContent=rows.length+' Gizmo movies';
      const rejected=gFilter('state')==='rejected';
      const upcoming=rejected?rows:rows.filter(m=>!m.watched);
      const watched=rejected?[]:rows.filter(m=>m.watched);
      grid.replaceChildren(...upcoming.slice(0,limit).map(gizmoCard));
      if(watched.length){
        const header=el('li','recommendation-heading');header.dataset.recommendationGroup='gizmo-watched';
        const title=el('h2','','♥ Gizmo Watched');title.append(el('span','recommendation-count',String(watched.length)));
        header.append(title);grid.append(header,...watched.slice(0,limit).map(gizmoCard));
      }
      if(!rows.length)grid.append(el('li','recommendation-empty',gizmoUnavailable?'Gizmo is unavailable. Try refreshing.':gizmoReady?'No matching Gizmo movies.':'Loading Gizmo…'));
      if(more)more.hidden=upcoming.length<=limit&&watched.length<=limit;
    }else{
      const displayed=random?filtered:filtered.slice(0,limit);
      visiblePosterIds=displayed.map(m=>m.id);
      grid.replaceChildren(...displayed.map((m,i)=>card(m,i)));
      if(!filtered.length)grid.append(el('li','placeholder',view==='imdb-queue'?'No pending IMDb Watchlist requests.':'No titles in this view.'));
      if(more)more.hidden=random||filtered.length<=limit;
    }
    const queueCount=movies.filter(m=>m.imdbWatchlist==='queued').length;
    const badge=root.querySelector<HTMLElement>('#queue-badge');if(badge){badge.hidden=queueCount===0;badge.textContent=queueCount?'('+queueCount+')':'';}
    root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(node=>{
      node.setAttribute('aria-pressed',String(node.dataset.view===view||(random&&node.dataset.view==='library')));
      if(node.dataset.view==='random'){node.hidden=!(random||view==='library'||view==='suggested'||view==='shortlist');node.setAttribute('aria-label',random?'Shuffle again':'Shuffle');node.title=random?'Shuffle again':'Shuffle the entire unwatched movie collection';}
      if(node.dataset.view==='imdb-queue')node.textContent='IMDb Queue ('+queueCount+')';
    });
    refreshPosterButton();
    queueVisiblePosters();
    if(manage&&(view==='gizmo'||view==='suggested')&&gizmoPosterEnabled&&!gizmoPosterRunning&&!gizmoBusy&&gizmos.some(m=>needsPosterLookup(m)))void fillGizmoPosters();
  }
  function refreshPosterButton(){
    if(!posterSync)return;
    const pending=movies.filter(m=>needsPosterLookup(m)).length;
    posterSync.textContent=posterRunning?'Stop poster lookup':'Fill missing posters ('+pending+')';
    posterSync.disabled=!posterLookupEnabled||(!posterRunning&&pending===0);
    if(posterStatus&&!posterRunning&&!posterPaused)posterStatus.textContent=posterLookupEnabled?
      movies.filter(m=>!!m.poster).length+' of '+movies.length+' titles have posters'+(pending?' · '+pending+' left to look up':' · lookup complete'):'TMDB poster lookup is not configured.';
  }
  function queueVisiblePosters(){
    clearTimeout(posterTimer);
    if(!manage||!posterLookupEnabled||posterRunning||posterPaused||busy||!movies.some(m=>visiblePosterIds.includes(m.id)&&needsPosterLookup(m)))return;
    posterTimer=setTimeout(()=>{if(!busy&&!posterRunning&&!posterPaused)void fillPosters(false);},350);
  }
  const pause=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms));
  async function fillPosters(all:boolean){
    if(!manage||!posterLookupEnabled||posterRunning)return;
    posterRunning=true;posterPaused=false;refreshPosterButton();
    let found=0,notFound=0;
    try{
      while(!posterPaused){
        if(busy){await pause(400);continue;}
        const pool=all?movies:movies.filter(m=>visiblePosterIds.includes(m.id));
        const ids=pool.filter(m=>needsPosterLookup(m)).slice(0,8).map(m=>m.id);
        if(!ids.length)break;
        busy=true;render();
        if(posterStatus)posterStatus.textContent='Looking up posters… '+found+' found, '+notFound+' unavailable; '+movies.filter(m=>!!m.poster).length+' / '+movies.length+' with images.';
        try{
          const res=await fetch(api,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'lookup-posters',ids,revision})});
          if(res.status===409){await load();throw new Error('Library changed in another tab. Resume poster lookup to continue.');}
          if(!res.ok){const error=await res.json().catch(()=>({}));throw new Error(error.error||'Poster lookup unavailable. Try again later.');}
          const data=await res.json() as {catalog:Catalog;revision:string|null;posterLookupEnabled?:boolean;posterLookup?:{checked:number;found:number;notFound:number;retry:number}};
          profile=data.catalog.recommendationProfile;feedback=data.catalog.recommendationFeedback??[];classification=data.catalog.recommendationClassification;novelty=data.catalog.recommendationNovelty;movies=(data.catalog.movies as Movie[]).filter(isMovieLibraryEntry);revision=data.revision;posterLookupEnabled=data.posterLookupEnabled===true;
          found+=data.posterLookup?.found??0;notFound+=data.posterLookup?.notFound??0;
          if(data.posterLookup?.retry)throw new Error('Some TMDB lookups temporarily unavailable. Resume later; completed work was saved.');
        }finally{busy=false;render();}
        // Keep the batch throughput below the upstream limit and leave a gap for editing.
        await pause(450);
      }
    }catch(error){
      posterPaused=true;
      if(posterStatus)posterStatus.textContent=error instanceof Error?error.message:'Poster lookup paused.';
    }finally{
      posterRunning=false;busy=false;render();
      if(posterStatus&&!posterPaused)posterStatus.textContent=movies.filter(m=>!!m.poster).length+' of '+movies.length+' titles have posters · '+found+' new'+(notFound?', '+notFound+' unavailable':'')+'.';
      else if(posterStatus&&posterStatus.textContent?.startsWith('Pausing'))posterStatus.textContent='Poster lookup paused. Completed posters are saved.';
    }
  }
  async function loadGizmo(){
    const res=await fetch(gizmoApi,{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
    if(!res.ok)throw new Error('Could not load Gizmo ('+res.status+').');
    const data=await res.json() as {catalog:GizmoCatalog;revision:string|null;posterLookupEnabled:boolean};
    if(!data.catalog||!Array.isArray(data.catalog.movies))throw new Error('Invalid Gizmo response.');
    gizmos=data.catalog.movies;gizmoRevision=data.revision;gizmoPosterEnabled=data.posterLookupEnabled===true;gizmoReady=true;gizmoUnavailable=false;render();
  }
  async function postGizmo(change:Record<string,unknown>){
    const res=await fetch(gizmoApi,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({...change,revision:gizmoRevision})});
    if(res.status===409){await loadGizmo();throw new Error('Gizmo changed in another tab. Please retry.');}
    if(!res.ok){const error=await res.json().catch(()=>({}));throw new Error(error.error||'Could not update Gizmo.');}
    const data=await res.json() as {catalog:GizmoCatalog;revision:string|null;posterLookupEnabled:boolean;posterLookup?:{retry:number}};
    gizmos=data.catalog.movies;gizmoRevision=data.revision;gizmoPosterEnabled=data.posterLookupEnabled===true;return data;
  }
  async function updateGizmo(change:Record<string,unknown>){
    if(!manage||gizmoBusy||!gizmoReady)return;
    gizmoBusy=true;render();tell('Saving Gizmo…');
    try{await postGizmo(change);tell('Gizmo saved.');}
    catch(error){tell(error instanceof Error?error.message:'Could not save Gizmo.',true);}
    finally{gizmoBusy=false;render();}
  }
  async function fillGizmoPosters(){
    if(!gizmoPosterEnabled||gizmoPosterRunning||gizmoBusy)return;
    gizmoPosterRunning=true;
    try{
      while(gizmoPosterEnabled){
        if(gizmoBusy){await pause(400);continue;}
        const ids=gizmos.filter(m=>needsPosterLookup(m)).slice(0,8).map(m=>m.id);
        if(!ids.length)break;
        gizmoBusy=true;
        try{const data=await postGizmo({action:'lookup-posters',ids});if(data.posterLookup?.retry)throw new Error('Some Gizmo posters could not be fetched. Retry by refreshing.');}
        finally{gizmoBusy=false;render();}
        await pause(450);
      }
    }catch(error){gizmoPosterEnabled=false;tell(error instanceof Error?error.message:'Gizmo poster lookup paused.',true);}
    finally{gizmoPosterRunning=false;render();}
  }
  async function load(){
    const res=await fetch(api,{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
    if(!res.ok)throw new Error('Could not load movies ('+res.status+').');
    const data=await res.json();
    if(manage){profile=data.catalog.recommendationProfile;feedback=data.catalog.recommendationFeedback??[];classification=data.catalog.recommendationClassification;novelty=data.catalog.recommendationNovelty;movies=(data.catalog.movies as Movie[]).filter(isMovieLibraryEntry);revision=data.revision as string|null;posterLookupEnabled=data.posterLookupEnabled===true;updateGenreOptions();}
    else movies=(data.movies as PublicMovie[]).map(movie=>({...movie,type:'Movie',genres:'',status:'shortlist'}));
    render();
  }
  async function update(change:Record<string,unknown>){
    if(!manage||busy||gizmoBusy)return;
    const scopedChange=change.action==='status'&&view==='suggested'?{...change,goal}:change;
    busy=true;render();tell('Saving…');
    try{
      const res=await fetch(api,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({...scopedChange,revision})});
      if(res.status===409){await load();tell('The library changed in another tab. Please retry.',true);return;}
      if(!res.ok){const error=await res.json().catch(()=>({}));throw new Error(error.error||'Could not save changes.');}
      const data=await res.json() as {catalog:Catalog;revision:string|null;posterLookupEnabled?:boolean};
      profile=data.catalog.recommendationProfile;feedback=data.catalog.recommendationFeedback??[];classification=data.catalog.recommendationClassification;novelty=data.catalog.recommendationNovelty;movies=(data.catalog.movies as Movie[]).filter(isMovieLibraryEntry);revision=data.revision;posterLookupEnabled=data.posterLookupEnabled===true;updateGenreOptions();tell(change.action==='gizmo-personal'&&change.command==='queue'?'Queued for IMDb. Not added yet.':change.action==='imdb-watchlist'?(change.command==='queue'?'Queued for IMDb. Not added yet.':change.command==='cancel'?'IMDb request cancelled.':'IMDb save confirmed.'):'Saved.');
      if(change.action==='import'&&posterLookupEnabled&&!posterPaused)setTimeout(()=>{if(!posterRunning&&!busy&&!posterPaused)void fillPosters(true);},150);
    }catch(error){tell(error instanceof Error?error.message:'Could not save changes.',true);}
    finally{busy=false;render();}
  }
  root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(node=>node.addEventListener('click',()=>{
    const next=node.dataset.view as View;
    root.querySelector<HTMLDetailsElement>('#movies-utility')?.removeAttribute('open');
    root.querySelector<HTMLDetailsElement>('#movie-filters')?.removeAttribute('open');
    if(next==='random'){
      if(view==='random')drawRandom(true);
      else{view='random';drawRandom();}
    }else{
      if(next!==view){recommendationPages.watchlist=recommendationPages.discovery=recommendationPages.shortlist=recommendationPages.gizmo=0;if(search)search.value='';if(genre)genre.value='';if(runtime)runtime.value='';order.value='curated';}
      view=next;
    }
    if(manage)rememberOwnerView(view);
    limit=48;render();
  }));
  goalButtons.forEach(node=>node.addEventListener('click',()=>{
    const next=node.dataset.movieGoal;
    if(next!=='now'&&next!=='collection'&&next!=='discovery')return;
    if(next===goal)return;
    goal=next;recommendationPages.watchlist=recommendationPages.discovery=0;
    try{sessionStorage.setItem('movies-recommendation-goal',goal);}catch{}
    render();
  }));
  order.addEventListener('change',()=>{limit=48;render()});
  search?.addEventListener('input',()=>{limit=48;if(view==='random')drawRandom();render()});
  [genre,runtime].forEach(element=>element?.addEventListener('change',()=>{limit=48;render();}));
  window.addEventListener('resize',()=>{if((view==='random'&&randomSize()!==lastRandomSize)||view==='suggested')render();});
  more?.addEventListener('click',()=>{limit+=48;render()});
  posterSync?.addEventListener('click',()=>{if(posterRunning){posterPaused=true;if(posterStatus)posterStatus.textContent='Pausing after the current batch…';}else{posterPaused=false;void fillPosters(true);}});
  root.querySelector<HTMLFormElement>('#movie-import')?.addEventListener('submit',async e=>{
    e.preventDefault();if(busy)return;
    const file=root.querySelector<HTMLInputElement>('#movie-file')?.files?.[0];
    const kind=root.querySelector<HTMLSelectElement>('#movie-import-kind')!.value;
    if(!file||file.size>900000){tell('Choose a CSV or JSON file below 900 KB.',true);return;}
    try{
      if(kind==='recommendation-novelty'){
        if(file.name.toLowerCase().endsWith('.csv'))throw new Error('Recommendation novelty requires JSON.');
        const raw:unknown=JSON.parse(await file.text());
        const novelty=cleanMovieNovelty(isRecord(raw)&&'recommendationNovelty' in raw?raw.recommendationNovelty:raw);
        if(!novelty)throw new Error('Invalid recommendation novelty profile.');
        await update({action:'recommendation-novelty',novelty});
        return;
      }
      if(kind==='recommendation-classification'){
        if(file.name.toLowerCase().endsWith('.csv'))throw new Error('Recommendation classification requires JSON.');
        const raw:unknown=JSON.parse(await file.text());
        const classification=cleanMovieClassification(isRecord(raw)&&'recommendationClassification' in raw?raw.recommendationClassification:raw);
        if(!classification)throw new Error('Invalid recommendation classification.');
        await update({action:'recommendation-classification',classification});
        return;
      }
      if(kind==='recommendation-profile'){
        if(file.name.toLowerCase().endsWith('.csv'))throw new Error('Recommendation profile requires JSON.');
        const raw:unknown=JSON.parse(await file.text());
        const profile=cleanRecommendationProfile(isRecord(raw)&&'recommendationProfile' in raw?raw.recommendationProfile:raw);
        if(!profile)throw new Error('Invalid recommendation profile.');
        await update({action:'recommendation-profile',profile});
        return;
      }
      if(kind==='gizmo'){
        if(file.name.toLowerCase().endsWith('.csv'))throw new Error('Gizmo requires JSON with category and compatibility fields.');
        const raw:unknown=JSON.parse(await file.text());
        const entries=Array.isArray(raw)?raw:isRecord(raw)&&Array.isArray(raw.movies)?raw.movies:null;
        if(!entries||!entries.length||entries.some(e=>!cleanGizmo(e)))throw new Error('Invalid Gizmo JSON.');
        await updateGizmo({action:'import',movies:entries});
        return;
      }
      if(kind==='imdb-sync'&&!file.name.toLowerCase().endsWith('.csv'))throw new Error('IMDb Watchlist sync requires a verified IMDb CSV export.');
      let entries:Movie[];
      if(file.name.toLowerCase().endsWith('.csv'))entries=parseImdbCsv(await file.text());
      else {
        const raw:unknown=JSON.parse(await file.text());
        const list=Array.isArray(raw)?raw:isRecord(raw)&&Array.isArray(raw.movies)?raw.movies:null;
        if(!list)throw new Error('JSON must contain a movies array.');
        entries=list.map(e=>{const m=cleanMovie(e);if(!m)throw new Error('Invalid movie in JSON.');return m;});
      }
      await update({action:'import',kind,movies:entries});
    }catch(error){tell(error instanceof Error?error.message:'Invalid import file.',true);}
  });
  root.querySelectorAll<HTMLSelectElement|HTMLInputElement>('#gizmo-panel select,#gizmo-panel input').forEach(element=>element.addEventListener('change',()=>{limit=48;render();}));
  tell('Loading…');void load().then(()=>tell('')).catch(error=>{count.textContent='Unavailable';tell(error instanceof Error?error.message:'Unable to load movies.',true);});
  if(manage)void loadGizmo().catch(()=>{gizmoUnavailable=true;render();});
}
