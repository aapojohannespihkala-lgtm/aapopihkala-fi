export type MovieStatus = 'library' | 'shortlist' | 'suggested' | 'watched' | 'dismissed';
export type ImdbWatchlistState = 'queued' | 'saved';
export type ImdbWatchlistAction = 'queue' | 'cancel' | 'confirm';
export type Movie = { id: string; title: string; year: number | null; rating: number | null; runtime: number | null; type: string; genres: string; poster: string | null; status: MovieStatus; posterCheckedAt?: number; origin?: 'discovery'; discoveryOrder?: number; imdbWatchlist?: ImdbWatchlistState };
export const MOVIE_GOALS = ['now','collection','discovery'] as const;
export type MovieGoal = typeof MOVIE_GOALS[number];
export type RecommendationProfile = {version:1;history:Record<string,number>;recent:Record<string,number>;goals:Record<MovieGoal,Record<string,number>>;selected:Record<MovieGoal,string[]>};
export type RecommendationFeedback = {id:string;goal:MovieGoal;action:'shortlist'|'watched'|'dismissed'};
type MovieClassificationLabel={primary:MovieGoal|null;goals:MovieGoal[]};
type MovieProbability=[number,number,number];
type MovieClassifierMember={intercept:number;coefficients:number[];calibration?:{a:number;b:number}};
type MovieClassifier={features:string[];members:MovieClassifierMember[]};
export type MovieClassification={version:1;labels:Record<string,MovieClassificationLabel>;scores:Record<string,MovieProbability>;predictors:Record<MovieGoal,MovieClassifier>};
export type MovieNovelty={version:1;recentCount:number;genres:Record<string,number>;pairs:Record<string,number>;eras:Record<string,number>;runtimes:Record<string,number>;distribution:number[];scores:Record<string,number>};
export type Catalog = { version: 1; movies: Movie[]; recommendationProfile?:RecommendationProfile; recommendationFeedback?:RecommendationFeedback[]; recommendationClassification?:MovieClassification; recommendationNovelty?:MovieNovelty };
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
// Owner-only classifier payload. Reject malformed, oversized or non-finite inputs before persistence.
const isProbability=(v:unknown):v is number=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1;
const isCoefficient=(v:unknown):v is number=>typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=64;
function cleanMovieClassifier(raw:unknown):MovieClassifier|null{
  if(!isRecord(raw)||!Array.isArray(raw.features)||!raw.features.length||raw.features.length>64||!Array.isArray(raw.members)||!raw.members.length||raw.members.length>5)return null;
  const features:string[]=[];
  for(const name of raw.features){
    if(typeof name!=='string')return null;
    const key=name.startsWith('genre:')?'genre:'+normalizeMovieGenre(name.slice(6)):name;
    if(!['year','rating','runtime','logVotes'].includes(key)&&!(key.startsWith('genre:')&&recognizedGenres.has(key.slice(6))))return null;
    if(features.includes(key))return null;
    features.push(key);
  }
  const members:MovieClassifierMember[]=[];
  for(const m of raw.members){
    if(!isRecord(m)||!isCoefficient(m.intercept)||!Array.isArray(m.coefficients)||m.coefficients.length!==features.length||!m.coefficients.every(isCoefficient))return null;
    if(m.calibration!==undefined&&(!isRecord(m.calibration)||!isCoefficient(m.calibration.a)||!isCoefficient(m.calibration.b)))return null;
    const calibration=isRecord(m.calibration)&&isCoefficient(m.calibration.a)&&isCoefficient(m.calibration.b)?{a:m.calibration.a,b:m.calibration.b}:undefined;
    members.push({intercept:m.intercept,coefficients:m.coefficients,...(calibration?{calibration}:{})});
  }
  return {features,members};
}
export function cleanMovieClassification(raw:unknown):MovieClassification|null{
  if(!isRecord(raw)||raw.version!==1||!isRecord(raw.labels)||!isRecord(raw.scores)||!isRecord(raw.predictors))return null;
  const labelEntries=Object.entries(raw.labels),scoreEntries=Object.entries(raw.scores);
  if(!labelEntries.length||labelEntries.length>3000||scoreEntries.length>3000)return null;
  const labels:Record<string,MovieClassificationLabel>={},scores:Record<string,MovieProbability>={};
  for(const [id,value] of labelEntries){
    if(!validMovieId(id)||!isRecord(value)||!Array.isArray(value.goals)||value.goals.length>3||!value.goals.every(isMovieGoal)||(value.primary!==null&&!isMovieGoal(value.primary)))return null;
    const goals=[...new Set(value.goals)];
    if(value.primary!==null&&!goals.includes(value.primary))return null;
    labels[id]={primary:value.primary,goals};
  }
  for(const [id,value] of scoreEntries){
    if(!validMovieId(id)||!Array.isArray(value)||value.length!==3||!value.every(isProbability))return null;
    scores[id]=[value[0],value[1],value[2]];
  }
  const now=cleanMovieClassifier(raw.predictors.now),collection=cleanMovieClassifier(raw.predictors.collection),discovery=cleanMovieClassifier(raw.predictors.discovery);
  return now&&collection&&discovery?{version:1,labels,scores,predictors:{now,collection,discovery}}:null;
}
// The aggregate novelty profile is independent of the existing private classifier.
// No viewing-history rows, title IDs or personalised ratios are part of the static code.
const noveltyEras=new Set(['pre1970','1970-89','1990-2009','2010s','2020s']);
const noveltyRuntimes=new Set(['under90','90-119','120-149','150plus']);
const isNoveltyRatio=(value:unknown):value is number=>typeof value==='number'&&Number.isFinite(value)&&Math.abs(value)<=2.500001;
function cleanNoveltyRatios(value:unknown,valid:(key:string)=>boolean,limit:number):Record<string,number>|null{
  if(!isRecord(value))return null;
  const entries=Object.entries(value);
  if(entries.length>limit)return null;
  const result:Record<string,number>={};
  for(const [key,ratio] of entries){
    if(!valid(key)||!isNoveltyRatio(ratio))return null;
    result[key]=ratio;
  }
  return result;
}
const isNoveltyPair=(key:string)=>{const [a,b,...rest]=key.split('|');return !!a&&!!b&&!rest.length&&a<b&&recognizedGenres.has(a)&&recognizedGenres.has(b);};
export function cleanMovieNovelty(raw:unknown):MovieNovelty|null{
  if(!isRecord(raw)||raw.version!==1||typeof raw.recentCount!=='number'||!Number.isInteger(raw.recentCount)||raw.recentCount<1||raw.recentCount>10000||!isRecord(raw.scores)||!Array.isArray(raw.distribution)||!raw.distribution.length||raw.distribution.length>3000||!raw.distribution.every(isNoveltyRatio))return null;
  const distribution:number[]=raw.distribution;
  if(distribution.some((value,i)=>i>0&&value<distribution[i-1]))return null;
  const genres=cleanNoveltyRatios(raw.genres,key=>recognizedGenres.has(key),32);
  const pairs=cleanNoveltyRatios(raw.pairs,isNoveltyPair,512);
  const eras=cleanNoveltyRatios(raw.eras,key=>noveltyEras.has(key),5);
  const runtimes=cleanNoveltyRatios(raw.runtimes,key=>noveltyRuntimes.has(key),4);
  if(!genres||!pairs||!eras||!runtimes)return null;
  const entries=Object.entries(raw.scores),scores:Record<string,number>={};
  if(entries.length>3000)return null;
  for(const [id,value] of entries){if(!validMovieId(id)||!isProbability(value))return null;scores[id]=value;}
  return {version:1,recentCount:raw.recentCount,genres,pairs,eras,runtimes,distribution:[...distribution],scores};
}
const movieEra=(year:number|null)=>year===null?'':year<1970?'pre1970':year<1990?'1970-89':year<2010?'1990-2009':year<2020?'2010s':'2020s';
const movieRuntimeBucket=(runtime:number|null)=>runtime===null?'':runtime<90?'under90':runtime<120?'90-119':runtime<150?'120-149':'150plus';
export function predictMovieNovelty(movie:Movie,profile:MovieNovelty):number{
  const saved=profile.scores[movie.id];
  if(typeof saved==='number')return saved;
  // Reuse the aggregate watchlist/recent-viewing likelihood ratios and CDF for
  // new films. Missing or unknown metadata contributes a neutral log ratio.
  const genres=[...new Set(movie.genres.split(',').map(normalizeMovieGenre).filter(Boolean))].sort();
  const pairs:string[]=[];
  for(let i=0;i<genres.length;i++)for(let j=i+1;j<genres.length;j++)pairs.push(genres[i]+'|'+genres[j]);
  const avg=(keys:string[],ratios:Record<string,number>)=>keys.length?keys.reduce((sum,key)=>sum+(ratios[key]??0),0)/keys.length:0;
  const score=.45*avg(genres,profile.genres)+.30*avg(pairs,profile.pairs)+.20*(profile.eras[movieEra(movie.year)]??0)+.05*(profile.runtimes[movieRuntimeBucket(movie.runtime)]??0);
  let lo=0,hi=profile.distribution.length;
  while(lo<hi){const mid=(lo+hi)>>1;if(profile.distribution[mid]<=score+1e-10)lo=mid+1;else hi=mid;}
  return lo/profile.distribution.length;
}
const movieScale=(value:number|null,mean:number,range:number)=>value===null?0:Math.max(-3,Math.min(3,(value-mean)/range));
const sigmoid=(z:number)=>1/(1+Math.exp(-Math.max(-40,Math.min(40,z))));
export function predictMovieGoal(movie:Movie,goal:MovieGoal,classification:MovieClassification):number{
  const saved=classification.scores[movie.id];
  if(saved)return saved[MOVIE_GOALS.indexOf(goal)];
  const model=classification.predictors[goal];
  const genres=new Set(movie.genres.split(',').map(normalizeMovieGenre));
  // Existing Movie records do not store IMDb vote counts. The training schema uses a neutral
  // standardized value when absent; the imported scores retain the exact full-metadata predictions.
  const features=model.features.map(name=>name==='year'?movieScale(movie.year,2000,22):
    name==='rating'?movieScale(movie.rating,6.6,1.3):name==='runtime'?movieScale(movie.runtime,105,30):
    name==='logVotes'?0:genres.has(name.slice(6))?1:0);
  return model.members.reduce((sum,m)=>{
    const z=m.intercept+m.coefficients.reduce((value,w,i)=>value+w*features[i],0);
    return sum+sigmoid(m.calibration?-(m.calibration.a*z+m.calibration.b):z);
  },0)/model.members.length;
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

// Recent visible batches are newest first. Unseen entries lead; if the pool is
// small, use the oldest previous batch before repeating the most recent screen.
export type MovieRecommendationHistory=readonly string[]|readonly (readonly string[])[];
export function movieRecommendationRecency(previous:MovieRecommendationHistory=[]):Map<string,number>{
  const batches:readonly (readonly string[])[]=previous.length&&typeof previous[0]==='string'?[previous as readonly string[]]:previous as readonly (readonly string[])[];
  const ranks=new Map<string,number>();
  for(let i=0;i<batches.length;i++)for(const id of batches[i])if(!ranks.has(id))ranks.set(id,batches.length-i);
  return ranks;
}
export function freshRecommendationOrder<T extends {id:string}>(items:readonly T[],previous:MovieRecommendationHistory=[]):T[]{
  const recency=movieRecommendationRecency(previous);
  return [...items].sort((a,b)=>(recency.get(a.id)??0)-(recency.get(b.id)??0));
}
// Weighted sampling without replacement from the entire eligible pool, not a
// pre-ranked shortlist. Every goal is an intent, never an exclusive category.
// New loads draw a new roster; the browser supplies stable randomness for rerenders.
export function rankMovieRecommendations(pool:readonly Movie[],goal:MovieGoal,profile:RecommendationProfile|undefined,feedback:readonly RecommendationFeedback[]=[],size=30,previous:MovieRecommendationHistory=[],randomFor:(id:string)=>number=()=>Math.random(),classification?:MovieClassification,noveltyProfile?:MovieNovelty):Movie[]{
  const recency=movieRecommendationRecency(previous),byId=new Map(pool.map(m=>[m.id,m]));
  const tags=(m:Movie)=>m.genres.split(',').map(normalizeMovieGenre).filter(Boolean);
  const mean=(weights:Record<string,number>|undefined,g:string[])=>g.length?g.reduce((sum,key)=>sum+(weights?.[key]??0),0)/g.length:0;
  const preferred=new Set(['animation','comedy','crime','fantasy','mystery','sci-fi','thriller']);
  const signals:Record<string,number>={};
  // Explicit shortlist and dismissal feedback adjust genre affinities only; a
  // completed title is not a rating, and existing statuses remain authoritative.
  for(const event of feedback){
    if(event.goal!==goal||event.action==='watched')continue;
    const source=byId.get(event.id);
    if(!source)continue;
    for(const genre of tags(source))signals[genre]=Math.max(-1,Math.min(1,(signals[genre]??0)+(event.action==='shortlist'?.1:-.1)));
  }
  const eligible=[...byId.values()].filter(m=>isMovieLibraryEntry(m)&&(m.status==='library'||m.status==='suggested'));
  const freshest=Math.max(1,...eligible.map(m=>m.discoveryOrder??0));
  const ranked=eligible.map(movie=>{
    const g=tags(movie),rating=movie.rating??6,runtime=movie.runtime??105;
    const audience=Math.max(-1,Math.min(1,(rating-6.5)/2));
    const duration=runtime>=75&&runtime<=115?1:runtime<=140?.3:-.7;
    const taste=mean(profile?.history,g),recent=mean(profile?.recent,g);
    const intent=mean(profile?.goals[goal],g);
    const adapted=mean(signals,g);
    const selected=profile?.selected[goal].includes(movie.id)?.12:0;
    const freshness=(movie.discoveryOrder??0)/freshest;
    const familiar=g.some(key=>preferred.has(key))?.35:0;
    const base=goal==='now'? .4*audience+.25*duration+.21*taste+.25*recent+.3*intent:
      goal==='collection'? .8*audience+.4*taste+.12*recent+.5*intent+.22*(movie.year!==null&&movie.year<2000?1:0):
      .55*audience+.28*duration+.24*familiar+.15*taste+.25*intent+.2*freshness;
    const baseline=base+selected+.25*adapted;
    const baselineFit=sigmoid(baseline),baselineWeight=.45+2.8*baselineFit;
    const label=classification?.labels[movie.id];
    const p=classification?predictMovieGoal(movie,goal,classification):baselineFit;
    const primary=label?.primary===goal,secondary=label?.goals.includes(goal)===true&&!primary;
    let weight:number;
    if(goal==='now'){
      // Varied moods: intent dominates, but neither comedy nor a short runtime
      // is a requirement. Moderate concentration keeps unexpected fit possible.
      const fit=.72*p+.28*baselineFit;
      weight=(.22+4*Math.pow(fit,1.65))*(primary ? 4 : secondary ? 2.2 : label ? .7 : 1);
    }else if(goal==='collection'){
      // Must-see is more predictable: concentrate on the stronger intent signal,
      // with a small positive floor and a soft boost for explicit positive labels.
      const fit=.88*p+.12*baselineFit;
      const boosted=fit+(1-fit)*(primary ? .18 : secondary ? .09 : 0);
      weight=(.012+8*Math.pow(boosted,4))*(label&&!primary&&!secondary ? .72 : 1);
    }else if(noveltyProfile){
      // Discover means a relevant departure from actual recent viewing habits,
      // not simply a highly rated title or uniform random surprise.
      const fit=.65*predictMovieNovelty(movie,noveltyProfile)+.35*p;
      weight=(.015+8*Math.pow(fit,4))*(primary ? 1.35 : secondary ? 1.15 : label ? .92 : 1);
    }else{
      // Backward-compatible fallback while the separate private novelty profile
      // is unavailable: blend the weaker Discover classifier with baseline.
      weight=classification ? .6*baselineWeight+.4*(.4+3.2*p*p) : baselineWeight;
      weight*=primary ? 1.35 : secondary ? 1.15 : label ? .92 : 1;
    }
    const random=Math.max(Number.EPSILON,Math.min(1,randomFor(movie.id)));
    // Exponential-race weighted sampling: all positive weights have a nonzero
    // chance, every item appears at most once in the roster.
    const key=-Math.log(random)/Math.max(.001,weight);
    return {movie,genre:g[0]??'',signature:[...new Set(g)].sort().join('|'),era:movieEra(movie.year),key,recency:recency.get(movie.id)??0};
  }).sort((a,b)=>a.recency-b.recency||a.key-b.key||a.movie.id.localeCompare(b.movie.id));
  const results:Movie[]=[],used=new Set<string>(),genres=new Map<string,number>(),eras=new Map<string,number>(),signatures=new Set<string>();
  // Finish all fresher batches before repeating recent items; within each age
  // group, use soft genre diversity on the first visible batch (desktop/mobile).
  for(const age of [...new Set(ranked.map(entry=>entry.recency))])for(const relax of [false,true]){
    for(const item of ranked){
      if(results.length>=size)return results;
      if(item.recency!==age||used.has(item.movie.id))continue;
      if(!relax&&results.length<6){
        if(item.genre&&(genres.get(item.genre)??0)>=2)continue;
        if(goal==='discovery'&&((item.era&&(eras.get(item.era)??0)>=3)||(item.signature&&signatures.has(item.signature))))continue;
      }
      results.push(item.movie);used.add(item.movie.id);
      if(item.genre)genres.set(item.genre,(genres.get(item.genre)??0)+1);
      if(item.era)eras.set(item.era,(eras.get(item.era)??0)+1);
      if(item.signature)signatures.add(item.signature);
    }
  }
  return results;
}
