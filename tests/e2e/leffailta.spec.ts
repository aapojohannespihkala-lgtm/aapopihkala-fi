import { expect,test,type Page,type Locator } from '@playwright/test';
import {initialCatalog,parseImdbCsv,publicShortlist,mergeImport,setMovieStatus,setImdbWatchlist,cleanPoster,cleanMovie,needsPosterLookup,newestDiscoveries,cleanMovieClassification,cleanMovieNovelty,type Movie,type Catalog} from '../../src/features/movies/catalog';
import {cleanGizmo,mergeGizmo,changeGizmo,initialGizmo,GIZMO_CATEGORIES,type GizmoCatalog} from '../../src/features/movies/gizmo';
import {handleMoviesRequest,ownerClaimError,sharedGizmoClaimError,isMoviesPath,verifySharedGizmo,type MoviesEnv} from '../../worker/movies';

const openFilters=async(page:Page)=>{const d=page.locator('#movie-filters');if(await d.count()&&await d.getAttribute('open')===null)await d.locator('summary').click();};
const openOptions=async(page:Page)=>{const d=page.locator('#movies-utility');if(await d.count()&&await d.getAttribute('open')===null)await d.locator('summary').first().click();};
const openActions=async(card:Locator)=>{const d=card.locator('.card-menu');if(await d.getAttribute('open')===null)await d.locator('summary').click();};
const expectCenteredArrow=async(arrow:Locator,width:number,height:number,iconSize:number)=>{
  await expect(arrow).toBeVisible();
  const geometry=await arrow.evaluate(button=>{
    const svg=button.querySelector('svg')!,path=svg.querySelector('path')!;
    const b=button.getBoundingClientRect(),s=svg.getBoundingClientRect(),p=path.getBBox();
    return {width:b.width,height:b.height,iconWidth:s.width,iconHeight:s.height,dx:s.x+s.width/2-b.x-b.width/2,dy:s.y+s.height/2-b.y-b.height/2,glyphX:p.x+p.width/2,glyphY:p.y+p.height/2,hidden:svg.getAttribute('aria-hidden')};
  });
  expect(geometry.width).toBeCloseTo(width,1);expect(geometry.height).toBeCloseTo(height,1);
  expect(geometry.iconWidth).toBeCloseTo(iconSize,1);expect(geometry.iconHeight).toBeCloseTo(iconSize,1);
  expect(Math.abs(geometry.dx)).toBeLessThan(.5);expect(Math.abs(geometry.dy)).toBeLessThan(.5);
  expect(geometry.glyphX).toBeCloseTo(12,1);expect(geometry.glyphY).toBeCloseTo(12,1);expect(geometry.hidden).toBe('true');
};
test('public movie shortlist renders links and sorts on desktop and mobile', async ({page})=>{
  await page.route('**/api/current/movies', route=>route.fulfill({json:{movies:publicShortlist(initialCatalog())}}));
  await page.route('https://images.justwatch.com/**',route=>route.fulfill({status:200,contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="592" height="841"><rect width="100%" height="100%" fill="#333"/></svg>'}));
  await page.goto('/current/movies/shortlist/');
  const cards=page.locator('.films > li');
  await expect(cards).toHaveCount(15);
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await expect(page.getByRole('button',{name:'Shuffle',exact:true})).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'Movies',exact:true})).toBeVisible();
  await expect(cards.first()).toContainText('Ray Gunn (2026)');
  await expect(cards.first().locator('a')).toHaveAttribute('href','https://www.imdb.com/title/tt18270542/');
  await expect(cards.nth(1)).toContainText('Gremlins 2');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('.film img')).toHaveCount(15);
  await expect(page.locator('.film img').first()).toHaveAttribute('src',/https:\/\/images\.justwatch\.com\/poster\//);
  await openFilters(page);await page.locator('#movie-order').selectOption('runtime');
  await expect(cards.first()).toContainText('What We Do in the Shadows');
  await openFilters(page);await page.locator('#movie-order').selectOption('rating');
  await expect(cards.first()).toContainText('Paprika');
  await openFilters(page);await page.locator('#movie-order').selectOption('curated');
  await expect(cards.first()).toContainText('Ray Gunn');
  const artwork=page.locator('.artwork').first();
  const poster=artwork.locator('img');
  const expectFullPoster=async()=>{
    await expect(poster).toHaveCSS('object-fit','contain');
    const box=await artwork.boundingBox();
    expect(box).not.toBeNull();
    expect(Math.abs(box!.height-box!.width*841/592)).toBeLessThan(2);
  };
  await page.setViewportSize({width:1440,height:900});
  await expectFullPoster();
  expect(await page.locator('.films').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(6);
  await page.setViewportSize({width:1280,height:900});
  await expectFullPoster();
  expect(await page.locator('.films').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(5);
  await page.setViewportSize({width:1024,height:768});
  await expectFullPoster();
  expect(await page.locator('.films').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(4);
  await page.setViewportSize({width:800,height:720});
  await expectFullPoster();
  expect(await page.locator('.films').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(3);
  await page.setViewportSize({width:390,height:844});
  await expectFullPoster();
  expect(await page.locator('.films').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(2);
  expect((await cards.first().locator('.film-info').boundingBox())!.y).toBeGreaterThan((await artwork.boundingBox())!.y);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('previous shortlist URL redirects to Movies',async({page})=>{
 await page.route('**/api/current/movies',route=>route.fulfill({json:{movies:publicShortlist(initialCatalog())}}));
 await page.goto('/current/leffailta/',{waitUntil:'domcontentloaded'});
 await expect(page).toHaveURL(/\/current\/movies\/shortlist\/$/);
 await expect(page.getByRole('heading',{name:'Movies',exact:true})).toBeVisible();
});

test('owner can move a shortlisted movie to library, restore and mark watched',async({page})=>{
  let catalog=initialCatalog();
  await page.route('https://images.justwatch.com/**',route=>route.fulfill({status:200,contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="592" height="841"><rect width="100%" height="100%" fill="#333"/></svg>'}));
  await page.route('**/current/movies/manage/api/library',async route=>{
    const req=route.request();
    if(req.method()==='POST'){
      const change=req.postDataJSON();
      catalog=setMovieStatus(catalog,change.id,change.status)!;
    }
    await route.fulfill({json:{catalog,revision:'"version"'}});
  });
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await expect(page.locator('.films > li')).toHaveCount(15);
  await expect(page.locator('.artwork').first()).toHaveCSS('aspect-ratio','592 / 841');
  await expect(page.locator('.artwork img').first()).toHaveCSS('object-fit','contain');
  await page.getByRole('button',{name:'Remove Ray Gunn from shortlist',exact:true}).click();
  await expect(page.locator('.films > li')).toHaveCount(14);
  await page.getByRole('button',{name:'Watchlist',exact:true}).click();
  await expect(page.locator('.films > li')).toHaveCount(1);
  await expect(page.getByRole('heading',{name:'Ray Gunn (2026)',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Add Ray Gunn to shortlist',exact:true}).click();
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await expect(page.locator('.films > li')).toHaveCount(15);
  await page.getByRole('button',{name:'Mark Ray Gunn watched',exact:true}).click();
  await openOptions(page);await page.getByRole('button',{name:'Watched',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Ray Gunn (2026)',exact:true})).toBeVisible();
});
test('Shuffle samples the entire private catalog without repeats or writes',async({page})=>{
  const movies:Movie[]=Array.from({length:1001},(_,i)=>({
    id:'tt'+String(20000000+i),title:'Title '+i,year:2000,rating:7,runtime:100,type:i<920?'Movie':'TV Series',genres:'Comedy',poster:null,
    status:i===0?'watched':i===1?'dismissed':i<10?'shortlist':i<20?'suggested':'library'
  }));
  const catalog:Catalog={version:1,movies};let writes=0;
  await page.route('**/current/movies/manage/api/library',async route=>{
    if(route.request().method()==='POST')writes++;
    await route.fulfill({json:{catalog,revision:'"version"'}});
  });
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await expect(page.locator('#movie-count')).toContainText('8 movies');
  await page.getByRole('button',{name:'Shuffle',exact:true}).click();
  await expect(page.locator('#movie-count')).toHaveText('10 random picks · 918 eligible');
  const cards=page.locator('.films > li[data-id]');
  await expect(cards).toHaveCount(10);
  const ids=()=>cards.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')!));
  const first=await ids();expect(new Set(first).size).toBe(10);
  expect(first.every(id=>movies.some(m=>m.id===id&&m.type==='Movie'&&m.status!=='watched'&&m.status!=='dismissed'))).toBe(true);
  await page.getByRole('button',{name:'Shuffle again',exact:true}).click();
  const next=await ids();expect(next).toHaveLength(10);expect(next.every(id=>!first.includes(id))).toBe(true);
  await page.setViewportSize({width:390,height:844});
  await expect(cards).toHaveCount(4);expect(await ids()).toEqual(next.slice(0,4));
  await page.setViewportSize({width:360,height:670});
  const cardBoxes=await cards.evaluateAll(nodes=>nodes.map(el=>{const info=el.querySelector('.film-info')!.getBoundingClientRect(),art=el.querySelector('.artwork')!.getBoundingClientRect(),title=el.querySelector('h2')!.getBoundingClientRect();return {info:info.top,art:art.top,posterRatio:art.height/art.width,titleBottom:title.bottom};}));
  // Retain full portrait posters and prioritize identifying information over a forced, letterboxed height.
  expect(cardBoxes.every(b=>b.info>b.art&&Math.abs(b.posterRatio-841/592)<.02)).toBe(true);
  await expect(cards.first().locator('.personal-watched svg')).toBeVisible();
  const metaAndActions=await cards.first().evaluate(el=>({meta:el.querySelector('.metadata')!.getBoundingClientRect().bottom,firstAction:Math.min(...Array.from(el.querySelectorAll('.personal-footer > *')).map(a=>a.getBoundingClientRect().top))}));
  expect(metaAndActions.meta).toBeLessThanOrEqual(metaAndActions.firstAction+1);
  expect(cardBoxes.slice(0,2).every(b=>b.titleBottom<=670)).toBe(true);
  await expect(page.locator('#movie-filters')).toBeHidden();
  await expect(page.locator('#movie-count')).toHaveText('4 random picks · 918 eligible');
  await expect(page.getByRole('button',{name:'Show more'})).toBeHidden();
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await expect(cards).toHaveCount(8);expect(writes).toBe(0);
});

test('phone shortlist keeps complete large posters and dismisses a menu without opening a movie link',async({page})=>{
  await page.route('**/current/movies/manage/api/library',route=>route.fulfill({json:{catalog:initialCatalog(),revision:'"version"'}}));
  await page.setViewportSize({width:360,height:670});
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  const cards=page.locator('.films > li[data-id]');
  await expect(cards).toHaveCount(15);
  const first=cards.first(),link=first.locator('a.film');
  await expect(link).toBeVisible();
  const boxes=await cards.evaluateAll(nodes=>nodes.slice(0,4).map(el=>{
    const box=el.getBoundingClientRect(),art=el.querySelector('.artwork')!.getBoundingClientRect();
    return {bottom:box.bottom,ratio:art.height/art.width};
  }));
  expect(boxes.every(b=>Math.abs(b.ratio-841/592)<.02)).toBe(true);
  expect(boxes.slice(0,2).every(b=>b.bottom<=670)).toBe(true);
  await link.evaluate(el=>el.addEventListener('click',event=>{event.preventDefault();el.setAttribute('data-test-clicked','yes');}));
  await openOptions(page);
  // Tap the first poster away from the dropdown, then tap it again.
  await link.click({position:{x:25,y:205}});
  await expect(page.locator('#movies-utility')).not.toHaveAttribute('open','');
  await expect(link).not.toHaveAttribute('data-test-clicked','yes');
  await link.click({position:{x:25,y:205}});
  await expect(link).toHaveAttribute('data-test-clicked','yes');
  await openActions(first);
  await expect(first.locator('.card-menu')).toHaveAttribute('open','');
  await cards.nth(1).locator('a.film').evaluate(el=>el.addEventListener('click',event=>{event.preventDefault();el.setAttribute('data-test-clicked','yes');}));
  const second=cards.nth(1).locator('a.film');
  await second.click({position:{x:25,y:205}});
  await expect(first.locator('.card-menu')).not.toHaveAttribute('open','');
  await expect(second).not.toHaveAttribute('data-test-clicked','yes');
});

test('Suggestions opens first; reload remembers the active tab and reshuffles only the private shortlist order',async({page})=>{
  const catalog=initialCatalog();
  let writes=0;
  await page.route('**/current/movies/manage/api/library',route=>{
    if(route.request().method()==='POST')writes++;
    return route.fulfill({json:{catalog,revision:'"version"'}});
  });
  await page.route('**/current/movies/manage/api/gizmo',route=>route.fulfill({json:{catalog:initialGizmo(),revision:'"gizmo"'}}));
  await page.goto('/current/movies/manage/');
  await expect(page.getByRole('button',{name:'Suggestions',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('.control-tabs button').first()).toHaveText('Suggestions');
  const shortlist=page.getByRole('button',{name:'Shortlist',exact:true});
  const watchlist=page.getByRole('button',{name:'Watchlist',exact:true});
  const gizmo=page.getByRole('button',{name:'♡ Gizmo',exact:true});
  const cards=page.locator('.films > li[data-id]');
  const ids=()=>cards.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')));
  await shortlist.click();await expect(cards).toHaveCount(15);
  const first=await ids();expect(new Set(first).size).toBe(15);
  await watchlist.click();await expect(watchlist).toHaveAttribute('aria-pressed','true');
  await shortlist.click();await expect(cards).toHaveCount(15);expect(await ids()).toEqual(first);
  await page.reload();await expect(shortlist).toHaveAttribute('aria-pressed','true');await expect(cards).toHaveCount(15);
  const second=await ids();expect([...second].sort()).toEqual([...first].sort());expect(second).not.toEqual(first);
  await watchlist.click();await page.reload();await expect(watchlist).toHaveAttribute('aria-pressed','true');
  await gizmo.click();await page.reload();await expect(gizmo).toHaveAttribute('aria-pressed','true');
  expect(writes).toBe(0);
});

test('Header A (one row) is the default and B remains a separate comparison',async({page})=>{
  const catalog=initialCatalog();
  await page.route('**/current/movies/manage/api/library',route=>route.fulfill({json:{catalog,revision:'version'}}));
  await page.route('**/current/movies/manage/api/gizmo',route=>route.fulfill({json:{catalog:initialGizmo(),revision:'gizmo'}}));
  await page.setViewportSize({width:1360,height:720});
  const header=page.locator('.heading'),tabs=page.locator('.control-tabs'),root=page.locator('.cinema');
  await page.goto('/current/movies/manage/');
  await expect(page.locator('[data-recommendation-group="watchlist"]')).toBeVisible();
  await expect(root).toHaveAttribute('data-header-preview','a');
  const defaultTop=(await page.locator('#movie-grid').boundingBox())!.y;
  await page.goto('/current/movies/manage/?header=a');
  await expect(root).toHaveAttribute('data-header-preview','a');
  await expect(header.locator('.control-tabs')).toBeVisible();
  await expect(page.locator('[data-recommendation-group="watchlist"]')).toBeVisible();
  const aTop=(await page.locator('#movie-grid').boundingBox())!.y;
  const h=(await header.locator('h1').boundingBox())!,n=(await tabs.boundingBox())!;
  expect(Math.abs(h.y+h.height/2-n.y-n.height/2)).toBeLessThan(3);
  await expect(page.locator('#movies-utility > summary')).toBeVisible();
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await expect(page.getByRole('button',{name:'Shortlist',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await page.goto('/current/movies/manage/?header=b');
  await expect(root).toHaveAttribute('data-header-preview','b');
  await expect(page.locator('[data-recommendation-group="watchlist"]')).toBeVisible();
  const bTop=(await page.locator('#movie-grid').boundingBox())!.y;
  expect((await tabs.boundingBox())!.y).toBeGreaterThan((await header.locator('h1').boundingBox())!.y);
  expect(aTop).toBeLessThan(bTop);expect(aTop).toBeCloseTo(defaultTop,0);
  await page.goto('/current/movies/manage/?header=a');
  await page.setViewportSize({width:390,height:844});
  await expect(tabs).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  // A is also the default on phones, where tabs occupy the second row.
  await page.goto('/current/movies/manage/');
  await expect(root).toHaveAttribute('data-header-preview','a');
  await expect(header.locator('.control-tabs')).toBeVisible();
  expect((await tabs.boundingBox())!.y).toBeGreaterThan((await header.locator('h1').boundingBox())!.y);
  await page.setViewportSize({width:1360,height:720});
  await page.goto('/current/movies/manage/');
  await expect(root).toHaveAttribute('data-header-preview','a');
  await expect(header.locator('.control-tabs')).toBeVisible();
});

test('CSV import ignores private notes and ratings and preserves owner decisions',()=>{
  const text='Const,Title,Year,IMDb Rating,Runtime (mins),Title Type,Genres,Your Rating,Description\n'+'tt18270542,Ray Gunn,2026,7.4,119,Movie,"Animation, Mystery",9,"private\nnotes"\n'+'tt12345678,Example,2000,7.0,98,Movie,Comedy,,\n';
  const imported=parseImdbCsv(text);
  expect(imported).toHaveLength(2);
  expect(imported[0]).not.toHaveProperty('Description');
  expect(imported[0].rating).toBe(7.4);
  const c=setMovieStatus(initialCatalog(),'tt18270542','watched')!;
  const merged=mergeImport(c,imported,'suggested')!;
  expect(merged.movies.find(x=>x.id==='tt18270542')?.status).toBe('watched');
  expect(merged.movies.find(x=>x.id==='tt12345678')?.status).toBe('suggested');
});
test('verified IMDb Watchlist sync is additive, status-preserving and idempotent',async()=>{
  const base:Catalog={version:1,movies:[
    {id:'tt91005001',title:'Previously suggested',year:2001,rating:7,runtime:92,type:'Movie',genres:'Drama',poster:'https://image.tmdb.org/t/p/w500/abcdefgh.jpg',status:'suggested',origin:'discovery',discoveryOrder:9,imdbWatchlist:'queued'},
    {id:'tt91005002',title:'Already watched',year:2002,rating:6,runtime:90,type:'Movie',genres:'Comedy',poster:null,status:'watched'},
    {id:'tt91005003',title:'Dismissed discovery',year:2003,rating:5,runtime:80,type:'Movie',genres:'Drama',poster:null,status:'dismissed',origin:'discovery',discoveryOrder:7},
    {id:'tt91005004',title:'Shortlist remains',year:2004,rating:8,runtime:100,type:'Movie',genres:'Drama',poster:null,status:'shortlist'},
  ]};
  const source=parseImdbCsv('Const,Title,Year,IMDb Rating,Runtime (mins),Title Type,Genres\n'+'tt91005001,Different title,2011,5,111,Movie,Comedy\n'+'tt91005002,Different watched title,2012,5,111,Movie,Drama\n'+'tt91005003,Different dismissed title,2013,5,111,Movie,Comedy\n'+'tt91005005,New IMDb addition,2020,7,95,Movie,Drama\n');
  const synced=mergeImport(base,source,'imdb-sync')!;
  expect(synced.movies).toEqual([
    {...base.movies[0],imdbWatchlist:'saved'},base.movies[1],
    {...base.movies[2],imdbWatchlist:'saved'},base.movies[3],
    {...source[3],status:'library'}
  ]);
  expect(mergeImport(synced,source,'imdb-sync')).toEqual(synced);
  expect(publicShortlist(synced)).toEqual(publicShortlist(base));
  let content=JSON.stringify(base);
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('private')},MOVIES_BUCKET:{
    get:async()=>({size:content.length,httpEtag:'"v1"',text:async()=>content}),
    put:async(_key,value)=>{content=value;return {};}
  }};
  const manage='https://aapopihkala.fi/current/movies/manage/api/library';
  const post=()=>new Request(manage,{method:'POST',headers:{Origin:'https://aapopihkala.fi','Content-Type':'application/json'},body:JSON.stringify({revision:'"v1"',action:'import',kind:'imdb-sync',movies:source})});
  expect(await handleMoviesRequest(post(),env,async()=>false).then(r=>r.status)).toBe(404);
  const response=await handleMoviesRequest(post(),env,async()=>true);
  expect(response.status).toBe(200);
  expect((await response.json()).catalog).toEqual(synced);
});

test('IMDb sync CSV places confirmed discoveries and new titles in Watchlist without duplicates',async({page})=>{
  const id='tt91005001',newId='tt91005005',outsideId='tt91005006';
  let catalog=mergeImport({version:1,movies:[]},[{id,title:'Existing discovery',year:2001,type:'Movie'},{id:outsideId,title:'Outside list',year:2002,type:'Movie'}],'discovery')!;
  await page.route('**/current/movies/manage/api/library',async route=>{
    if(route.request().method()==='POST'){
      const change=route.request().postDataJSON();
      expect(change.kind).toBe('imdb-sync');
      catalog=mergeImport(catalog,change.movies,change.kind)!;
    }
    await route.fulfill({json:{catalog,revision:'"version"'}});
  });
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await openOptions(page);
  await page.getByText('Library tools',{exact:true}).click();
  await page.locator('#movie-import-kind').selectOption('imdb-sync');
  await page.locator('#movie-file').setInputFiles({name:'watchlist.csv',mimeType:'text/csv',buffer:Buffer.from('Const,Title,Year,IMDb Rating,Runtime (mins),Title Type,Genres\n'+id+',Existing discovery,2001,7,90,Movie,Comedy\n'+newId+',New IMDb addition,2003,7,92,Movie,Comedy\n')});
  await page.getByRole('button',{name:'Import',exact:true}).click();
  await expect(page.locator('#movies-notice')).toHaveText('Saved.');
  await page.locator('#movies-utility > summary').click();
  await expect(page.locator('#movie-grid > li[data-recommendation-row="watchlist"]')).toHaveCount(2);
  await expect(page.locator('#movie-grid li[data-id="'+id+'"]')).toHaveCount(1);
  await expect(page.locator('#movie-grid li[data-id="'+newId+'"]')).toHaveCount(1);
  await expect(page.locator('[data-recommendation-group="discovery"] .recommendation-count')).toHaveText('1');
  await expect(page.locator('#movie-grid li[data-recommendation-row="watchlist"][data-id="'+id+'"]')).toHaveCount(1);
  await expect(page.getByRole('img',{name:'On IMDb Watchlist: Existing discovery'})).toBeVisible();
  await page.getByRole('button',{name:'Watchlist',exact:true}).click();
  await expect(page.locator('#movie-grid > li[data-id]')).toHaveCount(2);
  await expect(page.locator('#movie-grid li[data-id="'+id+'"]')).toHaveCount(1);
  await expect(page.locator('#movie-grid li[data-id="'+outsideId+'"]')).toHaveCount(0);
});

test('public endpoint only exposes shortlist and protected writes fail closed with CAS',async()=>{
  let content:string|null=null,version=0,reads=0;
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('private')},MOVIES_BUCKET:{
    get:async()=>{reads++;return content===null?null:{size:content.length,httpEtag:'"v'+version+'"',text:async()=>content!};},
    put:async(_key,value,opts)=>{
      if(content===null?opts.onlyIf.get('If-None-Match')!=='*':opts.onlyIf.get('If-Match')!==('"v'+version+'"'))return null;
      content=value;version++;return {};
    }
  }};
  const manage='https://aapopihkala.fi/current/movies/manage/api/library';
  const pub='https://aapopihkala.fi/api/current/movies';
  const deny=async()=>false,allow=async()=>true;
  expect(ownerClaimError({email:'owner@example.com',sub:'abc'},'owner@example.com')).toBeNull();
  expect(ownerClaimError({email:'other@example.com',sub:'abc'},'owner@example.com')).not.toBeNull();
  expect(ownerClaimError({email:'owner@example.com'},'owner@example.com')).not.toBeNull();
  expect((await handleMoviesRequest(new Request(manage),env,deny)).status).toBe(404);
  expect(reads).toBe(0);
  expect((await handleMoviesRequest(new Request(manage,{method:'POST'}),env,deny)).status).toBe(404);
  expect((await handleMoviesRequest(new Request(manage,{method:'POST',headers:{Origin:'https://evil.example'}}),env,allow)).status).toBe(403);
  const post=()=>new Request(manage,{method:'POST',headers:{Origin:'https://aapopihkala.fi','Content-Type':'application/json'},body:JSON.stringify({revision:null,action:'status',id:'tt18270542',status:'library'})});
  expect((await handleMoviesRequest(post(),env,allow)).status).toBe(200);
  expect((await handleMoviesRequest(post(),env,allow)).status).toBe(409);
  const response=await handleMoviesRequest(new Request(pub),env,deny);
  const data=await response.json();
  expect(data.movies).toHaveLength(14);
  expect(data.movies.find((m:{id:string})=>m.id==='tt18270542')).toBeUndefined();
  expect(data.movies[0]).not.toHaveProperty('status');
  expect(response.headers.get('Cache-Control')).toContain('no-store');
  const importRequest=new Request(manage,{method:'POST',headers:{Origin:'https://aapopihkala.fi','Content-Type':'application/json'},body:JSON.stringify({revision:'"v1"',action:'import',kind:'discovery',movies:[{id:'tt91001002',title:'Private discovery'}]})});
  const imported=await handleMoviesRequest(importRequest,env,allow);
  expect(imported.status).toBe(200);
  expect((await imported.json()).catalog.movies.find((m:Movie)=>m.id==='tt91001002')).toMatchObject({status:'suggested',origin:'discovery'});
  const publicAgain=await handleMoviesRequest(new Request(pub),env,deny).then(r=>r.json());
  expect(publicAgain.movies.find((m:Movie)=>m.id==='tt91001002')).toBeUndefined();
});

test('TMDB lookup is owner-only, bounded, preserves current posters and caches only definitive misses',async()=>{
  const rows=[
    {id:'tt91000001',title:'Found',year:2000,type:'Movie'},
    {id:'tt91000002',title:'Missing',year:2001,type:'Movie'},
    {id:'tt91000003',title:'Retry',year:2002,type:'Movie'},
  ];
  const initial=mergeImport(initialCatalog(),rows,'library')!;
  let content=JSON.stringify(initial),version=1,calls:string[]=[];
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('private')},MOVIES_TMDB_READ_TOKEN:'test-token',MOVIES_BUCKET:{
    get:async()=>({size:content.length,httpEtag:'"v'+version+'"',text:async()=>content}),
    put:async(_key,value,opts)=>{if(opts.onlyIf.get('If-Match')!=='"v'+version+'"')return null;content=value;version++;return {};}
  }};
  const manage='https://aapopihkala.fi/current/movies/manage/api/library';
  const pub='https://aapopihkala.fi/api/current/movies';
  const deny=async()=>false,allow=async()=>true;
  const fetcher=async(input:string,init:RequestInit)=>{
    const u=new URL(input);expect(u.hostname).toBe('api.themoviedb.org');expect(u.searchParams.get('external_source')).toBe('imdb_id');
    expect(new Headers(init.headers).get('Authorization')).toBe('Bearer test-token');
    const id=u.pathname.split('/').at(-1)!;calls.push(id);
    return id==='tt91000003'?new Response('',{status:429}):Response.json({movie_results:id==='tt91000001'?[{poster_path:'/TestPoster123.jpg'}]:[],tv_results:[]});
  };
  const post=(ids:string[])=>new Request(manage,{method:'POST',headers:{Origin:'https://aapopihkala.fi','Content-Type':'application/json'},body:JSON.stringify({revision:'"v'+version+'"',action:'lookup-posters',ids})});
  expect(await handleMoviesRequest(post(['tt91000001']),env,deny,fetcher).then(r=>r.status)).toBe(404);
  expect(await handleMoviesRequest(post(['tt99999999']),env,allow,fetcher).then(r=>r.status)).toBe(400);
  expect(calls).toHaveLength(0);
  const oldPoster=initial.movies[0].poster;
  const res=await handleMoviesRequest(post(['tt18270542',...rows.map(m=>m.id)]),env,allow,fetcher);
  expect(res.status).toBe(200);
  const data=await res.json() as {catalog:Catalog;posterLookup:{checked:number;found:number;notFound:number;retry:number}};
  expect(data.posterLookup).toEqual({checked:2,found:1,notFound:1,retry:1});
  expect(calls.sort()).toEqual(rows.map(m=>m.id).sort());
  expect(data.catalog.movies.find(m=>m.id==='tt18270542')!.poster).toBe(oldPoster);
  const result=(id:string)=>data.catalog.movies.find(m=>m.id===id)!;
  expect(result('tt91000001').poster).toBe('https://image.tmdb.org/t/p/w500/TestPoster123.jpg');
  expect(result('tt91000001').status).toBe('library');
  expect(needsPosterLookup(result('tt91000002'))).toBe(false);
  expect(needsPosterLookup(result('tt91000003'))).toBe(true);
  calls=[];
  await handleMoviesRequest(post(['tt91000001','tt91000002']),env,allow,fetcher);
  expect(calls).toHaveLength(0);
  expect(cleanPoster('https://image.tmdb.org/t/p/w500/TestPoster123.jpg?tracking=bad')).toBeNull();
  expect(cleanPoster('https://evil.example/t/p/w500/TestPoster123.jpg')).toBeNull();
  const publicData=await handleMoviesRequest(new Request(pub),env,deny,fetcher).then(r=>r.json());
  expect(publicData).not.toHaveProperty('posterLookupEnabled');expect(publicData.movies).toHaveLength(15);
  expect(publicData.movies[0]).not.toHaveProperty('posterCheckedAt');
});

test('visible missing posters are fetched automatically and the saved image appears',async({page})=>{
  const id='tt91000001',poster='https://image.tmdb.org/t/p/w500/TestPoster123.jpg';
  let catalog=mergeImport(initialCatalog(),[{id,title:'New title',year:2000,type:'Movie'}],'library')!;
  let lookups=0;
  await page.route('https://images.justwatch.com/**',route=>route.fulfill({status:200,contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="592" height="841"><rect width="100%" height="100%"/></svg>'}));
  await page.route('https://image.tmdb.org/**',route=>route.fulfill({status:200,contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750"><rect width="100%" height="100%"/></svg>'}));
  await page.route('**/current/movies/manage/api/library',async route=>{
    if(route.request().method()==='POST'){
      const change=route.request().postDataJSON();expect(change.action).toBe('lookup-posters');expect(change.ids).toEqual([id]);lookups++;
      catalog={version:1,movies:catalog.movies.map(m=>m.id===id?{...m,poster}:m)};
      await route.fulfill({json:{catalog,revision:'"v2"',posterLookupEnabled:true,posterLookup:{checked:1,found:1,notFound:0,retry:0}}});return;
    }
    await route.fulfill({json:{catalog,revision:'"v1"',posterLookupEnabled:true}});
  });
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await expect(page.locator('#movie-count')).toContainText('15 movies');
  await page.getByRole('button',{name:'Watchlist',exact:true}).click();
  await expect(page.locator('.artwork img')).toHaveAttribute('src',poster);
  expect(lookups).toBe(1);
  await expect(page.locator('#poster-sync-status')).toContainText('16 of 16 titles have posters');
});

test('discovery origin is explicit, persistent and never exposed publicly',()=>{
  const existing=initialCatalog();
  const id=existing.movies[0].id;
  const newId='tt91812345';
  const base=setMovieStatus(existing,id,'watched')!;
  const oldPoster=base.movies.find(m=>m.id===id)!.poster;
  const merged=mergeImport(base,[{id,title:'Existing title'},{id:newId,title:'New discovery',year:2000}],'discovery')!;
  const old=merged.movies.find(m=>m.id===id)!;
  const added=merged.movies.find(m=>m.id===newId)!;
  expect(old.status).toBe('watched');expect(old.poster).toBe(oldPoster);
  expect(added.status).toBe('suggested');expect(added.origin).toBe('discovery');
  expect(cleanMovie(added,added.status,true)?.origin).toBe('discovery');
  expect(cleanMovie(added)?.origin).toBeUndefined();
  const ordinary=mergeImport(merged,[{id:newId,title:'New discovery'}],'library')!;
  expect(ordinary.movies.find(m=>m.id===newId)?.origin).toBe('discovery');
  const shortlisted=setMovieStatus(merged,newId,'shortlist')!;
  expect(publicShortlist(shortlisted).find(m=>m.id===newId)).not.toHaveProperty('origin');
});

test('Suggestions keeps a dedicated clean layout and Watchlist retains its filters',async({page})=>{
  const catalog:Catalog={version:1,movies:[
    {id:'tt91001001',title:'Watchlist film',year:2001,rating:9,runtime:90,type:'Movie',genres:'Comedy',poster:null,status:'suggested'},
    {id:'tt91001002',title:'Discovery film',year:2002,rating:7,runtime:100,type:'Movie',genres:'Drama',poster:null,status:'suggested',origin:'discovery'},
  ]};
  await page.route('**/current/movies/manage/api/library',route=>route.fulfill({json:{catalog,revision:'"version"'}}));
  await page.setViewportSize({width:390,height:844});
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await expect(page.locator('[data-recommendation-group="discovery"] h2')).toBeVisible();
  await expect(page.getByRole('heading',{name:/Top Picks from Your Watchlist/})).toBeVisible();
  const order=()=>page.locator('#movie-grid > li').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-recommendation-group')||el.getAttribute('data-id')));
  expect(await order()).toEqual(['tt91001001','discovery','tt91001002']);
  await expect(page.locator('#movie-filters')).toBeHidden();
  await expect(page.getByRole('searchbox',{name:'Search movies'})).toBeHidden();
  await expect(page.locator('.control-tabs button')).toHaveText(['Suggestions','Watchlist','Shortlist','♡ Gizmo']);
  expect(new Set(await page.locator('.control-tabs button').evaluateAll(nodes=>nodes.map(el=>Math.round(el.getBoundingClientRect().top)))).size).toBe(1);
  expect(await order()).toEqual(['tt91001001','discovery','tt91001002']);
  await expect(page.getByRole('button',{name:'Add Discovery film to shortlist'})).toBeVisible();
  await expect(page.getByRole('heading',{name:/Top Picks from Your Watchlist/})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('button',{name:'Watchlist',exact:true}).click();
  await expect(page.locator('[data-recommendation-group="discovery"] h2')).toHaveCount(0);
  await expect(page.getByRole('searchbox',{name:'Search movies'})).toBeVisible();
  await openFilters(page);
  await expect(page.getByRole('combobox',{name:'Genre',exact:true})).toBeVisible();
  await page.getByRole('combobox',{name:'Genre',exact:true}).selectOption('Drama');
  await expect(page.locator('#movie-grid > li[data-id]')).toHaveCount(0);
  await page.getByRole('combobox',{name:'Genre',exact:true}).selectOption('Comedy');
  await page.getByRole('combobox',{name:'Maximum runtime'}).selectOption('90');
  await expect(page.locator('#movie-grid > li[data-id]')).toHaveCount(1);
  // First outside click only dismisses Filters; the second changes the tab.
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await expect(page.locator('#movie-filters')).not.toHaveAttribute('open','');
  await expect(page.getByRole('button',{name:'Watchlist',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  expect(await order()).toEqual(['tt91001001','discovery','tt91001002']);
});

test('IMDb queue persists separately from owner choices, validates transitions, and is private',async()=>{
  const id='tt91001002';
  let catalog=mergeImport(initialCatalog(),[{id,title:'New discovery'}],'discovery')!;
  expect(setImdbWatchlist(catalog,catalog.movies[0].id,'queue')).toBeNull();
  expect(setImdbWatchlist(catalog,id,'confirm')).toBeNull();
  const queued=setImdbWatchlist(catalog,id,'queue')!;
  expect(queued.movies.find(m=>m.id===id)).toMatchObject({status:'suggested',imdbWatchlist:'queued'});
  expect(cleanMovie(queued.movies.find(m=>m.id===id),'suggested',true)?.imdbWatchlist).toBe('queued');
  expect(cleanMovie(queued.movies.find(m=>m.id===id))?.imdbWatchlist).toBeUndefined();
  expect(mergeImport(queued,[{id,title:'New discovery'}],'discovery')!.movies.find(m=>m.id===id)?.imdbWatchlist).toBe('queued');
  const shortlisted=setMovieStatus(queued,id,'shortlist')!;
  expect(publicShortlist(shortlisted).find(m=>m.id===id)).not.toHaveProperty('imdbWatchlist');
  expect(setImdbWatchlist(shortlisted,id,'cancel')!.movies.find(m=>m.id===id)?.imdbWatchlist).toBeUndefined();
  let content=JSON.stringify(shortlisted),version=1;
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('private')},MOVIES_BUCKET:{
    get:async()=>({size:content.length,httpEtag:'"v'+version+'"',text:async()=>content}),
    put:async(_key,value,opts)=>{if(opts.onlyIf.get('If-Match')!=='"v'+version+'"')return null;content=value;version++;return {};}
  }};
  const manage='https://aapopihkala.fi/current/movies/manage/api/library';
  const post=()=>new Request(manage,{method:'POST',headers:{Origin:'https://aapopihkala.fi','Content-Type':'application/json'},body:JSON.stringify({revision:'"v1"',action:'imdb-watchlist',id,command:'confirm'})});
  expect(await handleMoviesRequest(post(),env,async()=>false).then(r=>r.status)).toBe(404);
  const saved=await handleMoviesRequest(post(),env,async()=>true);
  expect(saved.status).toBe(200);
  catalog=(await saved.json()).catalog;
  expect(catalog.movies.find(m=>m.id===id)).toMatchObject({status:'shortlist',imdbWatchlist:'saved'});
  expect(setImdbWatchlist(catalog,id,'queue')).toBeNull();
  expect(await handleMoviesRequest(post(),env,async()=>true).then(r=>r.status)).toBe(409);
  expect(publicShortlist(catalog).find(m=>m.id===id)).not.toHaveProperty('imdbWatchlist');
});

test('owner can queue, cancel and confirm IMDb discoveries without changing shortlist',async({page})=>{
  const id='tt91001002';
  let catalog=mergeImport(initialCatalog(),[{id,title:'New discovery',year:2002,type:'Movie'}],'discovery')!;
  await page.route('**/current/movies/manage/api/library',async route=>{
    if(route.request().method()==='POST'){
      const change=route.request().postDataJSON();expect(change.action).toBe('imdb-watchlist');
      catalog=setImdbWatchlist(catalog,change.id,change.command)!;
    }
    await route.fulfill({json:{catalog,revision:'"version"'}});
  });
  await page.setViewportSize({width:390,height:844});
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await page.getByRole('button',{name:'Queue New discovery for IMDb Watchlist'}).click();
  await openOptions(page);await expect(page.getByRole('button',{name:'IMDb Queue (1)',exact:true})).toBeVisible();
  await expect(page.locator('#movies-notice')).toHaveText('Queued for IMDb. Not added yet.');
  await openOptions(page);await page.getByRole('button',{name:'IMDb Queue (1)',exact:true}).click();
  await expect(page.locator('#movie-grid > li[data-id]')).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('button',{name:'Cancel IMDb Watchlist request for New discovery'}).click();
  await openOptions(page);await expect(page.getByRole('button',{name:'IMDb Queue (0)',exact:true})).toBeVisible();
  await page.locator('#movies-utility > summary').click();
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await page.getByRole('button',{name:'Queue New discovery for IMDb Watchlist'}).click();
  await openOptions(page);await expect(page.getByRole('button',{name:'IMDb Queue (1)',exact:true})).toBeVisible();
  await page.reload();
  await openOptions(page);await page.getByRole('button',{name:'IMDb Queue (1)',exact:true}).click();
  page.once('dialog',dialog=>dialog.accept());
  await page.getByRole('button',{name:'Confirm New discovery was saved on IMDb'}).click();
  await openOptions(page);await expect(page.getByRole('button',{name:'IMDb Queue (0)',exact:true})).toBeVisible();
  await page.locator('#movies-utility > summary').click();
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await expect(page.getByRole('img',{name:'On IMDb Watchlist: New discovery',exact:true})).toBeVisible();
  expect(publicShortlist(catalog)).toHaveLength(15);
});

test('Movies entry opens private management directly, with public shortlist on its own URL',async({page})=>{
  await page.route('**/current/movies/manage/api/library',route=>route.fulfill({json:{catalog:initialCatalog(),revision:'"version"'}}));
  await page.goto('/current/movies/');
  await expect(page).toHaveURL(/\/current\/movies\/manage\/$/);
  await expect(page.getByRole('button',{name:'Suggestions',exact:true})).toBeVisible();
  await openOptions(page);await expect(page.getByRole('link',{name:'Public shortlist'})).toHaveAttribute('href','/current/movies/shortlist/');
});
test('Two labeled corner bookmarks replace bulky card actions and poster editor',async({page})=>{
  const catalog=mergeImport(initialCatalog(),[{id:'tt91001002',title:'Discovery film',year:2002,type:'Movie'}],'discovery')!;
  await page.route('**/current/movies/manage/api/library',route=>route.fulfill({json:{catalog,revision:'"version"'}}));
  await page.setViewportSize({width:390,height:844});
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  const card=page.locator('li[data-id="tt91001002"]');
  const imdb=card.getByRole('button',{name:'Queue Discovery film for IMDb Watchlist'});
  const list=card.getByRole('button',{name:'Add Discovery film to shortlist'});
  await expect(imdb).toBeVisible();await expect(list).toBeVisible();
  const a=await imdb.boundingBox(),b=await list.boundingBox();
  expect(a).not.toBeNull();expect(b).not.toBeNull();
  expect(a!.x+a!.width).toBeLessThan(b!.x+1);expect(Math.abs(a!.y-b!.y)).toBeLessThan(2);
  expect(a!.width).toBeLessThanOrEqual(36);expect(b!.width).toBeLessThanOrEqual(36);
  await expect(card.getByRole('button',{name:'Edit poster for Discovery film'})).toHaveCount(0);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(card.locator('.card-menu summary')).toHaveText('ⓘ');
  await expect(card.getByRole('button',{name:'Dismiss Discovery film'})).toBeVisible();
  await expect(card.getByRole('button',{name:'Mark Discovery film watched'})).toBeVisible();
  await expect(card.getByRole('button',{name:'Mark Discovery film watched'}).locator('svg')).toHaveCount(1);
  await expect(card.getByRole('button',{name:'Mark Discovery film watched'})).not.toHaveText('✓');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('Newest discoveries page independently with five desktop cards and six mobile cards',async({page})=>{
  const rows=Array.from({length:9},(_,i)=>({id:'tt9100200'+i,title:'Discovery '+i,year:2000,rating:9-i/10,type:'Movie',runtime:100}));
  let catalog=mergeImport(initialCatalog(),rows,'discovery')!;
  catalog=mergeImport(catalog,[{id:'tt91003001',title:'Watchlist suggestion',rating:10}],'suggested')!;
  // Reimport and move a prior discovery away and back without changing its discovery order.
  catalog=setMovieStatus(catalog,rows[0].id,'shortlist')!;
  catalog=setMovieStatus(catalog,rows[0].id,'suggested')!;
  catalog=mergeImport(catalog,[rows[0]],'discovery')!;
  expect(newestDiscoveries(catalog.movies).map(m=>m.id)).toEqual(rows.map(m=>m.id).reverse());
  expect(cleanMovie(catalog.movies.find(m=>m.id===rows[0].id),'suggested',true)?.discoveryOrder).toBeDefined();
  await page.route('**/current/movies/manage/api/library',route=>route.fulfill({json:{catalog,revision:'"version"'}}));
  await page.setViewportSize({width:390,height:844});
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  const picks=page.locator('li[data-origin="discovery"]');
  const ids=()=>picks.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')));
  await expect(picks).toHaveCount(6);
  expect(await ids()).toEqual(rows.map(m=>m.id).reverse().slice(0,6));
  await expect(page.locator('#movie-filters')).toBeHidden();
  expect(await ids()).toEqual(rows.map(m=>m.id).reverse().slice(0,6));
  await expect(page.getByRole('heading',{name:/Top Picks from Your Watchlist/})).toBeVisible();
  await expectCenteredArrow(page.getByRole('button',{name:'Next Top Picks',exact:true}),32,32,20);
  await page.getByRole('button',{name:'Next Top Picks',exact:true}).click();
  await expect(picks).toHaveCount(3);
  expect(await ids()).toEqual(rows.map(m=>m.id).reverse().slice(6));
  await expectCenteredArrow(page.getByRole('button',{name:'Previous Top Picks',exact:true}),32,32,20);
  await page.getByRole('button',{name:'Previous Top Picks',exact:true}).click();
  await expect(picks).toHaveCount(6);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.setViewportSize({width:1600,height:1000});
  await expect(picks).toHaveCount(5);
  const first=await ids();
  expect(first).toEqual(rows.map(m=>m.id).reverse().slice(0,5));
  const tops=await picks.evaluateAll(nodes=>nodes.map(el=>Math.round(el.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(1);
  const watchIds=()=>page.locator('li[data-recommendation-row="watchlist"]').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')));
  const before=await watchIds();
  await page.getByRole('button',{name:'Next Top Picks',exact:true}).click();
  await expect(picks).toHaveCount(4);
  expect(await ids()).toEqual(rows.map(m=>m.id).reverse().slice(5));
  expect(await watchIds()).toEqual(before);
  await expect(page.getByRole('button',{name:'Next Top Picks',exact:true})).toHaveCount(0);
  await page.getByRole('button',{name:'Previous Top Picks',exact:true}).click();
  expect(await ids()).toEqual(first);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(1600);
});

test('Watchlist picks draw a paged roster from the entire eligible movie library and refresh without repeats',async({page})=>{
  const movies:Movie[]=Array.from({length:42},(_,i)=>({
    id:'tt'+String(91100000+i),title:'Eligible '+i,year:2000,rating:7.8,runtime:95,type:'Movie',genres:['Comedy','Animation','Mystery','Drama'][i%4],poster:null,
    status:i===0?'suggested':'library'
  }));
  const invalid:Movie[]=[
    {...movies[0],id:'tt91200001',title:'Watched title',status:'watched'},
    {...movies[0],id:'tt91200002',title:'Dismissed title',status:'dismissed'},
    {...movies[0],id:'tt91200003',title:'Shortlisted title',status:'shortlist'},
    {...movies[0],id:'tt91200004',title:'Show',type:'TV Series',status:'library'},
    {...movies[0],id:'tt91200005',title:'Outside discovery',origin:'discovery',status:'suggested'}
  ];
  const catalog:Catalog={version:1,movies:[...movies,...invalid]};let writes=0;
  await page.route('**/current/movies/manage/api/library',route=>{if(route.request().method()==='POST')writes++;return route.fulfill({json:{catalog,revision:'"version"'}});});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  const picks=page.locator('li[data-recommendation-row="watchlist"]');
  const ids=()=>picks.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')));
  await expect(picks).toHaveCount(6);
  await expect(page.getByRole('heading',{name:/Top Picks from Your Watchlist/})).toBeVisible();
  const first=await ids();expect(first.every(id=>movies.some(m=>m.id===id))).toBe(true);
  expect(first.some(id=>id!==movies[0].id)).toBe(true);
  await expect(picks.first().getByRole('button',{name:/Dismiss/})).toBeVisible();
  expect(new Set(first).size).toBe(6);
  await expect(page.locator('#movie-filters')).toBeHidden();
  expect(await ids()).toEqual(first);
  await page.getByRole('button',{name:'Next Top Picks from Your Watchlist',exact:true}).click();
  await expect(picks).toHaveCount(6);
  expect((await ids()).every(id=>!first.includes(id))).toBe(true);
  await page.getByRole('button',{name:'Previous Top Picks from Your Watchlist',exact:true}).click();
  expect(await ids()).toEqual(first);
  await page.reload();
  await expect(page.getByRole('button',{name:'Suggestions',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(picks).toHaveCount(6);
  const second=await ids();expect(second.every(id=>!first.includes(id))).toBe(true);
  await expect(page.getByRole('button',{name:'Show more',exact:true})).toBeHidden();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  expect(writes).toBe(0);
});

test('Recommendation arrows slide only the chosen row for 280 ms and respect reduced motion',async({page})=>{
  const movies:Movie[]=Array.from({length:36},(_,i)=>({
    id:'tt'+String(97100000+i),title:'Eligible '+i,year:2000,rating:7.8,runtime:95,type:'Movie',genres:'Comedy',poster:null,status:'library'
  }));
  const discoveries:Movie[]=Array.from({length:12},(_,i)=>({
    id:'tt'+String(97200000+i),title:'Discovery '+i,year:2000,rating:7.2,runtime:100,type:'Movie',genres:'Drama',poster:null,status:'suggested',origin:'discovery'
  }));
  const catalog:Catalog={version:1,movies:[...movies,...discoveries]};
  let writes=0;
  await page.route('**/current/movies/manage/api/library',route=>{
    if(route.request().method()==='POST')writes++;
    return route.fulfill({json:{catalog,revision:'"version"'}});
  });
  await page.route('**/current/movies/manage/api/gizmo',route=>route.fulfill({json:{catalog:initialGizmo(),revision:'gizmo'}}));
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1360,height:936});
  await page.goto('/current/movies/manage/');
  const grid=page.locator('#movie-grid');
  const group=(key:string)=>grid.locator(':scope > li[data-recommendation-row="'+key+'"]');
  const ids=(key:string)=>group(key).evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')));
  const geometry=()=>page.evaluate(()=>{
    const rect=(selector:string)=>document.querySelector<HTMLElement>(selector)!.getBoundingClientRect();
    const card=rect('#movie-grid>li[data-recommendation-row="watchlist"]'),title=rect('#movie-view-title'),nav=rect('.control-tabs');
    return [card.x,card.y,card.width,card.height,title.x,title.y,nav.x,nav.y];
  });
  const observeSlide=()=>grid.evaluate(element=>{
    const grid=element as HTMLElement;
    delete grid.dataset.motionProof;
    const observer=new MutationObserver(()=>{
      const clips=[...grid.querySelectorAll<HTMLElement>(':scope > .recommendation-motion-overlay')];
      if(!clips.length)return;
      const animations=clips.flatMap(clip=>Array.from(clip.querySelectorAll('.recommendation-motion-track')).flatMap(track=>track.getAnimations()));
      if(!animations.length)return;
      const proof={
        groups:clips.map(clip=>clip.dataset.motionGroup),
        clipCount:clips.length,
        clipped:clips.every(clip=>getComputedStyle(clip).overflow==='hidden'&&clip.inert&&clip.getAttribute('aria-hidden')==='true'),
        durations:animations.map(a=>a.effect?.getTiming().duration),
        outgoing:(animations[0].effect as KeyframeEffect).getKeyframes().map(f=>String(f.transform)),
        incoming:(animations[1].effect as KeyframeEffect).getKeyframes().map(f=>String(f.transform)),
        duplicateMovies:clips.some(clip=>!!clip.querySelector('[data-id],[data-gizmo-id],[data-recommendation-row]')),
        arrows:clips.some(clip=>!!clip.querySelector('.recommendation-arrow'))
      };
      grid.dataset.motionProof=JSON.stringify(proof);
      observer.disconnect();
    });
    observer.observe(grid,{childList:true});
  });
  type Proof={groups:string[];clipCount:number;clipped:boolean;durations:number[];outgoing:string[];incoming:string[];duplicateMovies:boolean;arrows:boolean};
  const getProof=async():Promise<Proof>=>{
    await expect(grid).toHaveAttribute('data-motion-proof',/.+/);
    return JSON.parse((await grid.getAttribute('data-motion-proof'))!);
  };
  const next=page.getByRole('button',{name:'Next Top Picks from Your Watchlist',exact:true});
  const prev=page.getByRole('button',{name:'Previous Top Picks from Your Watchlist',exact:true});
  const clip=grid.locator('.recommendation-motion-overlay');
  for(const viewport of [{width:1360,height:936,columns:5,rows:1},{width:390,height:844,columns:6,rows:3}]){
    await page.setViewportSize({width:viewport.width,height:viewport.height});
    await expect(group('watchlist')).toHaveCount(viewport.columns);
    const first=await ids('watchlist'),other=await ids('discovery'),before=await geometry();
    await observeSlide();await next.click();
    const forward=await getProof();
    expect(forward.clipCount).toBe(viewport.rows);expect(forward.groups.every(g=>g==='watchlist')).toBe(true);
    expect(forward.clipped).toBe(true);expect(forward.duplicateMovies).toBe(false);expect(forward.arrows).toBe(false);
    expect(forward.durations).toHaveLength(viewport.rows*2);expect(forward.durations.every(d=>d===280)).toBe(true);
    expect(forward.outgoing[1]).toMatch(/translateX\(-/);expect(forward.incoming[0]).toMatch(/translateX\([1-9]/);
    await expect(clip).toHaveCount(0);await expect(grid.locator('[data-recommendation-motion-hidden]')).toHaveCount(0);
    expect((await ids('watchlist')).every(id=>!first.includes(id))).toBe(true);
    expect(await ids('discovery')).toEqual(other);expect(await geometry()).toEqual(before);
    await observeSlide();await prev.click();
    const reverse=await getProof();
    expect(reverse.outgoing[1]).toMatch(/translateX\([1-9]/);expect(reverse.incoming[0]).toMatch(/translateX\(-/);
    await expect(clip).toHaveCount(0);expect(await ids('watchlist')).toEqual(first);
    expect(await ids('discovery')).toEqual(other);expect(await geometry()).toEqual(before);
    // A real tab change during or after a slide always cleans up temporary visuals.
    await next.click();await page.getByRole('button',{name:'Watchlist',exact:true}).click();
    await expect(clip).toHaveCount(0);await expect(grid.locator('[data-recommendation-motion-hidden]')).toHaveCount(0);
    await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  const before=await ids('watchlist');
  await next.click();
  await expect(clip).toHaveCount(0);expect((await ids('watchlist')).every(id=>!before.includes(id))).toBe(true);
  await prev.click();expect(await ids('watchlist')).toEqual(before);
  expect(writes).toBe(0);
});

test('Stable five-column desktop and mobile geometry across every main Movies view',async({page})=>{
  const catalog=initialCatalog();
  const added:Movie[]=Array.from({length:24},(_,i)=>({id:'tt'+String(98100000+i),title:['Hiroshima Mon Amour','Death Becomes Her','A Nightmare on Elm Street 3: Dream Warriors','The Extraordinary Adventures of Adèle Blanc-Sec'][i%4]+' '+i,year:2000,rating:7,runtime:95,type:i%3?'Movie':'TV Movie',genres:'Adventure',poster:null,status:'library'}));
  catalog.movies.push(...added);
  let writes=0;
  await page.route('**/current/movies/manage/api/library',route=>{if(route.request().method()==='POST')writes++;return route.fulfill({json:{catalog,revision:'"version"'}});});
  const gizmoCatalog=mergeGizmo(initialGizmo(),Array.from({length:15},(_,i)=>gizmoFixture(i)))!;
  await page.route('**/current/movies/manage/api/gizmo',route=>route.fulfill({json:{catalog:gizmoCatalog,revision:'gizmo'}}));
  // 2048x1149 physical screenshot, ~1.82 device/zoom factor and browser chrome:
  // 1120x465 CSS viewport, not a roomy desktop simulator.
  await page.setViewportSize({width:1120,height:465});
  await page.goto('/current/movies/manage/');
  const watch=page.locator('li[data-recommendation-row="watchlist"]'),short=page.locator('li[data-recommendation-row="shortlist"]');
  await expect(watch.first()).toBeVisible();await expect(short.first()).toBeVisible();
  // Owner explicitly chose five large cards even on short screens.
  const size=await watch.count();expect(size).toBe(5);
  expect(await short.count()).toBe(Math.min(size,15));
  await expect(page.locator('.cinema')).toHaveAttribute('data-header-preview','a');
  await expect(page.locator('#movie-grid')).toHaveCSS('grid-template-columns',/^(\S+\s+){4}\S+$/);
  const ids=(loc:typeof short)=>loc.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')));
  const first=await ids(short),watchFirst=await ids(watch);
  expect(first.every(id=>catalog.movies.some(m=>m.id===id&&m.status==='shortlist'))).toBe(true);
  const proof=await page.evaluate(()=>{
    const grid=document.querySelector<HTMLElement>('#movie-grid')!;
    const cards=[...grid.querySelectorAll<HTMLElement>('[data-recommendation-row="watchlist"]')];
    const g=grid.getBoundingClientRect();
    const images=cards.map(c=>c.querySelector<HTMLElement>('.artwork')!.getBoundingClientRect());
    return {left:g.left,right:g.right,viewWidth:innerWidth,bottom:Math.max(...cards.map(c=>c.getBoundingClientRect().bottom)),ratios:images.map(b=>b.width/b.height),posterHeight:Math.min(...images.map(b=>b.height)),infoHeight:Math.max(...cards.map(c=>c.querySelector<HTMLElement>('.film-info')!.getBoundingClientRect().height)),titles:cards.map(c=>c.querySelector<HTMLElement>('.film-info h2')!.scrollHeight),viewHeight:innerHeight};
  });
  expect(proof.left).toBeLessThan(50);
  // The stable scrollbar gutter reserves up to 15px without shifting the left edge.
  expect(Math.abs(proof.viewWidth-proof.right-proof.left)).toBeLessThanOrEqual(16);
  // Preserve complete portrait cards; scrolling is preferable to shrinking them.
  for(const ratio of proof.ratios)expect(ratio).toBeCloseTo(592/841,2);
  expect(proof.posterHeight).toBeGreaterThan(220);
  // One title line and one metadata line, also for TV movies (entry type on the metadata line).
  expect(proof.infoHeight).toBeLessThan(62);
  expect(await watch.first().locator('.artwork').evaluate(el=>getComputedStyle(el).maxHeight)).toBe('none');
  await expectCenteredArrow(page.getByRole('button',{name:'Next Top Picks from Your Watchlist',exact:true}),42,58,24);
  await page.screenshot({path:'test-results/movies-1120x465.png'});
  // Every re-render keeps the same width-based five columns.
  // A line that appears and then disappears above the grid must not leave small cards behind.
  await page.evaluate(()=>{const n=document.querySelector<HTMLElement>('#movies-notice')!;n.textContent='Looking up posters…';n.style.minHeight='40px';});
  await page.waitForTimeout(300);
  await page.evaluate(()=>{const n=document.querySelector<HTMLElement>('#movies-notice')!;n.textContent='';n.style.minHeight='';});
  await page.waitForTimeout(300);
  expect(await watch.count()).toBe(size);
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  expect(await watch.count()).toBe(size);
  await page.getByRole('button',{name:'Next Shortlist',exact:true}).click();
  expect((await ids(short)).every(id=>!first.includes(id))).toBe(true);expect(await ids(watch)).toEqual(watchFirst);
  await expectCenteredArrow(page.getByRole('button',{name:'Previous Shortlist',exact:true}),42,58,24);
  await page.getByRole('button',{name:'Previous Shortlist',exact:true}).click();
  expect(await ids(short)).toEqual(first);
  // The Gizmo list follows the same rule: its first row of full posters fits the first screen.
  await page.getByRole('button',{name:'♡ Gizmo',exact:true}).click();
  const gizmoGrid=page.locator('#movie-grid');
  await expect(gizmoGrid).toHaveCSS('grid-template-columns',/^(\S+\s+){4}\S+$/);
  await expect(gizmoGrid.locator('.gizmo-card').first()).toBeVisible();
  // The compact card hides only the chip line, never the Gizmo Watched action.
  await expect(gizmoGrid.locator('.gizmo-card .gizmo-watched').first()).toBeVisible();
  const gizmoProof=await page.evaluate(()=>{
    const items=[...document.querySelectorAll<HTMLElement>('#movie-grid > li.gizmo-card')];
    const top=items[0].getBoundingClientRect().top;
    const row=items.filter(n=>Math.abs(n.getBoundingClientRect().top-top)<2);
    const art=row.map(n=>n.querySelector<HTMLElement>('.artwork')!.getBoundingClientRect());
    return {count:row.length,bottom:Math.max(...row.map(n=>n.getBoundingClientRect().bottom)),ratios:art.map(b=>b.width/b.height),posterHeight:Math.min(...art.map(b=>b.height)),viewHeight:innerHeight};
  });
  expect(gizmoProof.count).toBe(5);
  for(const ratio of gizmoProof.ratios)expect(ratio).toBeCloseTo(592/841,2);
  expect(gizmoProof.posterHeight).toBeGreaterThan(180);
  await page.screenshot({path:'test-results/movies-gizmo-1120x465.png'});
  for(const tab of ['Watchlist','Shortlist']){
    await page.getByRole('button',{name:tab,exact:true}).click();
    await expect(gizmoGrid).toHaveCSS('grid-template-columns',/^(\S+\s+){4}\S+$/);
    await expect(gizmoGrid.locator('li .film').first()).toBeVisible();
    const listProof=await page.evaluate(()=>{
      const items=[...document.querySelectorAll<HTMLElement>('#movie-grid > li')].filter(n=>n.querySelector('.film'));
      const top=items[0].getBoundingClientRect().top;
      const row=items.filter(n=>Math.abs(n.getBoundingClientRect().top-top)<2);
      const art=row.map(n=>n.querySelector<HTMLElement>('.artwork')!.getBoundingClientRect());
      return {bottom:Math.max(...row.map(n=>n.getBoundingClientRect().bottom)),ratios:art.map(b=>b.width/b.height),posterHeight:Math.min(...art.map(b=>b.height)),viewHeight:innerHeight};
    });
    expect(listProof.posterHeight).toBeCloseTo(proof.posterHeight,0);
    for(const ratio of listProof.ratios)expect(ratio).toBeCloseTo(592/841,2);
    expect(listProof.posterHeight).toBeGreaterThan(180);
  }
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await expect(gizmoGrid).toHaveCSS('grid-template-columns',/^(\S+\s+){4}\S+$/);
  await page.setViewportSize({width:1360,height:936});
  await expect(watch).toHaveCount(5);
  const art=(await watch.first().locator('.artwork').boundingBox())!;
  expect(art.width/art.height).toBeCloseTo(592/841,2);
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await expect(page.locator('#movie-grid>li[data-id]')).toHaveCount(15);
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  await expect(short).toHaveCount(5);
  // Geometry, subtitle type, and control availability must be independent of tab,
  // short viewport height, missing posters, and different title lengths.
  for(const viewport of [{width:1120,height:465},{width:1360,height:936},{width:360,height:800},{width:390,height:844},{width:430,height:900}]){
    await page.setViewportSize(viewport);
    const geometry=()=>page.evaluate(()=>{
      const bounds=(selector:string)=>document.querySelector<HTMLElement>(selector)!.getBoundingClientRect();
      const nav=bounds('.control-tabs'),title=bounds('#movie-view-title'),item=bounds('#movie-grid>li:has(.film)'),art=bounds('#movie-grid>li .artwork');
      const style=getComputedStyle(document.querySelector<HTMLElement>('#movie-view-title')!);
      return {navX:nav.x,navY:nav.y,titleX:title.x,titleY:title.y,cardY:item.y,cardWidth:item.width,cardHeight:item.height,posterWidth:art.width,posterHeight:art.height,font:style.fontSize,weight:style.fontWeight,columns:getComputedStyle(document.querySelector('#movie-grid')!).gridTemplateColumns.split(/\s+/).length};
    });
    let baseline:Awaited<ReturnType<typeof geometry>>|undefined;
    for(const tab of ['Suggestions','Watchlist','Shortlist','♡ Gizmo','Suggestions']){
      await page.getByRole('button',{name:tab,exact:true}).click();
      await expect(page.locator('#movie-grid>li:has(.film)').first()).toBeVisible();
      const current=await geometry();
      expect(current.columns).toBe(viewport.width>700?5:2);
      expect(current.posterWidth/current.posterHeight).toBeCloseTo(592/841,2);
      expect(current.posterWidth).toBeGreaterThan(viewport.width>700?180:140);
      if(baseline){
        for(const key of ['navX','navY','titleX','titleY','cardY','cardWidth','cardHeight','posterWidth','posterHeight'] as const)expect(Math.abs(current[key]-baseline[key]),viewport.width+' '+tab+' '+key).toBeLessThan(1);
        expect(current.font).toBe(baseline.font);expect(current.weight).toBe(baseline.weight);
      }else baseline=current;
      if(tab==='Suggestions')await expect(page.locator('#movie-search')).toBeHidden();
      else await expect(page.locator('#movie-search')).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    }
    await page.screenshot({path:'test-results/movies-stable-'+viewport.width+'x'+viewport.height+'.png'});
  }
  await page.getByRole('button',{name:'Shortlist',exact:true}).click();
  await page.locator('#movie-search').fill('title-that-does-not-exist');
  await expect(page.locator('#movie-grid>li:has(.film)')).toHaveCount(0);
  await expect(page.locator('#movie-search')).toBeVisible();
  await page.locator('#movie-search').clear();
  await expect(page.locator('#movie-grid>li:has(.film)')).toHaveCount(15);
  expect(writes).toBe(0);
});

const gizmoFixture=(i:number)=>({id:'tt'+String(93000000+i),title:'Gizmo film '+i,year:1990+i,rating:6+i/10,runtime:100,type:'Movie',genres:'Adventure, Comedy',gizmoOrigin:i%2?'watchlist':'discovery',source:'ai',categories:[GIZMO_CATEGORIES[i%GIZMO_CATEGORIES.length],GIZMO_CATEGORIES[(i+1)%GIZMO_CATEGORIES.length]],scores:{alignment:90,entertainment:80,story:85,rewatch:70,atmosphere:95},description:'An adventure begins.',why:'A funny high-stakes story.',similar:['Example adventure']});
test('Gizmo uses weighted compatibility and independent private storage and feedback',async()=>{
  const row=gizmoFixture(0),parsed=cleanGizmo(row)!;
  expect(parsed.compatibility).toBe(85);expect(parsed.feedback).toBe('none');expect(parsed.watched).toBe(false);
  expect(cleanGizmo({...row,scores:{...row.scores,alignment:120}})).toBeNull();
  const saved=changeGizmo(mergeGizmo(initialGizmo(),[row])!,row.id,'feedback','favorite')!;
  expect(mergeGizmo(saved,[row])!.movies[0].feedback).toBe('favorite');
  const records=new Map<string,{text:string;etag:string}>();let counter=0;
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('private')},MOVIES_BUCKET:{
    get:async(key)=>{const entry=records.get(key);return entry?{size:entry.text.length,httpEtag:entry.etag,text:async()=>entry.text}:null;},
    put:async(key,value,opts)=>{const old=records.get(key);if(old?opts.onlyIf.get('If-Match')!==old.etag:opts.onlyIf.get('If-None-Match')!=='*')return null;records.set(key,{text:value,etag:'"v'+(++counter)+'"'});return {};}
  }};
  const gp='https://aapopihkala.fi/current/movies/manage/api/gizmo',lp='https://aapopihkala.fi/current/movies/manage/api/library',pub='https://aapopihkala.fi/api/current/movies';
  const allow=async()=>true,deny=async()=>false;
  expect((await handleMoviesRequest(new Request(gp),env,deny)).status).toBe(404);
  const post=(path:string,body:unknown,origin='https://aapopihkala.fi')=>new Request(path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)});
  expect((await handleMoviesRequest(post(gp,{action:'import',revision:null,movies:[row]},'https://evil.example'),env,allow)).status).toBe(403);
  const response=await handleMoviesRequest(post(gp,{action:'import',revision:null,movies:[row,gizmoFixture(1)]}),env,allow);
  expect(response.status).toBe(200);
  const data=await response.json();expect(data.catalog.movies).toHaveLength(2);expect(records.has('library-v1.json')).toBe(false);
  expect((await handleMoviesRequest(post(gp,{action:'feedback',revision:null,id:row.id,field:'watched',value:true}),env,allow)).status).toBe(409);
  expect((await handleMoviesRequest(post(gp,{action:'feedback',revision:data.revision,id:row.id,field:'watchedLiked',value:true}),env,allow)).status).toBe(200);
  expect((await handleMoviesRequest(new Request(pub),env,deny).then(r=>r.json())).movies).toHaveLength(15);
  const added=await handleMoviesRequest(post(lp,{action:'gizmo-personal',revision:null,id:row.id,command:'queue'}),env,allow);
  expect(added.status).toBe(200);const personal=(await added.json()).catalog.movies.find((m:Movie)=>m.id===row.id);
  expect(personal).toMatchObject({status:'library',origin:'discovery',imdbWatchlist:'queued'});
  expect(personal).not.toHaveProperty('compatibility');
  expect((await handleMoviesRequest(new Request(pub),env,deny).then(r=>r.json())).movies).toHaveLength(15);
  expect((await handleMoviesRequest(new Request(gp),env,allow).then(r=>r.json())).catalog.movies[0]).toMatchObject({watched:true,feedback:'favorite'});
});
test('Gizmo rotates six picks and opens a compact, non-resizing genre and synopsis panel',async({page})=>{
  const rows=Array.from({length:15},(_,i)=>gizmoFixture(i));
  let g=mergeGizmo(initialGizmo(),rows)!;const personal=initialCatalog();
  let writes=0, personalWrites=0;
  await page.route('**/current/movies/manage/api/library',route=>{if(route.request().method()==='POST')personalWrites++;return route.fulfill({json:{catalog:personal,revision:'"version"'}});});
  await page.route('**/current/movies/manage/api/gizmo',route=>{
    if(route.request().method()==='POST'){
      const change=route.request().postDataJSON();expect(change.action).toBe('feedback');g=changeGizmo(g,change.id,change.field,change.value)!;writes++;
    }
    return route.fulfill({json:{catalog:g,revision:'"gizmo"'}});
  });
  await page.setViewportSize({width:390,height:844});await page.goto('/current/movies/manage/');
  await page.getByRole('button',{name:'Suggestions',exact:true}).click();
  const cards=page.locator('li[data-gizmo-id]');
  await expect(cards).toHaveCount(6);
  const ids=()=>cards.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-gizmo-id')));
  const first=await ids();
  await expect(page.locator('[data-recommendation-group]')).toHaveCount(4);
  expect(await page.locator('[data-recommendation-group]').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-recommendation-group')))).toEqual(['watchlist','discovery','shortlist','gizmo']);
  await page.getByRole('button',{name:'Next Gizmo',exact:true}).click();
  await expect(cards).toHaveCount(6);
  expect((await ids()).every(id=>!first.includes(id))).toBe(true);
  await page.getByRole('button',{name:'Previous Gizmo',exact:true}).click();
  expect(await ids()).toEqual(first);
  await page.reload();await expect(cards).toHaveCount(6);
  expect((await ids()).every(id=>!first.includes(id))).toBe(true);
  await page.getByRole('button',{name:'♡ Gizmo',exact:true}).click();
  await expect(page.getByRole('button',{name:'♡ Gizmo',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#movie-filters')).not.toHaveAttribute('open','');
  await expect(page.locator('.gizmo-score')).toHaveCount(0);
  await expect(cards.first().locator('.film-info .gizmo-chip')).toHaveCount(0);
  await expect(cards.first().locator('.gizmo-footer .gizmo-chip')).toHaveText('♡ Gizmo');
  await expect(cards.first().locator('.gizmo-footer .gizmo-chip')).toHaveAttribute('aria-pressed','false');
  await expect(cards.first().locator('.gizmo-footer .gizmo-remove')).toHaveText('×');
  await expect(cards.first().locator('.gizmo-footer summary')).toHaveText('ⓘ');
  await expect(cards.first().locator('.gizmo-footer summary')).toHaveAttribute('aria-label',/Movie information for/);
  await page.setViewportSize({width:360,height:670});
  const footerBoxes=await cards.first().locator('.gizmo-footer > *').evaluateAll(nodes=>nodes.map(el=>{const b=el.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height};}));
  expect(footerBoxes).toHaveLength(3);expect(footerBoxes.every(b=>b.w>=24&&b.h>=28)).toBe(true);
  expect(footerBoxes[0].x+footerBoxes[0].w).toBeLessThanOrEqual(footerBoxes[1].x+1);
  expect(footerBoxes[1].x+footerBoxes[1].w).toBeLessThanOrEqual(footerBoxes[2].x+1);
  const alignment=await cards.first().evaluate(el=>{
    const runtime=el.querySelector('.runtime')!.getBoundingClientRect(),meta=el.querySelector('.metadata')!.getBoundingClientRect(),x=el.querySelector('.gizmo-dismiss')!,b=x.getBoundingClientRect();
    return {space:b.top-meta.bottom,drawnCross:getComputedStyle(x,'::before').width,runtimeVisible:runtime.right<=meta.right};
  });
  expect(alignment.space).toBeGreaterThanOrEqual(0);
  expect(alignment.runtimeVisible).toBe(true);
  expect(alignment.drawnCross).toBe('13px');
  await page.setViewportSize({width:390,height:844});
  await openFilters(page);
  await expect(cards).toHaveCount(15);
  expect(await ids()).toEqual(rows.map(m=>m.id).reverse());
  await expect(page.locator('#gizmo-panel select')).toHaveCount(2);
  const category=GIZMO_CATEGORIES[0];
  await page.getByRole('combobox',{name:'Gizmo subcategory'}).selectOption(category);
  await expect(cards).toHaveCount(rows.filter(m=>m.categories.includes(category)).length);
  await page.getByRole('combobox',{name:'Gizmo subcategory'}).selectOption('');
  await page.locator('#movie-filters > summary').click();
  const firstHeight=(await cards.first().boundingBox())!.height;
  const secondHeight=(await cards.nth(1).boundingBox())!.height;
  await openActions(cards.first());
  const panel=cards.first().locator('.gizmo-card-panel');
  await expect(panel).toBeVisible();
  await expect(panel.locator('.gizmo-categories')).toHaveText('Adventure, Comedy');
  await expect(panel.locator('.gizmo-synopsis')).toHaveText('An adventure begins.');
  await expect(panel).not.toContainText('Why It Fits Gizmo');
  await expect(panel.locator('button,select')).toHaveCount(0);
  expect((await cards.first().boundingBox())!.height).toBeCloseTo(firstHeight,0);
  expect((await cards.nth(1).boundingBox())!.height).toBeCloseTo(secondHeight,0);
  expect(writes).toBe(0);expect(personalWrites).toBe(0);
  // One tap marks seen AND liked, with no change to the personal database.
  const liked=page.locator('li[data-gizmo-id="'+rows[14].id+'"]');
  await liked.getByRole('button',{name:'Gizmo Watched: Gizmo film 14',exact:true}).click();
  await expect(panel).toBeHidden();expect(writes).toBe(0);
  await liked.getByRole('button',{name:'Gizmo Watched: Gizmo film 14',exact:true}).click();
  await expect(page.locator('#movies-notice')).toHaveText('Gizmo saved.');
  await expect(page.locator('[data-recommendation-group="gizmo-watched"]')).toContainText('Gizmo Watched');
  await expect(liked.locator('.gizmo-chip')).toHaveText('♥ Gizmo');
  await expect(liked.locator('.gizmo-chip')).toHaveAttribute('aria-pressed','true');
  await expect(cards.last()).toHaveAttribute('data-gizmo-id',rows[14].id);
  expect(g.movies.find(m=>m.id===rows[14].id)).toMatchObject({watched:true,feedback:'favorite'});
  await page.reload();await page.getByRole('button',{name:'♡ Gizmo',exact:true}).click();
  await expect(liked.locator('.gizmo-chip')).toHaveText('♥ Gizmo');
  await expect(cards.last()).toHaveAttribute('data-gizmo-id',rows[14].id);
  const removed=page.locator('li[data-gizmo-id="'+rows[13].id+'"]');
  await removed.getByRole('button',{name:'Remove Gizmo film 13 from Gizmo'}).click();
  await expect(page.locator('#movies-notice')).toHaveText('Gizmo saved.');
  await expect(removed).toHaveCount(0);await expect(cards).toHaveCount(14);
  await openFilters(page);
  await page.getByRole('combobox',{name:'Gizmo feedback filter'}).selectOption('rejected');
  await expect(removed).toHaveCount(1);await page.locator('#movie-filters > summary').click();await removed.getByRole('button',{name:'Restore Gizmo film 13 to Gizmo'}).click();
  await expect(page.locator('#movies-notice')).toHaveText('Gizmo saved.');
  await expect(removed).toHaveCount(0);
  // Close the filter before applying another card action.
  await openFilters(page);
  await page.getByRole('combobox',{name:'Gizmo feedback filter'}).selectOption('');
  await expect(cards).toHaveCount(15);
  await page.locator('#movie-filters > summary').click();
  await liked.getByRole('button',{name:'Undo Gizmo Watched: Gizmo film 14'}).click();
  await expect(page.locator('#movies-notice')).toHaveText('Gizmo saved.');
  await expect(page.locator('[data-recommendation-group="gizmo-watched"]')).toHaveCount(0);
  expect(g.movies.find(m=>m.id===rows[14].id)).toMatchObject({watched:false,feedback:'none'});
  expect(writes).toBe(4);expect(personalWrites).toBe(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('shared Gizmo verifies a separate audience, gives only Gizmo feedback access and fails closed',async()=>{
  const guest='guest@example.com',owner='owner@example.com';
  expect(sharedGizmoClaimError({sub:'g',email:guest},guest,owner)).toBeNull();
  expect(sharedGizmoClaimError({sub:'o',email:owner},guest,owner)).toBeNull();
  expect(sharedGizmoClaimError({sub:'x',email:'other@example.com'},guest,owner)).not.toBeNull();
  expect(sharedGizmoClaimError({sub:'',email:guest},guest,owner)).not.toBeNull();
  expect(sharedGizmoClaimError({sub:'o',email:owner},undefined,owner)).not.toBeNull();
  const g=mergeGizmo(initialGizmo(),[gizmoFixture(0),gizmoFixture(1)])!;
  const records=new Map<string,{text:string;etag:string}>([['gizmo-v1.json',{text:JSON.stringify(g),etag:'"v1"'}]]);
  let writes=0,reads:string[]=[];
  const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('guest page')},MOVIES_BUCKET:{
    get:async(key)=>{reads.push(key);const e=records.get(key);return e?{size:e.text.length,httpEtag:e.etag,text:async()=>e.text}:null;},
    put:async(key,value,opts)=>{const prev=records.get(key);if(!prev||opts.onlyIf.get('If-Match')!==prev.etag)return null;writes++;records.set(key,{text:value,etag:'"v'+(writes+1)+'"'});return {};}
  }};
  const host='https://aapopihkala.fi',base=host+'/current/movies/gizmo',gp=base+'/api',personal=host+'/current/movies/manage/api/library',ownerGizmo=host+'/current/movies/manage/api/gizmo';
  const deny=async()=>false,allow=async()=>true;
  expect(isMoviesPath(new URL(gp).pathname)).toBe(true);
  expect(await verifySharedGizmo(new Request(gp),env)).toBe(false);
  expect(await verifySharedGizmo(new Request('https://worker.workers.dev/current/movies/gizmo/api'),{...env,GIZMO_GUEST_EMAIL:guest,CF_GIZMO_ACCESS_AUD:'guest-aud'})).toBe(false);
  expect((await handleMoviesRequest(new Request(gp),env,allow,fetch,deny)).status).toBe(404);
  expect((await handleMoviesRequest(new Request(personal),env,deny,fetch,allow)).status).toBe(404);
  expect((await handleMoviesRequest(new Request(ownerGizmo),env,deny,fetch,allow)).status).toBe(404);
  expect(reads).toEqual([]);
  const page=await handleMoviesRequest(new Request(base+'/'),env,deny,fetch,allow);
  expect(page.status).toBe(200);expect(page.headers.get('Cache-Control')).toBe('private, no-store');
  const get=await handleMoviesRequest(new Request(gp),env,deny,fetch,allow);expect(get.status).toBe(200);
  let data=await get.json();expect(data.movies).toHaveLength(2);expect(data.movies.map((m:{id:string})=>m.id)).toEqual(g.movies.map(m=>m.id).reverse());expect(Object.keys(data.movies[0]).sort()).toEqual(['categories','description','genres','id','poster','rating','removed','runtime','title','watched','year'].sort());
  expect(data.movies[0]).not.toHaveProperty('gizmoOrigin');expect(reads.every(k=>k==='gizmo-v1.json')).toBe(true);
  const post=(body:unknown,origin=host)=>handleMoviesRequest(new Request(gp,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)}),env,deny,fetch,allow);
  const id=g.movies[0].id;
  expect((await post({action:'import',id,revision:data.revision,movies:[gizmoFixture(2)]})).status).toBe(403);
  expect((await post({action:'watched',id,watched:true,revision:data.revision},'https://evil.example')).status).toBe(403);
  expect((await post({action:'watched',id,watched:true,revision:'stale'})).status).toBe(409);
  expect(writes).toBe(0);
  data=await (await post({action:'watched',id,watched:true,revision:data.revision})).json();
  expect(data.movies.find((m:{id:string})=>m.id===id)).toMatchObject({watched:true,removed:false});
  expect(JSON.parse(records.get('gizmo-v1.json')!.text).movies[0]).toMatchObject({watched:true,feedback:'favorite'});
  data=await (await post({action:'remove',id,revision:data.revision})).json();expect(data.movies.find((m:{id:string})=>m.id===id).removed).toBe(true);
  data=await (await post({action:'restore',id,revision:data.revision})).json();expect(data.movies.find((m:{id:string})=>m.id===id)).toMatchObject({watched:true,removed:false});
  expect(writes).toBe(3);expect(reads.every(k=>k==='gizmo-v1.json')).toBe(true);
});
test('shared Gizmo mobile UI only shows Gizmo, and persists feedback with no personal requests',async({page})=>{
  const rows=Array.from({length:3},(_,i)=>gizmoFixture(i));let g=mergeGizmo(initialGizmo(),rows)!;
  let privateCalls=0,writes=0;
  await page.route('**/current/movies/manage/api/**',route=>{privateCalls++;return route.abort();});
  await page.route('**/api/current/movies',route=>{privateCalls++;return route.abort();});
  await page.route('**/current/movies/gizmo/api',route=>{
    if(route.request().method()==='POST'){
      const change=route.request().postDataJSON();expect(['watched','remove','restore']).toContain(change.action);
      if(change.action==='watched')g=changeGizmo(g,change.id,'watchedLiked',change.watched)!;
      if(change.action==='remove')g=changeGizmo(g,change.id,'feedback','rejected')!;
      if(change.action==='restore')g=changeGizmo(g,change.id,'feedback','none')!;
      writes++;
    }
    return route.fulfill({json:{movies:[...g.movies].reverse().map(m=>({id:m.id,title:m.title,year:m.year,rating:m.rating,runtime:m.runtime,genres:m.genres,poster:m.poster,description:m.description,categories:m.categories,watched:m.watched,removed:m.feedback==='rejected'})),revision:'"version"'}});
  });
  await page.setViewportSize({width:390,height:844});await page.goto('/current/movies/gizmo/');
  const cards=page.locator('li[data-gizmo-id]');await expect(cards).toHaveCount(3);
  expect(await cards.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-gizmo-id')))).toEqual(rows.map(m=>m.id).reverse());
  await expect(page.getByRole('heading',{name:'♡ Gizmo',exact:true})).toBeVisible();
  await expect(page.locator('.movie-bookmark,#movies-utility,#movie-import')).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Shortlist',exact:true})).toHaveCount(0);
  const first=page.locator('li[data-gizmo-id="'+rows[0].id+'"]');
  await first.getByLabel('Movie information for Gizmo film 0').click();await expect(first.locator('.gizmo-synopsis')).toHaveText('An adventure begins.');
  await first.getByRole('button',{name:'Gizmo Watched: Gizmo film 0',exact:true}).click();
  await expect(first.locator('.gizmo-synopsis')).toBeHidden();expect(writes).toBe(0);
  await first.getByRole('button',{name:'Gizmo Watched: Gizmo film 0',exact:true}).click();
  await expect(page.locator('[data-recommendation-group="gizmo-watched"]')).toContainText('Gizmo Watched');
  await expect(first.locator('.gizmo-chip')).toHaveText('♥ Gizmo');
  await page.reload();await expect(first.locator('.gizmo-chip')).toHaveText('♥ Gizmo');
  const second=page.locator('li[data-gizmo-id="'+rows[1].id+'"]');await second.getByRole('button',{name:'Remove Gizmo film 1 from Gizmo'}).click();await expect(second).toHaveCount(0);
  await page.locator('#guest-filters summary').click();await expect(page.locator('#guest-filters select')).toHaveCount(2);await page.getByRole('combobox',{name:'Gizmo status'}).selectOption('removed');
  await expect(second).toHaveCount(1);await page.locator('#guest-filters summary').click();await second.getByRole('button',{name:'Restore Gizmo film 1 to Gizmo'}).click();await expect(second).toHaveCount(0);
  expect(privateCalls).toBe(0);expect(writes).toBe(3);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('owner imports private goal classification through Movies tools without locking titles to one category',async({page})=>{
  const id='tt92000001',secondary='tt92000002',inferred='tt92000003',other='tt92000004',dismissed='tt92000005';
  const base=(id:string,title:string,status:Movie['status']='library'):Movie=>({id,title,status,year:2010,rating:7,runtime:100,type:'Movie',genres:'Comedy',poster:null});
  let catalog:Catalog={version:1,movies:[base(id,'Primary'),base(secondary,'Also suitable'),base(inferred,'Inferred'),base(other,'Other goal'),base(dismissed,'Dismissed','dismissed')]};
  const classifier={features:['genre:comedy'],members:[{intercept:0,coefficients:[1]}]};
  const raw={version:1,labels:{[id]:{primary:'now',goals:['now']},[secondary]:{primary:'collection',goals:['collection','now']},[other]:{primary:'discovery',goals:['discovery']},[dismissed]:{primary:'now',goals:['now']}},scores:{[id]:[.05,.2,.1],[secondary]:[.1,.7,.1],[inferred]:[.99,.4,.5]},predictors:{now:classifier,collection:classifier,discovery:classifier}};
  let writes=0;
  await page.route('**/current/movies/manage/api/gizmo',route=>route.fulfill({json:{catalog:{version:1,movies:[]},revision:null}}));
  await page.route('**/current/movies/manage/api/library',async route=>{
    if(route.request().method()==='POST'){
      const change=route.request().postDataJSON();writes++;
      if(change.action==='recommendation-classification')catalog={...catalog,recommendationClassification:cleanMovieClassification(change.classification)!};
      else {expect(change.action).toBe('recommendation-novelty');catalog={...catalog,recommendationNovelty:cleanMovieNovelty(change.novelty)!};}
    }
    await route.fulfill({json:{catalog,revision:'"version"'}});
  });
  await page.goto('/current/movies/manage/');
  await expect(page.locator('[data-recommendation-group="watchlist"]')).toBeVisible();
  await openOptions(page);
  await page.getByText('Library tools',{exact:true}).click();
  await page.locator('#movie-import-kind').selectOption('recommendation-classification');
  await page.locator('#movie-file').setInputFiles({name:'classification.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({recommendationClassification:raw}))});
  await page.getByRole('button',{name:'Import',exact:true}).click();
  await expect(page.locator('#movies-notice')).toHaveText('Saved.');
  await page.locator('#movies-utility > summary').click();
  const list=()=>page.locator('#movie-grid li[data-recommendation-row="watchlist"]').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')));
  expect(new Set(await list())).toEqual(new Set([id,secondary,inferred,other]));
  await page.locator('[data-movie-goal="collection"]').click();
  expect(new Set(await list())).toEqual(new Set([id,secondary,inferred,other]));
  await page.locator('[data-movie-goal="discovery"]').click();
  expect(new Set(await list())).toEqual(new Set([id,secondary,inferred,other]));
  // A separate novelty import adds the aggregate without replacing the private classifier.
  await openOptions(page);
  if(await page.locator('.import-panel').getAttribute('open')===null)await page.getByText('Library tools',{exact:true}).click();
  await page.locator('#movie-import-kind').selectOption('recommendation-novelty');
  const novelty={version:1,recentCount:200,genres:{comedy:.2},pairs:{},eras:{'2010s':.5},runtimes:{'90-119':0},distribution:[-.5,0,.5,1],scores:{[other]:.9,[inferred]:.1}};
  await page.locator('#movie-file').setInputFiles({name:'novelty.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({recommendationNovelty:novelty}))});
  await page.getByRole('button',{name:'Import',exact:true}).click();
  await expect(page.locator('#movies-notice')).toHaveText('Saved.');
  await page.locator('#movies-utility > summary').click();
  expect(new Set(await list())).toEqual(new Set([id,secondary,inferred,other]));
  expect(catalog.recommendationClassification).toEqual(cleanMovieClassification(raw));
  expect(catalog.recommendationNovelty).toEqual(cleanMovieNovelty(novelty));
  await page.getByRole('button',{name:'Watchlist',exact:true}).click();
  await expect(page.locator('#movie-grid li[data-id="'+other+'"]')).toHaveCount(1);
  expect(writes).toBe(2);
});

for(const withClassifier of [false,true])for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
  test('Suggestions rotates all eligible rows across four reloads: '+(withClassifier?'classified':'fallback')+' '+viewport.width,async({page})=>{
    const make=(i:number,status:Movie['status'],origin?:'discovery'):Movie=>({id:'tt'+String(93000000+i),title:'Title '+i,year:1990+i%35,rating:5+i%5,runtime:70+i%100,type:i%7===0?'Short':'Movie',genres:['Comedy','Drama','Action','Thriller','Adventure','Mystery'][i%6],poster:null,status,...(origin?{origin,discoveryOrder:i+1}:{})});
    const watch=Array.from({length:100},(_,i)=>make(i,'library'));
    const discoveries=Array.from({length:40},(_,i)=>make(100+i,'suggested','discovery'));
    const shortlist=Array.from({length:32},(_,i)=>make(140+i,'shortlist'));
    const ineligible=[make(172,'watched'),make(173,'dismissed'),{...make(174,'library'),type:'TV Series'}];
    const classifier={features:['genre:comedy'],members:[{intercept:0,coefficients:[1]}]};
    const labels:Record<string,{primary:string|null;goals:string[]}>=Object.fromEntries(watch.slice(0,18).map((m,i)=>[m.id,i%4===0?{primary:null,goals:[]}:{primary:['now','collection','discovery'][i%3],goals:[['now','collection','discovery'][i%3]]}]));
    const classification=cleanMovieClassification({version:1,labels,scores:{},predictors:{now:classifier,collection:classifier,discovery:classifier}})!;
    const novelty=cleanMovieNovelty({version:1,recentCount:200,genres:{comedy:-.8,drama:.9},pairs:{},eras:{pre1970:1,'2020s':-.5},runtimes:{'90-119':0},distribution:[-1,-.5,0,.5,1],scores:Object.fromEntries(watch.map((m,i)=>[m.id,(i+1)/watch.length]))})!;
    let writes=0;const catalog:Catalog={version:1,movies:[...watch,...discoveries,...shortlist,...ineligible],...(withClassifier?{recommendationClassification:classification,recommendationNovelty:novelty}:{})};
    await page.route('**/current/movies/manage/api/gizmo',route=>route.fulfill({json:{catalog:{version:1,movies:[]},revision:null}}));
    await page.route('**/current/movies/manage/api/library',route=>{if(route.request().method()==='POST')writes++;return route.fulfill({json:{catalog,revision:'"version"'}});});
    await page.setViewportSize(viewport);
    await page.goto('/current/movies/manage/');
    await page.locator('[data-movie-goal="discovery"]').click();
    const groups=['watchlist','discovery','shortlist'] as const;
    const seen:Record<typeof groups[number],Set<string>>={watchlist:new Set(),discovery:new Set(),shortlist:new Set()};
    const size=viewport.width<=700?6:5;
    const read=async(row:string)=>page.locator('#movie-grid > li[data-recommendation-row="'+row+'"]').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('data-id')!));
    for(let i=0;i<5;i++){
      await expect(page.locator('[data-movie-goal="discovery"]')).toHaveAttribute('aria-pressed','true');
      for(const row of groups){
        await expect(page.locator('#movie-grid > li[data-recommendation-row="'+row+'"]')).toHaveCount(size);
        const ids=await read(row);
        expect(new Set(ids).size).toBe(size);
        expect(ids.every(id=>!seen[row].has(id))).toBe(true);
        ids.forEach(id=>seen[row].add(id));
        expect(ids.every(id=>!ineligible.some(m=>m.id===id))).toBe(true);
      }
      if(i<4)await page.reload();
    }
    // Page arrows still move within a stable roster without duplicating cards.
    const first=await read('watchlist');
    await page.getByRole('button',{name:'Next Top Picks from Your Watchlist',exact:true}).click();
    const second=await read('watchlist');expect(second.every(id=>!first.includes(id))).toBe(true);
    await page.getByRole('button',{name:'Previous Top Picks from Your Watchlist',exact:true}).click();
    expect(await read('watchlist')).toEqual(first);
    expect(writes).toBe(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
  });
}
