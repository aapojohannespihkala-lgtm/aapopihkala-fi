import type {GizmoCategory} from './gizmo';

type SharedMovie={id:string;title:string;year:number|null;rating:number|null;runtime:number|null;genres:string;poster:string|null;description:string;categories:GizmoCategory[];watched:boolean;removed:boolean};
type SharedData={movies:SharedMovie[];revision:string|null};
const endpoint='/current/movies/gizmo/api';
export function initializeSharedGizmo(){
  const root=document.querySelector<HTMLElement>('[data-gizmo-guest="yes"]');
  if(!root)return;
  const grid=root.querySelector<HTMLUListElement>('#movie-grid')!;
  const count=root.querySelector<HTMLElement>('#movie-count')!;
  const notice=root.querySelector<HTMLElement>('#movies-notice')!;
  const search=root.querySelector<HTMLInputElement>('#guest-search')!;
  const filter=root.querySelector<HTMLDetailsElement>('#guest-filters')!;
  const category=root.querySelector<HTMLSelectElement>('#guest-category')!;
  const state=root.querySelector<HTMLSelectElement>('#guest-state')!;
  const order=root.querySelector<HTMLSelectElement>('#guest-order')!;
  let movies:SharedMovie[]=[],revision:string|null=null,busy=false,loaded=false;
  function el<K extends keyof HTMLElementTagNameMap>(tag:K,classname='',text=''){
    const node=document.createElement(tag);if(classname)node.className=classname;if(text)node.textContent=text;return node;
  }
  function tell(message:string,error=false){notice.textContent=message;notice.dataset.error=String(error);}
  function action(symbol:string,label:string,callback:()=>void,classname:string){
    const button=el('button',classname,symbol);button.type='button';button.title=label;button.setAttribute('aria-label',label);
    button.disabled=busy;button.addEventListener('click',callback);return button;
  }
  function card(movie:SharedMovie,index:number){
    const li=el('li','has-actions gizmo-card');li.dataset.gizmoId=movie.id;li.dataset.gizmoWatched=String(movie.watched);
    const film=el('div','film');const art=el('div','artwork');
    function placeholder(){
      const fallback=el('div','placeholder poster-placeholder');
      fallback.append(el('span','poster-placeholder-label','Poster unavailable'),el('strong','poster-placeholder-title',movie.title),el('span','poster-placeholder-year',String(movie.year??'')));
      art.replaceChildren(fallback);
    }
    if(movie.poster){
      const img=el('img');img.alt=movie.title+' – movie poster';img.width=592;img.height=841;
      img.loading=index<4?'eager':'lazy';img.decoding='async';img.referrerPolicy='no-referrer';
      img.addEventListener('error',placeholder,{once:true});img.src=movie.poster;art.append(img);
    }else placeholder();
    const info=el('div','film-info');info.append(el('h2','',movie.title+(movie.year?' ('+movie.year+')':'')));
    const meta=el('div','metadata');const rating=el('span','','IMDb ');rating.append(el('strong','',movie.rating===null?'—':movie.rating.toFixed(1)+'/10'));meta.append(rating,el('span','runtime',movie.runtime===null?'— min':movie.runtime+' min'));info.append(meta);film.append(art,info);li.append(film);
    const footer=el('div','gizmo-footer');
    if(movie.removed)footer.append(action('↶','Restore '+movie.title+' to Gizmo',()=>void update({action:'restore',id:movie.id}),'text-action gizmo-remove'));
    else{
      const heart=action('',movie.watched?'Undo Gizmo Watched: '+movie.title:'Gizmo Watched: '+movie.title,()=>void update({action:'watched',id:movie.id,watched:!movie.watched}),'text-action gizmo-watched gizmo-chip');
      const symbol=el('span','gizmo-heart',movie.watched?'♥':'♡');symbol.setAttribute('aria-hidden','true');
      heart.append(symbol,el('span','gizmo-label',' Gizmo'));heart.setAttribute('aria-pressed',String(movie.watched));
      footer.append(action('×','Remove '+movie.title+' from Gizmo',()=>void update({action:'remove',id:movie.id}),'text-action gizmo-remove'),heart);
    }
    const details=el('details','card-menu'),summary=el('summary','','ⓘ');
    summary.setAttribute('aria-label','Movie information for '+movie.title);summary.title='Movie information';
    const panel=el('div','gizmo-card-panel');const genres=movie.genres.split(',').map(g=>g.trim()).filter(Boolean).join(', ');
    if(genres)panel.append(el('div','gizmo-categories',genres));
    const sentence=movie.description.trim().split(/(?<=[.!?])\s+/)[0]??'';
    panel.append(el('p','gizmo-synopsis',sentence.length<=140?sentence:sentence.slice(0,137).replace(/\s+\S*$/,'')+'…'));
    details.append(summary,panel);footer.append(details);li.append(footer);return li;
  }
  function render(){
    const term=search.value.trim().toLowerCase();
    const selected=movies.filter(m=>(state.value==='removed'?m.removed:!m.removed&&(state.value==='watched'?m.watched:state.value==='unwatched'?!m.watched:true))&&(!category.value||m.categories.includes(category.value as GizmoCategory))&&(!term||[m.title,m.genres,m.year??''].join(' ').toLowerCase().includes(term)));
    const sort=order.value;
    if(sort==='year')selected.sort((a,b)=>(b.year??0)-(a.year??0));
    if(sort==='rating')selected.sort((a,b)=>(b.rating??-1)-(a.rating??-1));
    if(sort==='title')selected.sort((a,b)=>a.title.localeCompare(b.title));
    const upcoming=selected.filter(m=>!m.watched||m.removed),watched=selected.filter(m=>m.watched&&!m.removed);
    count.textContent=loaded?state.value==='removed'?selected.length+' removed':upcoming.length+' unwatched · '+watched.length+' watched':'Loading…';
    grid.replaceChildren(...upcoming.map(card));
    if(watched.length){const header=el('li','recommendation-heading');header.dataset.recommendationGroup='gizmo-watched';const h=el('h2','','♥ Gizmo Watched');h.append(el('span','recommendation-count',String(watched.length)));header.append(h);grid.append(header,...watched.map(card));}
    if(loaded&&!selected.length)grid.append(el('li','recommendation-empty','No matching movies.'));
  }
  function apply(data:SharedData){if(!data||!Array.isArray(data.movies)||!(data.revision===null||typeof data.revision==='string'))throw new Error('Invalid Gizmo response.');movies=data.movies;revision=data.revision;loaded=true;}
  async function load(){
    const response=await fetch(endpoint,{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
    if(!response.ok)throw new Error('Could not load Gizmo. Refresh to sign in again.');
    apply(await response.json() as SharedData);
  }
  async function update(change:{action:'watched'|'remove'|'restore';id:string;watched?:boolean}){
    if(busy||!loaded)return;busy=true;render();tell('Saving Gizmo…');
    try{
      const response=await fetch(endpoint,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({...change,revision})});
      if(response.status===409){await load();throw new Error('Gizmo changed in another tab. Please retry.');}
      if(!response.ok)throw new Error('Gizmo could not be saved. Refresh and retry.');
      apply(await response.json() as SharedData);tell('Gizmo saved.');
    }catch(error){tell(error instanceof Error?error.message:'Could not save Gizmo.',true);}
    finally{busy=false;render();}
  }
  search.addEventListener('input',render);[category,state,order].forEach(e=>e.addEventListener('change',render));
  root.addEventListener('click',event=>{if(event.target instanceof Node&&!filter.contains(event.target))filter.open=false;});
  void load().then(render).catch(()=>{count.textContent='Gizmo unavailable';tell('Could not load Gizmo. Refresh to sign in again.',true);});
}
