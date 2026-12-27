import {imdbUrl,parseImdbCsv,type Movie,type Catalog,type MovieStatus,cleanMovie,isRecord} from './catalog';
type View='shortlist'|'library'|'suggested'|'watched';
type PublicMovie=Pick<Movie,'id'|'title'|'year'|'rating'|'runtime'|'poster'>;
export function initializeMovies(){
  const found=document.querySelector<HTMLElement>('.cinema[data-manage]');
  if(!found)return;
  const root=found;
  const manage=root.dataset.manage==='yes';
  const api=manage?'/current/movies/manage/api/library':'/api/current/movies';
  const grid=root.querySelector<HTMLUListElement>('#movie-grid')!;
  const count=root.querySelector<HTMLElement>('#movie-count')!;
  const notice=root.querySelector<HTMLElement>('#movies-notice')!;
  const order=root.querySelector<HTMLSelectElement>('#movie-order')!;
  const search=root.querySelector<HTMLInputElement>('#movie-search');
  const type=root.querySelector<HTMLSelectElement>('#title-type');
  const more=root.querySelector<HTMLButtonElement>('#movies-more');
  const dialog=root.querySelector<HTMLDialogElement>('#poster-editor');
  let movies:Movie[]=[],revision:string|null=null,view:View='shortlist',limit=48,busy=false,posterId='';
  const tell=(text:string,error=false)=>{notice.textContent=text;notice.dataset.error=String(error);};
  function el<K extends keyof HTMLElementTagNameMap>(tag:K,classname?:string,text?:string){
    const node=document.createElement(tag);if(classname)node.className=classname;if(text)node.textContent=text;return node;
  }
  function button(text:string,label:string,callback:()=>void,classname='action-button'){
    const node=el('button',classname,text);node.type='button';node.title=label;node.setAttribute('aria-label',label);
    node.disabled=busy;node.addEventListener('click',callback);return node;
  }
  function card(movie:Movie,index:number){
    const li=el('li',manage?'has-actions':'');li.dataset.id=movie.id;
    const link=el('a','film');link.href=imdbUrl(movie.id);link.target='_blank';link.rel='noopener noreferrer';
    const title=movie.title+(movie.year?' ('+movie.year+')':'');
    link.setAttribute('aria-label',title+', IMDb '+(movie.rating?.toFixed(1)??'unrated')+(movie.runtime?', '+movie.runtime+' minutes':'')+' (opens in a new tab)');
    const art=el('div','artwork');
    const placeholder=()=>art.replaceChildren(el('div','placeholder','Poster unavailable'));
    if(movie.poster){
      const image=el('img');image.alt=movie.title+' – movie poster';image.width=592;image.height=841;
      image.loading=index<4?'eager':'lazy';image.decoding='async';image.referrerPolicy='no-referrer';
      image.addEventListener('error',placeholder,{once:true});image.src=movie.poster;art.append(image);
    }else placeholder();
    const info=el('div','film-info');info.append(el('h2','',title));
    if(manage&&movie.type!=='Movie')info.append(el('div','entry-type',movie.type));
    const meta=el('div','metadata');const rating=el('span','','IMDb ');rating.append(el('strong','',movie.rating===null?'—':movie.rating.toFixed(1)+'/10'));meta.append(rating,el('span','runtime',movie.runtime===null?'— min':movie.runtime+' min'));info.append(meta);link.append(art,info);li.append(link);
    if(manage){
      if(movie.status==='shortlist')li.append(button('×','Remove '+movie.title+' from shortlist',()=>{void update({action:'status',id:movie.id,status:'library'});},'remove-film'));
      if(movie.status==='suggested')li.append(button('×','Dismiss '+movie.title,()=>{void update({action:'status',id:movie.id,status:'dismissed'});},'remove-film'));
      const actions=el('div','card-actions');
      if(movie.status!=='shortlist'&&movie.status!=='watched')actions.append(button('+ Shortlist','Add '+movie.title+' to shortlist',()=>{void update({action:'status',id:movie.id,status:'shortlist'});}));
      if(movie.status!=='watched')actions.append(button('✓ Watched','Mark '+movie.title+' watched',()=>{void update({action:'status',id:movie.id,status:'watched'});}));
      else actions.append(button('Restore','Restore '+movie.title+' to library',()=>{void update({action:'status',id:movie.id,status:'library'});}));
      if(movie.status==='dismissed')actions.append(button('Restore','Restore '+movie.title+' to library',()=>{void update({action:'status',id:movie.id,status:'library'});}));
      if(dialog)actions.append(button(movie.poster?'Edit poster':'Set poster','Edit poster for '+movie.title,()=>{posterId=movie.id;root.querySelector<HTMLInputElement>('#poster-url')!.value=movie.poster??'';dialog.showModal();},'poster-button'));
      li.append(actions);
    }
    return li;
  }
  function render(){
    const term=search?.value.trim().toLowerCase()??'';
    const filtered=movies.filter(m=>{
      const matchView=view==='library'?m.status==='library'||m.status==='dismissed':m.status===view;
      const matchType=type?.value!=='movies'||m.type==='Movie'||m.type==='TV Movie';
      return matchView&&matchType&&(!term||[m.title,m.genres,m.year??''].join(' ').toLowerCase().includes(term));
    });
    if(order.value==='rating')filtered.sort((a,b)=>(b.rating??-1)-(a.rating??-1));
    if(order.value==='runtime')filtered.sort((a,b)=>(a.runtime??Infinity)-(b.runtime??Infinity));
    if(order.value==='title')filtered.sort((a,b)=>a.title.localeCompare(b.title));
    const lengths=filtered.flatMap(m=>m.runtime===null?[]:[m.runtime]);
    count.textContent=filtered.length+' '+(view==='library'?'titles':'movies')+(lengths.length&&view==='shortlist'?' · '+Math.min(...lengths)+'–'+Math.max(...lengths)+' min':'');
    grid.replaceChildren(...filtered.slice(0,limit).map(card));
    if(!filtered.length)grid.append(el('li','placeholder','No titles in this view.'));
    if(more)more.hidden=filtered.length<=limit;
    root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.view===view)));
  }
  async function load(){
    const res=await fetch(api,{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
    if(!res.ok)throw new Error('Could not load movies ('+res.status+').');
    const data=await res.json();
    if(manage){movies=data.catalog.movies as Movie[];revision=data.revision as string|null;}
    else movies=(data.movies as PublicMovie[]).map(movie=>({...movie,type:'Movie',genres:'',status:'shortlist'}));
    render();
  }
  async function update(change:Record<string,unknown>){
    if(!manage||busy)return;
    busy=true;render();tell('Saving…');
    try{
      const res=await fetch(api,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({...change,revision})});
      if(res.status===409){await load();tell('The library changed in another tab. Please retry.',true);return;}
      if(!res.ok){const error=await res.json().catch(()=>({}));throw new Error(error.error||'Could not save changes.');}
      const data=await res.json() as {catalog:Catalog;revision:string|null};
      movies=data.catalog.movies;revision=data.revision;tell('Saved.');
    }catch(error){tell(error instanceof Error?error.message:'Could not save changes.',true);}
    finally{busy=false;render();}
  }
  root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(node=>node.addEventListener('click',()=>{view=node.dataset.view as View;limit=48;render();}));
  order.addEventListener('change',()=>{limit=48;render()});
  search?.addEventListener('input',()=>{limit=48;render()});
  type?.addEventListener('change',()=>{limit=48;render()});
  more?.addEventListener('click',()=>{limit+=48;render()});
  root.querySelector<HTMLFormElement>('#movie-import')?.addEventListener('submit',async e=>{
    e.preventDefault();if(busy)return;
    const file=root.querySelector<HTMLInputElement>('#movie-file')?.files?.[0];
    const kind=root.querySelector<HTMLSelectElement>('#movie-import-kind')!.value;
    if(!file||file.size>900000){tell('Choose a CSV or JSON file below 900 KB.',true);return;}
    try{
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
  root.querySelector<HTMLButtonElement>('#poster-cancel')?.addEventListener('click',()=>dialog?.close());
  root.querySelector<HTMLFormElement>('#poster-form')?.addEventListener('submit',e=>{
    e.preventDefault();const url=root.querySelector<HTMLInputElement>('#poster-url')!.value;dialog?.close();void update({action:'poster',id:posterId,poster:url});
  });
  tell('Loading…');void load().then(()=>tell('')).catch(error=>{count.textContent='Unavailable';tell(error instanceof Error?error.message:'Unable to load movies.',true);});
}
