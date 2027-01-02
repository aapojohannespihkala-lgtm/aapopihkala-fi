export type MovieStatus = 'library' | 'shortlist' | 'suggested' | 'watched' | 'dismissed';
export type ImdbWatchlistState = 'queued' | 'saved';
export type ImdbWatchlistAction = 'queue' | 'cancel' | 'confirm';
export type Movie = { id: string; title: string; year: number | null; rating: number | null; runtime: number | null; type: string; genres: string; poster: string | null; status: MovieStatus; posterCheckedAt?: number; origin?: 'discovery'; discoveryOrder?: number; imdbWatchlist?: ImdbWatchlistState };
export const MOVIE_GOALS = ['now','collection','discovery'] as const;
export type MovieGoal = typeof MOVIE_GOALS[number];
export type RecommendationProfile = {version:1;history:Record<string,number>;recent:Record<string,number>;goals:Record<MovieGoal,Record<string,number>>;selected:Record<MovieGoal,string[]>};
export type RecommendationFeedback = {id:string;goal:MovieGoal;action:'shortlist'|'watched'|'dismissed'};
export type Catalog = { version: 1; movies: Movie[]; recommendationProfile?:RecommendationProfile; recommendationFeedback?:RecommendationFeedback[] };
export const seedMovies: Movie[] = [
  {
    "id": "tt18270542",
    "title": "Ray Gunn",
    "year": 2026,
    "rating": 7.4,
    "runtime": 119,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/345465159/s592/ray-gunn.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt0099700",
    "title": "Gremlins 2: The New Batch",
    "year": 1990,
    "rating": 6.5,
    "runtime": 106,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/283536685/s592/gremlins-2.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt12818328",
    "title": "Hundreds of Beavers",
    "year": 2022,
    "rating": 7.5,
    "runtime": 108,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/332544148/s592/hundreds-of-beavers.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt26915336",
    "title": "Mars Express",
    "year": 2023,
    "rating": 7.5,
    "runtime": 88,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/350644220/s592/mars-express.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt0090728",
    "title": "Big Trouble in Little China",
    "year": 1986,
    "rating": 7.2,
    "runtime": 99,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/39219147/s592/big-trouble-in-little-china.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt0104070",
    "title": "Death Becomes Her",
    "year": 1992,
    "rating": 6.7,
    "runtime": 104,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/321071225/s592/death-becomes-her.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt0177789",
    "title": "Galaxy Quest",
    "year": 1999,
    "rating": 7.4,
    "runtime": 102,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/155393649/s592/galaxy-quest.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt1756855",
    "title": "Coyote vs. Acme",
    "year": 2026,
    "rating": 7.2,
    "runtime": 103,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/348247945/s592/coyote-vs-acme.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt6241872",
    "title": "Ruben Brandt, Collector",
    "year": 2018,
    "rating": 7.4,
    "runtime": 96,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/77360545/s592/ruben-brandt-collector.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt6848928",
    "title": "Junk Head",
    "year": 2017,
    "rating": 7.3,
    "runtime": 100,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/254428196/s592/junk-head.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt0851578",
    "title": "Paprika",
    "year": 2006,
    "rating": 7.7,
    "runtime": 90,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/129329756/s592/paprika.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt7914416",
    "title": "One Cut of the Dead",
    "year": 2017,
    "rating": 7.6,
    "runtime": 96,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/130307095/s592/one-cut-of-the-dead.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt3416742",
    "title": "What We Do in the Shadows",
    "year": 2014,
    "rating": 7.6,
    "runtime": 86,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/9330660/s592/what-we-do-in-the-shadows.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt0089907",
    "title": "The Return of the Living Dead",
    "year": 1985,
    "rating": 7.3,
    "runtime": 91,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/312406119/s592/the-return-of-the-living-dead.jpg",
    "status": "shortlist"
  },
  {
    "id": "tt0088680",
    "title": "After Hours",
    "year": 1985,
    "rating": 7.6,
    "runtime": 97,
    "type": "Movie",
    "genres": "",
    "poster": "https://images.justwatch.com/poster/212136058/s592/after-hours-1985.jpg",
    "status": "shortlist"
  }
];
export const isMovieStatus = (v: unknown): v is MovieStatus => v === 'library' || v === 'shortlist' || v === 'suggested' || v === 'watched' || v === 'dismissed';
export const imdbUrl = (id: string) => 'https://www.imdb.com/title/' + id + '/';
export const onImdbWatchlist = (movie: Movie) => movie.origin !== 'discovery' || movie.imdbWatchlist === 'saved';
// TV series, miniseries and episodes are outside the Movies collection. Keep TV movies and shorts.
export const isSeriesTitleType = (type: unknown) => typeof type === 'string' &&
  ['tvseries','tvminiseries','miniseries','tvepisode','episode','series'].includes(type.trim().toLowerCase().replace(/[\s_-]+/g,''));
export const isMovieLibraryEntry = (movie: Movie) => !isSeriesTitleType(movie.type);
export const movieCatalogView = (catalog: Catalog): Catalog => ({...catalog,movies:catalog.movies.filter(isMovieLibraryEntry)});
export const initialCatalog = (): Catalog => ({version:1,movies:seedMovies.map(m=>({...m}))});
export const isRecord = (x: unknown): x is Record<string,unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
export const isMovieGoal=(value:unknown):value is MovieGoal=>MOVIE_GOALS.includes(value as MovieGoal);
const recognizedGenres=new Set(['action','adventure','animation','biography','comedy','crime','documentary','drama','family','fantasy','film-noir','game-show','history','horror','music','musical','mystery','news','reality-tv','romance','sci-fi','short','sport','talk-show','thriller','war','western']);
export const normalizeMovieGenre=(value:string)=>{const key=value.toLowerCase().trim();return key==='science fiction'?'sci-fi':key;};
const cleanGenreWeights=(raw:unknown):Record<string,number>=>{
  const result:Record<string,number>={};
  if(isRecord(raw))for(const [k,v] of Object.entries(raw)){
    const key=normalizeMovieGenre(k);
    if(recognizedGenres.has(key)&&typeof v==='number'&&Number.isFinite(v))result[key]=Math.max(-1,Math.min(1,v));
  }
  return result;
};
const validMovieId=(id:unknown):id is string=>typeof id==='string'&&/^tt\d{7,12}$/.test(id);
export function cleanRecommendationProfile(raw:unknown):RecommendationProfile|null{
  if(!isRecord(raw)||raw.version!==1||!isRecord(raw.history)||!isRecord(raw.recent)||!isRecord(raw.goals)||!isRecord(raw.selected))return null;
  const {goals,selected}=raw;
  const goalMap=(goal:MovieGoal)=>cleanGenreWeights(goals[goal]);
  const ids=(goal:MovieGoal)=>{const list=selected[goal];return Array.isArray(list)?[...new Set(list.filter(validMovieId))].slice(0,100):[];};
  return {version:1,history:cleanGenreWeights(raw.history),recent:cleanGenreWeights(raw.recent),goals:{now:goalMap('now'),collection:goalMap('collection'),discovery:goalMap('discovery')},selected:{now:ids('now'),collection:ids('collection'),discovery:ids('discovery')}};
}
export function cleanRecommendationFeedback(raw:unknown):RecommendationFeedback[]{
  if(!Array.isArray(raw))return [];
  const events=new Map<string,RecommendationFeedback>();
  for(const entry of raw.slice(-120)){
    if(!isRecord(entry)||!validMovieId(entry.id)||!isMovieGoal(entry.goal)||(entry.action!=='shortlist'&&entry.action!=='watched'&&entry.action!=='dismissed'))continue;
    const event:RecommendationFeedback={id:entry.id,goal:entry.goal,action:entry.action};
    events.set(event.goal+':'+event.id+':'+event.action,event);
  }
  return [...events.values()];
}
// Record only deliberate state transitions while the movie is an eligible recommendation.
export function setMovieStatusWithFeedback(catalog:Catalog,id:string,status:MovieStatus,goal:unknown):Catalog|null{
  const match=catalog.movies.find(m=>m.id===id);
  const next=setMovieStatus(catalog,id,status);
  if(!next||next===catalog||!match||!isMovieGoal(goal)||(match.status!=='library'&&match.status!=='suggested')||(status!=='shortlist'&&status!=='watched'&&status!=='dismissed'))return next;
  return {...next,recommendationFeedback:cleanRecommendationFeedback([...(catalog.recommendationFeedback??[]),{id,goal,action:status}])};
}
const text = (x: unknown, limit: number) => typeof x === 'string' ? x.trim().slice(0,limit) : '';
const num = (x: unknown, min: number, max: number, integer = true) => typeof x === 'number' && Number.isFinite(x) && x >= min && x <= max && (!integer || Number.isInteger(x)) ? x : null;
export const cleanPoster = (value: unknown) => typeof value === 'string' && (
  /^https:\/\/images\.justwatch\.com\/poster\/\d+\/s(?:166|332|592)\/[a-z0-9-]+\.jpg$/.test(value) ||
  /^https:\/\/image\.tmdb\.org\/t\/p\/w(?:342|500|780)\/[A-Za-z0-9_-]{8,100}\.(?:jpg|png|webp)$/.test(value)
) ? value : null;
const POSTER_RETRY_MS=30*24*60*60*1000;
export const needsPosterLookup=(movie:Movie,now=Date.now())=>!movie.poster&&(!movie.posterCheckedAt||movie.posterCheckedAt>now||now-movie.posterCheckedAt>=POSTER_RETRY_MS);
export function cleanMovie(row: unknown, status: MovieStatus = 'library', persisted=false): Movie | null {
  if (!isRecord(row) || typeof row.id !== 'string' || !/^tt\d{7,12}$/.test(row.id)) return null;
  const title=text(row.title,300);
  if (!title) return null;
  const checkedAt=persisted?num(row.posterCheckedAt,1,4102444800000):null;
  const discoveryOrder=persisted?num(row.discoveryOrder,1,4102444800000):null;
  return {id:row.id,title,year:num(row.year,1870,2100),rating:num(row.rating,0,10,false),runtime:num(row.runtime,1,10000),type:text(row.type,40)||'Movie',genres:text(row.genres,180),poster:cleanPoster(row.poster),status,...(checkedAt?{posterCheckedAt:checkedAt}:{}),...(persisted&&row.origin==='discovery'?{origin:'discovery' as const,...(discoveryOrder?{discoveryOrder}:{}),...(row.imdbWatchlist==='queued'||row.imdbWatchlist==='saved'?{imdbWatchlist:row.imdbWatchlist}:{})}:{})};
}
// Preserve the original insertion order of previously imported discoveries even when status changes move cards.
function stabilizeDiscoveryOrder(movies: readonly Movie[]): Movie[] {
  return movies.map((movie,index)=>movie.origin==='discovery'&&!movie.discoveryOrder?{...movie,discoveryOrder:index+1}:movie);
}
export function newestDiscoveries(movies: readonly Movie[]): Movie[] {
  return stabilizeDiscoveryOrder(movies).filter(m=>m.origin==='discovery').sort((a,b)=>(b.discoveryOrder??0)-(a.discoveryOrder??0));
}
export function mergeImport(current: Catalog, source: unknown[], kind: 'library' | 'suggested' | 'discovery' | 'imdb-sync'): Catalog | null {
  const newStatus=kind==='discovery'?'suggested':kind==='imdb-sync'?'library':kind;
  if (!Array.isArray(source) || source.length === 0 || source.length > 2000) return null;
  const next = new Map((kind==='imdb-sync'?current.movies:stabilizeDiscoveryOrder(current.movies)).map(m => [m.id,m]));
  let discoveryOrder=Math.max(current.movies.length,...[...next.values()].map(m=>m.discoveryOrder??0));
  let eligible=0;
  for (const raw of source) {
    const incoming = cleanMovie(raw,newStatus);
    if (!incoming) return null;
    const existing = next.get(incoming.id);
    // Exclude series from new imports, but preserve any legacy archived record and its decisions.
    if(!isMovieLibraryEntry(incoming)||(existing&&!isMovieLibraryEntry(existing)))continue;
    eligible++;
    // Inbound sync: a verified IMDb export is additive, not a catalog replacement.
    // Existing discovery provenance, owner decisions and artwork stay intact.
    if(kind==='imdb-sync'){
      next.set(incoming.id,existing?(existing.origin==='discovery'&&existing.imdbWatchlist!=='saved'?{...existing,imdbWatchlist:'saved'}:existing):incoming);
      continue;
    }
    // Keep an owner's previous decisions. New suggestions can promote existing library entries,
    // but never resurrect watched, dismissed or already shortlisted titles.
    const status = existing && kind === 'suggested' && existing.status === 'library'
      ? 'suggested' : existing?.status ?? newStatus;
    next.set(incoming.id, {...incoming,poster:incoming.poster ?? existing?.poster ?? null,status,...(existing?.posterCheckedAt?{posterCheckedAt:existing.posterCheckedAt}:{}),...(kind==='discovery'||existing?.origin==='discovery'?{origin:'discovery' as const,discoveryOrder:existing?.discoveryOrder??++discoveryOrder}:{}),...(existing?.imdbWatchlist?{imdbWatchlist:existing.imdbWatchlist}:{})});
  }
  if(!eligible)return current;
  return next.size <= 3000 ? {...current,movies:[...next.values()]} : null;
}
export function setMovieStatus(catalog: Catalog,id: string,status: MovieStatus): Catalog | null {
  const movies=stabilizeDiscoveryOrder(catalog.movies);
  const match=movies.find(m=>m.id===id);
  if (!match||!isMovieLibraryEntry(match)) return null;
  if(match.status===status) return catalog;
  return {...catalog,movies:[...movies.filter(m=>m.id!==id),{...match,status}]};
}
// Queue state is separate from shortlist/watched decisions. It is not a claim that IMDb changed.
export function setImdbWatchlist(catalog:Catalog,id:string,action:ImdbWatchlistAction):Catalog|null {
  const match=catalog.movies.find(m=>m.id===id);
  if(!match||!isMovieLibraryEntry(match)||match.origin!=='discovery')return null;
  let imdbWatchlist:ImdbWatchlistState|undefined;
  if(action==='queue'){
    if(match.imdbWatchlist==='saved'||match.status==='watched'||match.status==='dismissed')return null;
    imdbWatchlist='queued';
  }else if(action==='cancel'){
    if(match.imdbWatchlist!=='queued')return null;
    imdbWatchlist=undefined;
  }else if(action==='confirm'){
    if(match.imdbWatchlist!=='queued')return null;
    imdbWatchlist='saved';
  }else return null;
  return {...catalog,movies:catalog.movies.map(m=>{
    if(m.id!==id)return m;
    const {imdbWatchlist:prior,...rest}=m;
    return imdbWatchlist?{...rest,imdbWatchlist}:rest;
  })};
}
export function publicShortlist(catalog: Catalog) {
  return catalog.movies.filter(m=>isMovieLibraryEntry(m)&&m.status==='shortlist').map(({id,title,year,rating,runtime,poster})=>({id,title,year,rating,runtime,poster}));
}
export function parseImdbCsv(csv: string): Movie[] {
  // Standard CSV quoting, including commas and newlines in ignored description fields.
  const table: string[][]=[]; let row:string[]=[], value='', quoted=false;
  for(let i=0;i<csv.length;i++){const c=csv[i];
    if(c==='"'){if(quoted && csv[i+1]==='"'){value+='"';i++;}else quoted=!quoted;}
    else if(c===','&&!quoted){row.push(value);value='';}
    else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&csv[i+1]==='\n')i++;row.push(value);if(row.some(Boolean))table.push(row);row=[];value='';}
    else value+=c;
  }
  if(quoted)throw new Error('Unclosed quoted CSV field.');
  row.push(value);if(row.some(Boolean))table.push(row);
  const headers=(table.shift()??[]).map(h=>h.replace(/^\uFEFF/,'').trim());
  const required=['Const','Title','Year','IMDb Rating','Runtime (mins)','Title Type','Genres'];
  if(required.some(h=>!headers.includes(h)))throw new Error('Use an IMDb CSV export with the original headers.');
  const idx=(k:string)=>headers.indexOf(k);
  const number=(s:string)=>s?.trim()?Number(s):null;
  const unique=new Map<string,Movie>();
  for(const r of table){
    const movie=cleanMovie({id:r[idx('Const')],title:r[idx('Title')],year:number(r[idx('Year')]),rating:number(r[idx('IMDb Rating')]),runtime:number(r[idx('Runtime (mins)')]),type:r[idx('Title Type')],genres:r[idx('Genres')]});
    if(!movie)throw new Error('Invalid title row in CSV.');
    if(isMovieLibraryEntry(movie))unique.set(movie.id,movie);
  }
  if(!unique.size&&table.length)throw new Error('No movie titles found. TV series, miniseries and episodes are excluded.');
  if(!unique.size||unique.size>2000)throw new Error('Import between 1 and 2000 titles.');
  return [...unique.values()];
}

// Intent-specific ranking without changing the catalog or making implicit decisions.
// A stable random input makes rerenders identical; a fresh session can discover different titles.
export function rankMovieRecommendations(pool:readonly Movie[],goal:MovieGoal,profile:RecommendationProfile|undefined,feedback:readonly RecommendationFeedback[]=[],size=30,previous:readonly string[]=[],randomFor:(id:string)=>number=()=>Math.random()):Movie[]{
  const old=new Set(previous),byId=new Map(pool.map(m=>[m.id,m]));
  const tags=(m:Movie)=>m.genres.split(',').map(normalizeMovieGenre).filter(Boolean);
  const mean=(weights:Record<string,number>|undefined,g:string[])=>g.length?g.reduce((sum,key)=>sum+(weights?.[key]??0),0)/g.length:0;
  const preferred=new Set(['animation','comedy','crime','fantasy','mystery','sci-fi','thriller']);
  const signals:Record<string,number>={};
  // A shortlist is interest, dismiss is rejection, watched is completion only.
  // Never treat a completed film as a rating. Cap influence and use recent bounded events.
  for(const event of feedback){
    if(event.goal!==goal||event.action==='watched')continue;
    const source=byId.get(event.id);
    if(!source)continue;
    for(const genre of tags(source))signals[genre]=Math.max(-1,Math.min(1,(signals[genre]??0)+(event.action==='shortlist'?.1:-.1)));
  }
  const eligible=pool.filter(m=>isMovieLibraryEntry(m)&&(m.status==='library'||m.status==='suggested'));
  const freshest=Math.max(1,...eligible.map(m=>m.discoveryOrder??0));
  const ranked=eligible.map(movie=>{
    const g=tags(movie),rating=movie.rating??6,runtime=movie.runtime??105;
    const audience=Math.max(-1,Math.min(1,(rating-6.5)/2));
    const duration=runtime>=75&&runtime<=115?1:runtime<=140?.3:-.7;
    const taste=mean(profile?.history,g),recent=mean(profile?.recent,g);
    const intent=mean(profile?.goals[goal],g);
    const adapted=mean(signals,g);
    const selected=profile?.selected[goal].includes(movie.id)?.12:0;
    const novelty=(movie.discoveryOrder??0)/freshest;
    const familiar=g.some(key=>preferred.has(key))?.35:0;
    const base=goal==='now'? .5*audience+.55*duration+.12*taste+.25*recent+.3*intent+.1*familiar:
      goal==='collection'? .8*audience+.4*taste+.12*recent+.5*intent+.22*(movie.year!==null&&movie.year<2000?1:0):
      .55*audience+.28*duration+.24*familiar+.15*taste+.25*intent+.2*novelty;
    // Keep an exploration component even for strong personal signals.
    const exploration=(Math.max(0,Math.min(1,randomFor(movie.id)))-.5)*(goal==='now'?1.5:goal==='collection'?1.05:1.35);
    return {movie,genre:g[0]??'',score:base+selected+.25*adapted+exploration-(old.has(movie.id)?.16:0)};
  }).sort((a,b)=>b.score-a.score||a.movie.id.localeCompare(b.movie.id));
  const results:Movie[]=[],selected=new Set<string>(),genres=new Map<string,number>();
  // Soft genre diversity in the visible first five; fill pages without hard exclusions.
  for(const phase of [0,1]){
    for(const item of ranked){
      if(results.length>=size)return results;
      if(selected.has(item.movie.id))continue;
      if(phase===0&&results.length<5&&item.genre&&(genres.get(item.genre)??0)>=2)continue;
      results.push(item.movie);selected.add(item.movie.id);
      if(item.genre)genres.set(item.genre,(genres.get(item.genre)??0)+1);
    }
  }
  return results;
}
