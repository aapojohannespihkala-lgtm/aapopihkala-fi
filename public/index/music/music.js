// The catalogue and all choices are fetched from the owner-only API. No personal data in static assets.
let albumsById=new Map();let state={wish:[],favorites:[],dismissed:[],vinyl:[],listened:[],custom:[]},profile=null,classificationModel=null,feedback=[],revision=null,busy=false,ready=false;
const api='/index/music/api';
function apply(payload){const c=payload.catalog;if(!c||!Array.isArray(c.albums))throw new Error('Invalid library response');revision=payload.revision;albumBatch=c.albums;albumsById=new Map(albumBatch.map(a=>[a.id,a]));state={wish:c.wish,favorites:c.favorites,dismissed:c.dismissed,vinyl:c.vinyl,listened:c.listened||[],custom:[]};profile=c.recommendationProfile||null;classificationModel=c.classificationModel||null;feedback=c.recommendationEvents||[];images=Object.fromEntries(albumBatch.filter(x=>x.cover).map(x=>[x.id,{file:'/index/music/cover/'+encodeURIComponent(x.id)}]));const existing=sequence.filter(id=>albumsById.has(id)),known=new Set(existing);sequence=[...existing,...albumBatch.map(a=>a.id).filter(id=>!known.has(id))];updateGenres();ready=true;}
async function request(payload){const response=await fetch(api,payload?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,goal:tab==='suggestions'||tab==='random'?goal:null,revision}),cache:'no-store'}:{cache:'no-store'});if(!response.ok){if(response.status===409)throw new Error('Library changed on another device. Reload and retry.');if(response.status===404)throw new Error('Please sign in again via Movies.');if(response.status===400){const error=await response.json().catch(()=>null);if(typeof error?.error==='string')throw new Error(error.error);}throw new Error('Music library unavailable ('+response.status+').');}return response.json();}
async function mutate(payload,message){if(!ready||busy)return false;busy=true;try{apply(await request(payload));render();if(message)notify(message);return true;}catch(error){notify(error.message);return false;}finally{busy=false;}}
const activeViewKey='music-active-view',goalKey='music-recommendation-goal',recentPicksKey='music-recent-picks';
const tabs=['suggestions','wish','favorites','vinyl','random'],goals=['now','collection','discovery'];
function storageGet(key){try{return sessionStorage.getItem(key)}catch{return null}}
function storageSet(key,value){try{sessionStorage.setItem(key,value)}catch{}}
function restoredTab(){try{if(performance.getEntriesByType('navigation').some(e=>e.type==='reload')){const saved=storageGet(activeViewKey);if(tabs.includes(saved))return saved;}}catch{}return 'suggestions'}
function restoredGoal(){const saved=storageGet(goalKey);return goals.includes(saved)?saved:'now'}
let tab=restoredTab(),goal=restoredGoal(),pages={album:0,library:0},images={},albumBatch=[],toastTimer;
storageSet(activeViewKey,tab);
let randomIds=[];
const stableRanks=new Map();
const stableRandom=id=>{if(!stableRanks.has(id))stableRanks.set(id,Math.random());return stableRanks.get(id);};
let previousPicks={};try{const saved=JSON.parse(storageGet(recentPicksKey)||'{}');for(const mode of goals)for(const type of ['album','library']){const key=mode+'-'+type;if(Array.isArray(saved?.[key]))previousPicks[key]=saved[key].filter(x=>typeof x==='string').slice(0,12);}}catch{}
const currentPicks={...previousPicks};
const q=s=>document.querySelector(s),title=q('#view-title'),period=q('#view-period'),search=q('#search'),content=q('#content'),arrows=q('#band-arrows'),add=q('#add-record');
const e=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a};
const query=()=>search.value.trim().toLocaleLowerCase();const sorter=q('#sort-order'),typeFilter=q('#type-filter'),genreFilter=q('#genre-filter'),editionFilter=q('#edition-filter'),filterPanel=q('.filter-panel');let sequence=[];
function updateGenres(){const choice=genreFilter.value,genres=[...new Set(albumBatch.flatMap(a=>a.genres||[]))].sort((a,b)=>a.localeCompare(b));genreFilter.replaceChildren(new Option('All genres',''),...genres.map(g=>new Option(g,g)));if(albumBatch.some(a=>!a.genres?.length))genreFilter.append(new Option('Unclassified','__unknown'));genreFilter.value=[...genreFilter.options].some(o=>o.value===choice)?choice:'';}
const matchesGenre=a=>!genreFilter.value||(genreFilter.value==='__unknown'?!a.genres?.length:(a.genres||[]).includes(genreFilter.value));
const has1LP=a=>a.vinylEdition?.discCount===1;
const matchesAlbumFilters=a=>matchesGenre(a)&&(!editionFilter.value||has1LP(a));
const find=id=>albumsById.get(id);
const musicURL=a=>a.ytm||('https://music.youtube.com/search?q='+encodeURIComponent(a.artist+' '+a.title));
const icon=(name)=>{const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('width','19');sv.setAttribute('height','19');sv.setAttribute('fill','none');sv.setAttribute('stroke','currentColor');sv.setAttribute('stroke-width','1.65');sv.setAttribute('stroke-linecap','round');sv.setAttribute('stroke-linejoin','round');sv.setAttribute('aria-hidden','true');const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',{play:'M8 5l12 7-12 7V5z',plus:'M12 5v14M5 12h14',check:'m5 12 4 4 10-10',heart:'M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 22l8.8-8.8a5.2 5.2 0 0 0 0-7.4z',dismiss:'m6 6 12 12M18 6 6 18',record:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 7a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'}[name]||'');sv.append(p);return sv};
function notify(msg){const t=q('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2250)}
const goalNames={now:'Right now',collection:'On vinyl',discovery:'Discover'};
const goalDescriptions={now:'Music to play now, balancing recent listening and familiar favorites.',collection:'Albums worth owning on vinyl, informed by your actual collection.',discovery:'Less familiar artists and genres, while retaining a connection to your taste.'};
const affinity=(ids)=>{const counts={};for(const id of ids){const a=find(id),genres=a?.genres||[];for(const g of genres)counts[g]=(counts[g]||0)+1/Math.max(1,genres.length);}const max=Math.max(1,...Object.values(counts));return Object.fromEntries(Object.entries(counts).map(([g,n])=>[g,n/max]));};
const avg=(genres,weights)=>genres.length?genres.reduce((sum,g)=>sum+(weights?.[g]||0),0)/genres.length:0;
// Match Movies: a stable exploration draw within this load, with a soft previous-pick penalty.
const shuffleNoise=id=>(stableRandom(id)-.5)*(goal==='now'?1.5:goal==='collection'?1.05:1.35);
function sampleAlbumIds(pool,size,previous=[]){
 const old=new Set(previous),fresh=pool.filter(a=>!old.has(a.id)),n=Math.min(Math.max(0,size),pool.length);
 const candidates=fresh.length>=n?fresh:[...pool];
 for(let i=0;i<n;i++){const j=i+Math.floor(Math.random()*(candidates.length-i));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
 return candidates.slice(0,n).map(a=>a.id);
}
function directLabel(a){const direct=classificationModel?.direct;return direct&&Object.prototype.hasOwnProperty.call(direct,a.id)?direct[a.id]:null;}
function modelProbability(a,mode){
 const m=classificationModel?.models?.[mode];if(!m)return null;
 const w=m.coefficients,weight=k=>Object.prototype.hasOwnProperty.call(w,k)?w[k]:0;
 let z=m.intercept;
 if(Number.isFinite(a.year))z+=weight('year_scaled')*Math.max(-3,Math.min(3,(a.year-1995)/24));
 for(const genre of a.genres||[])z+=weight('genre:'+genre);
 // The fitted artists in this catalogue have identical lower/casefold forms.
 // Keep the common casefold transforms for future albums (no source or format inference).
 const artist=a.artist.toLowerCase().replace(/ß/g,'ss').replace(/ς/g,'σ').replace(/ſ/g,'s');
 z+=weight('artist:'+artist);
 if(m.includeSourceGroup)z+=weight('source:'+a.group);
 return 1/(1+Math.exp(-Math.max(-25,Math.min(25,z))));
}
function classificationEligible(a){
 const label=directLabel(a);
 if(label)return label.action==='classify'&&label.goals.includes(goal)&&(goal!=='collection'||has1LP(a));
 if(goal==='collection')return false;
 const model=classificationModel.models[goal],p=modelProbability(a,goal);
 return p!==null&&p>=model.threshold;
}
function diversify(scored){
 scored.sort((a,b)=>(b.priority||0)-(a.priority||0)||b.score-a.score||a.i-b.i);
 // Greedy diversity within a bounded candidate window, not a quadratic scan of the entire library.
 const pool=scored.splice(0,75),out=[],genresSeen=Object.create(null),artistsSeen=Object.create(null);
 while(pool.length){let best=0,bestPriority=-Infinity,bestScore=-Infinity;for(let i=0;i<pool.length;i++){const {a,score,priority=0}=pool[i],genres=a.genres||[],artist=a.artist.toLocaleLowerCase(),penalty=(goal==='discovery'?.19:.09)*avg(genres,genresSeen)+.38*(artistsSeen[artist]||0);if(priority>bestPriority||(priority===bestPriority&&score-penalty>bestScore)){best=i;bestPriority=priority;bestScore=score-penalty;}}const {a}=pool.splice(best,1)[0];out.push(a);for(const g of a.genres||[])genresSeen[g]=(genresSeen[g]||0)+1;const artist=a.artist.toLocaleLowerCase();artistsSeen[artist]=(artistsSeen[artist]||0)+1;}
 return [...out,...scored.map(x=>x.a)];
}
function rank(list,previous=[]){
 const old=new Set(previous);
 const favorites=affinity(state.favorites),owned=affinity(state.vinyl),wishes=affinity(state.wish),listens=affinity(state.listened),known=new Set([...state.favorites,...state.vinyl,...state.listened]);
 const latest=new Map();for(const event of feedback)if(event.goal===goal)latest.set(event.id+'\0'+event.list,event);
 const context={};for(const x of latest.values()){if(!x.selected||!state[x.list]?.includes(x.id))continue;const weight=x.list==='dismissed'?-.4:x.list==='listened'?.2:.3;for(const g of find(x.id)?.genres||[])context[g]=(context[g]||0)+weight;}
 const picked=new Set(profile?.selected?.[goal]||[]);
 const scored=list.map((a,i)=>{const genres=a.genres||[],history=avg(genres,profile?.history),recent=avg(genres,profile?.recent),f=avg(genres,favorites),o=avg(genres,owned),w=avg(genres,wishes),l=avg(genres,listens),test=avg(genres,profile?.goals?.[goal]),unseen=known.has(a.id)?0:1;const score=goal==='now'?.9*recent+.5*history+.4*f+.4*test+.25*l+.35*unseen:goal==='collection'?.7*history+.6*recent+1.6*o+.7*w+.55*test+.35*unseen:.35*history+.2*recent+.25*f+.45*test+1.1*unseen;return {a,i,score:score+(goal==='collection'&&has1LP(a)?.65:0)+.14*(picked.has(a.id)?1:0)+.16*Math.max(-1,Math.min(1,avg(genres,context))) +shuffleNoise(a.id)-(old.has(a.id)?.16:0)};});
 if(!classificationModel)return diversify(scored);
 const direct=[],future=[];
 for(const item of scored){
  const label=directLabel(item.a);
  if(label){if(classificationEligible(item.a))direct.push({...item,priority:label.primary===goal?1:0});}
  else if(classificationEligible(item.a)){
   // The calibrated model ranks only unseen/unlabelled candidates. A small,
   // stable exploration term avoids drowning its score in legacy preferences.
   const p=modelProbability(item.a,goal);
   future.push({...item,score:p+.1*(stableRandom(item.a.id)-.5)-(old.has(item.a.id)?.04:0)});
  }
 }
 const knownRank=diversify(direct),newRank=diversify(future),result=[];
 // Known titles retain explicit primary-first priority. When a future album
 // qualifies, give it one slot in each five so it is actually discoverable.
 let i=0,j=0;
 while(i<knownRank.length||j<newRank.length){
  if(j<newRank.length&&(i>=knownRank.length||(result.length+1)%5===0))result.push(newRank[j++]);
  else result.push(knownRank[i++]);
 }
 return result;
}
function inSuggestions(a,type,filtered=true){
 if(!a||a.type!=='album'||state.dismissed.includes(a.id)||(filtered&&!matchesAlbumFilters(a)))return false;
 if(goal==='collection'&&(state.vinyl.includes(a.id)||state.wish.includes(a.id)))return false;
 if(goal==='discovery'&&(state.vinyl.includes(a.id)||state.listened.includes(a.id)))return false;
 if(classificationModel)return classificationEligible(a)&&(type==='library'?a.group==='library-discovery':a.group!=='library-discovery');
 return type==='library'?a.group==='library-discovery':a.group==='discovery'||((goal==='now'||goal==='collection')&&(a.group==='favorite-candidate'||state.vinyl.includes(a.id)||state.favorites.includes(a.id))&&a.group!=='library-discovery');
}
function shufflePool(){return albumBatch.filter(a=>inSuggestions(a,'album',false)||inSuggestions(a,'library',false)||(!classificationModel&&!state.dismissed.includes(a.id)&&a.type==='album'&&goal==='now'&&(state.vinyl.includes(a.id)||state.favorites.includes(a.id)||state.wish.includes(a.id))));}
function drawRandom(fresh=false){randomIds=sampleAlbumIds(shufflePool(),12,fresh?randomIds:[]);}
function toggle(list,id){const yes=state[list].includes(id);void mutate({action:'select',id,list,selected:!yes},(yes?'Removed from ':'Added to ')+(list==='wish'?'Vinyl Wishlist':'Favorites'))}
function action(name,label,fn,selected=false){const b=e('button','card-action');b.type='button';b.title=label;b.setAttribute('aria-label',label);if(selected)b.classList.add('selected');b.append(icon(name));b.onclick=fn;return b}
function play(a){const l=e('a','card-action play');l.href=musicURL(a);l.target='_blank';l.rel='noopener noreferrer';l.title=a.ytm?'Open album in YouTube Music':'Find in YouTube Music';l.setAttribute('aria-label',(a.ytm?'Open ':'Find ')+a.title+' in YouTube Music');l.append(icon('play'));return l}
function bookmark(side,label,symbol,aria,selected,fn,owned=false){const node=fn?e('button','bookmark bookmark-'+side):e('span','bookmark bookmark-'+side);if(fn){node.type='button';node.onclick=fn;node.setAttribute('aria-pressed',String(selected))}node.title=aria;node.setAttribute('aria-label',aria);node.dataset.state=owned?'owned':selected?'selected':'empty';node.append(e('span','bookmark-symbol',symbol),e('span','bookmark-label',label));return node}
function markOwned(a){void mutate({action:'select',id:a.id,list:'vinyl',selected:true},'Moved to Vinyl collection')}
function removeOwned(a,back=false){void mutate({action:'select',id:a.id,list:'vinyl',selected:false,back},back?'Moved back to Wishlist':'Removed from Vinyl collection')}
function infoMenu(a){const details=e('details','card-menu'),summary=e('summary','card-action','ⓘ');summary.setAttribute('aria-label','Information about '+a.title);const panel=e('div','card-info-panel');panel.append(e('strong','',a.title),e('div','detail-text',a.artist+' · '+(a.type==='track'?'Track':'Album')));if(a.genres?.length)panel.append(e('div','detail-text','Genre: '+a.genres.join(' · ')));if(a.note)panel.append(e('div','detail-text',a.note));if(classificationModel){const label=directLabel(a);if(label){panel.append(e('div','detail-text','Your classification: '+(label.action==='none'?'None':label.goals.map(g=>goalNames[g]+(label.goals.length>1&&g===label.primary?' (primary)':'')).join(' · '))));}else if((tab==='suggestions'||tab==='random')&&goal!=='collection'){const p=modelProbability(a,goal);if(p!==null)panel.append(e('div','detail-text','New album · Model match '+Math.round(p*100)+'%'));}}if(has1LP(a)){const edition=e('div','detail-text');edition.append(e('div','','Verified single-LP edition exists. This does not identify your own pressing.'));const link=e('a','edition-source',a.vinylEdition.source+' · '+a.vinylEdition.releaseId);link.href=a.vinylEdition.sourceUrl;link.target='_blank';link.rel='noopener noreferrer';edition.append(link);panel.append(edition)}const art=images[a.id];if(art?.edition&&art.edition!==a.title)panel.append(e('div','detail-text','Artwork: '+art.edition));if(a.type!=='track'){if(state.vinyl.includes(a.id)){const back=e('button','plain','Move back to Wishlist');back.onclick=()=>removeOwned(a,true);const remove=e('button','plain','Remove from Vinyl');remove.onclick=()=>removeOwned(a,false);panel.append(back,remove)}else{const own=e('button','plain','Mark as owned on vinyl');own.onclick=()=>markOwned(a);panel.append(own)}}else panel.append(e('div','detail-text','Vinyl Wishlist is for album releases, not individual tracks.'));const listened=state.listened.includes(a.id);const listen=e('button','plain',listened?'Undo listened':'Mark as listened');listen.onclick=()=>void mutate({action:'select',id:a.id,list:'listened',selected:!listened},listened?'Listened mark removed':'Marked as listened');panel.append(listen);panel.append(e('div','detail-text',a.ytm?'Play opens the exact saved album in YouTube Music.':'Play opens YouTube Music search.'));details.append(summary,panel);return details}
function card(a){const item=e('article','album');const cover=e('div','cover');const fallback=e('div','fallback');fallback.append(icon('record'),e('span','',a.title));cover.append(fallback);
 if(images[a.id]?.file){const im=e('img');im.alt=a.title+' cover';im.loading='lazy';im.decoding='async';im.src=images[a.id].file;im.onload=()=>fallback.hidden=true;im.onerror=()=>im.remove();cover.append(im)}
 const wanted=state.wish.includes(a.id),loved=state.favorites.includes(a.id),owned=state.vinyl.includes(a.id);
 if(a.type!=='track'){cover.append(owned?bookmark('wish','Vinyl','✓','Owned on vinyl: '+a.title,true,null,true):bookmark('wish','Wish',wanted?'✓':'+',wanted?'Remove '+a.title+' from Vinyl Wishlist':'Add '+a.title+' to Vinyl Wishlist',wanted,()=>toggle('wish',a.id)))}
 cover.append(bookmark('fav','Fav',loved?'✓':'+',loved?'Remove '+a.title+' from Favorites':'Add '+a.title+' to Favorites',loved,()=>toggle('favorites',a.id)));
 const info=e('div','album-info');const meta=e('div','album-metadata');meta.append(e('span','album-artist',a.artist),e('span','album-type',a.type==='track'?'Track':a.genres?.[0]||(owned?'Vinyl':'Album')));if(has1LP(a)){const mark=e('span','album-format','1 LP');mark.title='Verified one-LP edition exists';mark.setAttribute('aria-label','Verified one-LP edition exists');meta.append(mark)}info.append(e('h3','album-title',a.title),meta);
 const cardActions=e('div','card-actions');
 if(tab==='suggestions'||tab==='random'||(tab==='favorites'&&a.group==='favorite-candidate'&&!state.favorites.includes(a.id)))cardActions.append(action('dismiss','Dismiss '+a.title,()=>void mutate({action:'select',id:a.id,list:'dismissed',selected:true},'Suggestion hidden')));
 else if(tab==='wish')cardActions.append(action('record','Mark '+a.title+' as owned on vinyl',()=>markOwned(a)));
 else cardActions.append(e('span','action-space'));
 cardActions.append(play(a),infoMenu(a));item.append(cover,info,cardActions);return item;
}
function perPage(){return matchMedia('(max-width:330px)').matches?1:matchMedia('(max-width:700px)').matches?2:matchMedia('(max-width:850px)').matches?3:matchMedia('(max-width:1050px)').matches?4:5}
function stateBox(head,desc){const box=e('div','empty');box.append(e('strong','',head),e('p','',desc));return box;}
function controlPage(type,count,container,edge=false){const n=perPage(),total=Math.max(1,Math.ceil(count/n));pages[type]=Math.min(pages[type],total-1);for(const [dir,mark] of [[-1,'‹'],[1,'›']]){const button=e('button','recommendation-arrow '+(dir<0?'recommendation-prev':'recommendation-next'));button.type='button';button.setAttribute('aria-label',(dir===1?'Next ':'Previous ')+(type==='album'?'albums':'library albums'));button.disabled=dir===1?pages[type]>=total-1:pages[type]===0;const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','24');svg.setAttribute('height','24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');path.setAttribute('d',dir===1?'m9 6 6 6-6 6':'m15 6-6 6 6 6');svg.append(path);button.append(svg);button.onclick=()=>{pages[type]+=dir;render({type,dir})};if(edge&&button.disabled)button.hidden=true;container.append(button)}}
function grid(list,animate=false){const g=e('div','album-grid');if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const cls=animate.dir>0?'slide-forward':'slide-back';g.classList.add(cls);g.addEventListener('animationend',()=>g.classList.remove(cls),{once:true})}for(const a of list)g.append(card(a));return g;}
function row(type,animate){const heading=type==='album'?goalNames[goal]:'From your YouTube Music library';const key=goal+'-'+type,list=rank(sequence.map(find).filter(a=>inSuggestions(a,type)),previousPicks[key]||[]);currentPicks[key]=list.slice(0,perPage()).map(a=>a.id);storageSet(recentPicksKey,JSON.stringify(currentPicks));const s=e('section','section');if(type==='album'){period.textContent=list.length+' picks';controlPage(type,list.length,arrows)}else{const h=e('div','section-head'),n=e('div','section-name');n.append(e('h2','',heading),e('span','period',list.length+' picks'));const c=e('div','controls mobile-nav');controlPage(type,list.length,c);h.append(n,c);s.append(h)}
 if(list.length===0){s.append((genreFilter.value||editionFilter.value)?stateBox('No matching albums','Adjust genre or vinyl edition filters.'):(classificationModel?stateBox(goal==='collection'?'No verified one-LP matches':'No matching recommendations',goal==='collection'?'Only your chosen, unowned and unwished albums with verified single-LP evidence are shown.':'Your direct labels and the new-album model currently select no albums in this row. Try another goal.'):stateBox('All caught up','Dismissed albums stay hidden. Choose another goal to explore more.')));return s}const size=perPage(),wrap=e('div','recommendation-edge');const rowClip=e('div','row-clip');rowClip.append(grid(list.slice(pages[type]*size,(pages[type]+1)*size),animate&&animate.type===type?animate:false));wrap.append(rowClip);controlPage(type,list.length,wrap,true);s.append(wrap);return s}
function render(animate=false){if(!ready)return;content.replaceChildren();arrows.replaceChildren();const isRandom=tab==='random';const spec={suggestions:[goalNames[goal],''],random:['Shuffle',''],wish:['Vinyl Wishlist',state.wish.length+(state.wish.length===1?' record':' records')],favorites:['Favorites',state.favorites.length+' saved'],vinyl:['Vinyl collection',state.vinyl.length+(state.vinyl.length===1?' record':' records')]}[tab];title.textContent=spec[0];period.textContent=spec[1];q('#search-row').classList.toggle('suggestions',tab==='suggestions');q('#search-row').classList.toggle('reserved',isRandom);q('#goals').hidden=tab!=='suggestions';q('#sort-filter-label').hidden=tab==='suggestions';q('#shuffle').setAttribute('aria-label',isRandom?'Shuffle again':'Shuffle');q('#shuffle').title=isRandom?'Shuffle again':'Shuffle the entire eligible album collection';document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===(isRandom?'suggestions':tab))));document.querySelectorAll('#goals button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.goal===goal)));q('#type-filter-label').hidden=tab!=='favorites';add.hidden=!['vinyl','wish'].includes(tab);add.textContent=tab==='wish'?'+ Add wish':'+ Add record';arrows.hidden=tab!=='suggestions';if(isRandom){
 const eligible=shufflePool();if(!randomIds.length&&eligible.length)drawRandom();
 const allowed=new Set(eligible.map(a=>a.id)),list=randomIds.filter(id=>allowed.has(id)).map(find).filter(Boolean).slice(0,Math.min(12,perPage()*2));
 period.textContent=list.length+' random picks · '+eligible.length+' eligible';
 if(list.length)content.append(grid(list));else content.append(stateBox('No eligible albums',classificationModel&&goal==='collection'?'No directly selected, unowned and unwished single-LP albums qualify.':'Choose another suggestion goal to find more albums.'));
 content.append(e('p','subnote',goalDescriptions[goal]+' Shuffle draws from the entire eligible album collection.'));
 return
 }if(tab==='suggestions'){
 content.append(row('album',animate),row('library',animate));
 content.append(e('p','subnote',goalDescriptions[goal]+(classificationModel?(goal==='collection'?' Only your directly selected albums with verified single-LP evidence are included.':' Your direct classifications take precedence; unclassified albums must meet the model threshold.'):'')+' Saved albums are not assumed to be listened to. Play opens YouTube Music but does not mark an album listened.'));
 return}
 const ids=tab==='wish'?state.wish:tab==='favorites'?state.favorites:state.vinyl;
 const list=ids.map(find).filter(Boolean).filter(a=>matchesAlbumFilters(a)&&(a.title+' '+a.artist).toLocaleLowerCase().includes(query())&&(tab!=='favorites'||!typeFilter.value||a.type===typeFilter.value));if(sorter.value==='artist')list.sort((a,b)=>a.artist.localeCompare(b.artist)||a.title.localeCompare(b.title));else if(sorter.value==='title')list.sort((a,b)=>a.title.localeCompare(b.title));else list.reverse();
 if(tab==='favorites')period.textContent=list.length+' saved';else if(genreFilter.value||editionFilter.value||query())period.textContent=list.length+(list.length===1?' record':' records');
 const candidateList=tab==='favorites'&&typeFilter.value!=='track'?albumBatch.filter(a=>a.group==='favorite-candidate'&&!state.favorites.includes(a.id)&&!state.dismissed.includes(a.id)&&directLabel(a)?.action!=='none'&&matchesAlbumFilters(a)&&(a.title+' '+a.artist).toLocaleLowerCase().includes(query())):[];
 if(list.length)content.append(grid(list));else if(candidateList.length===0){const box=editionFilter.value?stateBox('No matching albums','No verified one-LP editions match these filters.'):stateBox(tab==='wish'?'Records you want to own':tab==='favorites'?'Your favorites':'Your record shelf',tab==='wish'?'Use the Wish bookmark on an album, or add a record yourself. The record button moves a purchased album to Vinyl.':tab==='favorites'?'Use the Fav bookmark to save an album or track for digital listening.':'Add your records by artist and album. No phone photos needed.');if(!ids.length&&['wish','vinyl'].includes(tab)){const btn=e('button','plain empty-add',tab==='wish'?'+ Add wish':'+ Add record');btn.onclick=()=>add.click();box.append(btn)}content.append(box);}
 if(tab==='favorites'&&candidateList.length){if(list.length){const s=e('section','section'),h=e('div','section-head'),n=e('div','section-name');n.append(e('h2','','Possible favorites'),e('span','period',candidateList.length+' picks'));h.append(n);s.append(h,grid(candidateList));content.append(s)}else{title.textContent='Possible favorites';period.textContent=candidateList.length+' picks';content.append(grid(candidateList));}content.append(e('p','subnote','These albums are suggested from Last.fm listening and YouTube Music saves. Choose Fav to confirm; they are not automatically your favorites.'))}
 if(tab==='wish')content.append(e('p','subnote','Wish and Fav are independent. Vinyl availability is not inferred from streaming.'));
 if(tab==='vinyl')content.append(e('p','subnote','No ownership inferred from streaming history. Your collection is saved across devices.'));
}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{const next=b.dataset.tab;if(!tabs.includes(next)||next==='random')return;tab=next;storageSet(activeViewKey,tab);search.value='';sorter.value='recent';typeFilter.value='album';genreFilter.value='';editionFilter.value='';filterPanel.open=false;pages={album:0,library:0};render()});search.oninput=()=>render();sorter.onchange=()=>render();typeFilter.onchange=()=>render();genreFilter.onchange=editionFilter.onchange=()=>{pages={album:0,library:0};render()};q('#shuffle').onclick=()=>{const reroll=tab==='random';tab='random';storageSet(activeViewKey,tab);filterPanel.open=false;drawRandom(reroll);pages={album:0,library:0};render()};
document.querySelectorAll('#goals button').forEach(b=>b.onclick=()=>{const next=b.dataset.goal;if(!goals.includes(next)||next===goal)return;goal=next;storageSet(goalKey,goal);pages={album:0,library:0};render()});
document.addEventListener('click',evt=>{for(const menu of document.querySelectorAll('.card-menu[open],.filter-panel[open]'))if(!menu.contains(evt.target))menu.open=false});
const rev=q('#review-toggle'),panel=q('#review-info');rev.onclick=()=>{panel.hidden=!panel.hidden;rev.setAttribute('aria-expanded',String(!panel.hidden))};q('#undo-dismiss').onclick=()=>{if(state.dismissed.length){void mutate({action:'select',id:state.dismissed.at(-1),list:'dismissed',selected:false},'Last dismissal undone')}else notify('Nothing to undo')};document.addEventListener('keydown',evt=>{if(evt.key==='Escape'){panel.hidden=true;rev.setAttribute('aria-expanded','false');for(const menu of document.querySelectorAll('.card-menu[open],.filter-panel[open]'))menu.open=false}});
const dialog=q('#record-dialog');let addMode='vinyl';add.onclick=()=>{addMode=tab==='wish'?'wish':'vinyl';q('#record-dialog-title').textContent=addMode==='wish'?'Add a vinyl wish':'Add a vinyl record';q('#record-submit').textContent=addMode==='wish'?'Add wish':'Add record';dialog.showModal()};q('#cancel-record').onclick=()=>dialog.close();q('#record-form').onsubmit=async evt=>{evt.preventDefault();const artist=q('#artist-input').value.trim(),album=q('#album-input').value.trim();if(!artist||!album)return;const ok=await mutate({action:'add',album:{id:'personal-'+crypto.randomUUID(),artist,title:album},list:addMode},addMode==='wish'?'Added to Wishlist':'Added to Vinyl collection');if(ok){dialog.close();evt.target.reset();}};
q('#import-albums').onclick=()=>q('#import-file').click();
q('#import-file').onchange=async evt=>{const file=evt.target.files?.[0];evt.target.value='';if(!file||busy||!ready)return;panel.hidden=true;rev.setAttribute('aria-expanded','false');try{const input=JSON.parse(await file.text());if(input&&typeof input==='object'&&!Array.isArray(input)&&Object.prototype.hasOwnProperty.call(input,'classificationModel')){if(Object.keys(input).length!==1)throw Error('Choose a standalone classification model file.');await mutate({action:'classificationModel',model:input.classificationModel},'Classification model imported. Existing selections preserved.');return;}const albums=Array.isArray(input)?input:input.albums;const nextProfile=!Array.isArray(input)&&input?.recommendationProfile;if(!Array.isArray(albums)&&!nextProfile)throw Error('Choose a JSON album list, recommendation profile or classification model.');let n=0;for(let i=0;i<(albums?.length||0);i+=5){const batch=albums.slice(i,i+5);if(!await mutate({action:'import',albums:batch},'Imported '+Math.min(i+5,albums.length)+' / '+albums.length))return;n+=batch.length;}if(nextProfile){if(!await mutate({action:'recommendationProfile',profile:nextProfile},'Recommendation profile imported.'))return;}else notify('Imported '+n+' album records. Existing selections preserved.');}catch(error){notify(error.message);}};
let lastSize=perPage();window.addEventListener('resize',()=>{const n=perPage();if(n!==lastSize){lastSize=n;pages={album:0,library:0};render()}});
request().then(payload=>{apply(payload);render()}).catch(error=>{content.replaceChildren(stateBox('Music library unavailable',error.message));});
