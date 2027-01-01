export type MovieStatus = 'library' | 'shortlist' | 'suggested' | 'watched' | 'dismissed';
export type ImdbWatchlistState = 'queued' | 'saved';
export type ImdbWatchlistAction = 'queue' | 'cancel' | 'confirm';
export type Movie = { id: string; title: string; year: number | null; rating: number | null; runtime: number | null; type: string; genres: string; poster: string | null; status: MovieStatus; posterCheckedAt?: number; origin?: 'discovery'; discoveryOrder?: number; imdbWatchlist?: ImdbWatchlistState };
export type Catalog = { version: 1; movies: Movie[] };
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
export const movieCatalogView = (catalog: Catalog): Catalog => ({version:1,movies:catalog.movies.filter(isMovieLibraryEntry)});
export const initialCatalog = (): Catalog => ({version:1,movies:seedMovies.map(m=>({...m}))});
export const isRecord = (x: unknown): x is Record<string,unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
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
  return next.size <= 3000 ? {version:1,movies:[...next.values()]} : null;
}
export function setMovieStatus(catalog: Catalog,id: string,status: MovieStatus): Catalog | null {
  const movies=stabilizeDiscoveryOrder(catalog.movies);
  const match=movies.find(m=>m.id===id);
  if (!match||!isMovieLibraryEntry(match)) return null;
  if(match.status===status) return catalog;
  return {version:1,movies:[...movies.filter(m=>m.id!==id),{...match,status}]};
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
  return {version:1,movies:catalog.movies.map(m=>{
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
