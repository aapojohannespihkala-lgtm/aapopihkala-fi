import { expect,test } from '@playwright/test';
import { handleMusicRequest,isMusicPath } from '../../worker/music';
import type { MoviesEnv } from '../../worker/movies';
const origin='https://aapopihkala.fi',base='/index/music';
const album={id:'album-a',artist:'Test artist',title:'Test album',type:'album',group:'favorite-candidate'};
function harness(){const objects=new Map<string,{text:string;etag:string}>();let writes=0;const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('private shell')},MOVIES_BUCKET:{get:async k=>{const x=objects.get(k);return x?{size:new TextEncoder().encode(x.text).byteLength,httpEtag:x.etag,text:async()=>x.text}:null;},put:async(k,v,o)=>{const prev=objects.get(k);if(o.onlyIf.get('If-None-Match')==='*'&&prev||o.onlyIf.has('If-Match')&&o.onlyIf.get('If-Match')!==prev?.etag)return null;objects.set(k,{text:v,etag:'"'+(++writes)+'"'});return {};}}};
 const call=(path=base+'/api',data?:unknown,owner=true,requestOrigin=origin)=>handleMusicRequest(new Request(origin+path,data?{method:'POST',headers:{Origin:requestOrigin,'Content-Type':'application/json'},body:JSON.stringify(data)}:{}),env,async()=>owner);
 return {call,objects};}
test('Music is private, validates same-origin writes, preserves explicit choices and keeps separate storage',async()=>{
 const {call,objects}=harness();expect(isMusicPath(base+'/api')).toBe(true);expect(isMusicPath('/current/music/')).toBe(true);expect(isMusicPath('/index/archive/')).toBe(false);
 expect((await call(base+'/',undefined,false)).status).toBe(404);
 expect((await call(base+'/music.js',undefined,false)).status).toBe(404);
 expect((await call(base+'/api',undefined,false)).status).toBe(404);
 expect((await call(base+'/cover/album-a',undefined,false)).status).toBe(404);
 expect((await call(base+'/',undefined,true)).status).toBe(200);
 expect((await call(base+'/api',{revision:null,action:'import',albums:[album]},true,'https://example.invalid')).status).toBe(403);
 let result=await (await call(base+'/api',{revision:null,action:'import',albums:[album]})).json();
 expect(result.catalog.albums).toHaveLength(1);expect(result.catalog.favorites).toEqual([]);expect(result.catalog.vinyl).toEqual([]);
 const old=result.revision;
 result=await (await call(base+'/api',{revision:result.revision,action:'select',id:album.id,list:'wish',selected:true})).json();
 expect((await call(base+'/api',{revision:old,action:'select',id:album.id,list:'favorites',selected:true})).status).toBe(409);
 result=await (await call(base+'/api',{revision:result.revision,action:'select',id:album.id,list:'favorites',selected:true})).json();
 result=await (await call(base+'/api',{revision:result.revision,action:'select',id:album.id,list:'vinyl',selected:true})).json();
 expect(result.catalog.vinyl).toEqual([album.id]);expect(result.catalog.wish).toEqual([]);expect(result.catalog.favorites).toEqual([album.id]);
 result=await (await call(base+'/api',{revision:result.revision,action:'select',id:album.id,list:'vinyl',selected:false,back:true})).json();expect(result.catalog.vinyl).toEqual([]);expect(result.catalog.wish).toEqual([album.id]);
 result=await (await call(base+'/api',{revision:result.revision,action:'select',id:album.id,list:'dismissed',selected:true})).json();
 result=await (await call(base+'/api',{revision:result.revision,action:'import',albums:[{...album,id:'new-id',artist:'TEST ARTIST',note:'New source',genres:['Metal','Rock']}]})).json();
 expect(result.catalog.albums).toHaveLength(1);expect(result.catalog.albums[0].genres).toEqual(['Metal','Rock']);
 result=await (await call(base+'/api',{revision:result.revision,action:'import',albums:[album]})).json();expect(result.catalog.albums[0].genres).toEqual(['Metal','Rock']);
 expect((await call(base+'/api',{revision:result.revision,action:'import',albums:[{...album,genres:['not a genre']}]})).status).toBe(400);
 expect(result.catalog.dismissed).toEqual([album.id]);expect(result.catalog.favorites).toEqual([album.id]);expect(result.catalog.wish).toEqual([album.id]);
 const read=await (await call()).json();expect(read).toEqual(result);expect([...objects.keys()]).toEqual(['music/catalog-v1.json']);
});
test('manual vinyl addition deduplicates an existing candidate',async()=>{const {call}=harness();let payload=await (await call(base+'/api',{revision:null,action:'import',albums:[album]})).json();payload=await (await call(base+'/api',{revision:payload.revision,action:'add',album:{id:'manual',artist:album.artist,title:album.title},list:'vinyl'})).json();expect(payload.catalog.albums).toHaveLength(1);expect(payload.catalog.vinyl).toEqual([album.id]);});

test('mobile Music UI imports, saves vinyl ownership across reload, and confirms a favorite',async({page})=>{
 // Freeze exploration for this test of non-random selection behavior.
 await page.addInitScript(()=>{Math.random=()=>.5;});
 const {call}=harness();await page.setViewportSize({width:390,height:844});
 await page.route('**/index/music/api',async route=>{const data=route.request().method()==='POST'?route.request().postDataJSON():undefined;const response=await call(base+'/api',data);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.goto(base+'/');await expect(page.getByText('All caught up').first()).toBeVisible();
 await page.locator('#review-toggle').click();await page.locator('#import-file').setInputFiles({name:'albums.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({albums:[{...album,group:'discovery',genres:['Metal','Rock']},{...album,id:'album-b',title:'Second album',genres:['Electronic']},{...album,id:'album-c',title:'Jazz album',group:'discovery',genres:['Jazz']}]}))});
 await expect(page.getByRole('heading',{name:album.title,exact:true})).toBeVisible();
 await expect(page.locator('#review-info')).toBeHidden();
 await page.getByText('Filters',{exact:true}).click();const genre=page.getByRole('combobox',{name:'Genre'});await genre.selectOption('Jazz');await expect(page.getByRole('heading',{name:'Jazz album',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:album.title,exact:true})).toHaveCount(0);
 await genre.selectOption('Metal');await expect(page.getByRole('heading',{name:album.title,exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'Jazz album',exact:true})).toHaveCount(0);await genre.selectOption('');await page.getByText('Filters',{exact:true}).click();
 await page.getByRole('button',{name:'Add Test album to Vinyl Wishlist'}).click();await expect(page.getByRole('button',{name:'Remove Test album from Vinyl Wishlist'})).toBeVisible();
 await page.getByRole('button',{name:'Wishlist',exact:true}).click();await page.getByRole('button',{name:'Mark Test album as owned on vinyl'}).click();await expect(page.getByText('Moved to Vinyl collection')).toBeVisible();
 await page.getByRole('button',{name:'Vinyl',exact:true}).click();await expect(page.getByRole('heading',{name:album.title,exact:true})).toBeVisible();
 await page.reload();await expect(page.getByRole('button',{name:'Wishlist',exact:true})).toBeVisible();await page.getByRole('button',{name:'Vinyl',exact:true}).click();await expect(page.getByRole('heading',{name:album.title,exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Favorites',exact:true}).click();await page.getByText('Filters',{exact:true}).click();await genre.selectOption('Jazz');await expect(page.getByRole('heading',{name:'Second album',exact:true})).toHaveCount(0);await genre.selectOption('Electronic');await expect(page.getByRole('heading',{name:'Second album',exact:true})).toBeVisible();await page.getByText('Filters',{exact:true}).click();await page.getByRole('button',{name:'Add Second album to Favorites'}).click();await expect(page.getByRole('button',{name:'Remove Second album from Favorites'})).toBeVisible();
});

test('Music cover replacement is explicit, exact-ID, same-origin and preserves selections',async()=>{
 const {call,objects}=harness();const art='/9j/AAAA',replacement='/9j/BBBB';
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:[{...album,coverData:art}]})).json();
 r=await (await call(base+'/api',{revision:r.revision,action:'select',id:album.id,list:'vinyl',selected:true})).json();
 const rev=r.revision;
 expect((await call(base+'/api',{revision:rev,action:'import',albums:[{...album,id:'wrong-id',coverData:replacement,replaceCover:true}]})).status).toBe(400);
 expect((await call(base+'/api',{revision:rev,action:'import',albums:[{...album,replaceCover:true}]})).status).toBe(400);
 expect((await call(base+'/api',{revision:rev,action:'import',albums:[{...album,coverData:replacement,replaceCover:true}]},false)).status).toBe(404);
 expect((await call(base+'/api',{revision:rev,action:'import',albums:[{...album,coverData:replacement,replaceCover:true}]},true,'https://example.invalid')).status).toBe(403);
 r=await (await call(base+'/api',{revision:rev,action:'import',albums:[{...album,coverData:replacement}]})).json();
 expect(objects.get('music/covers/album-a.base64')?.text).toBe(art);
 expect((await call(base+'/api',{revision:rev,action:'import',albums:[{...album,coverData:replacement,replaceCover:true}]})).status).toBe(409);
 r=await (await call(base+'/api',{revision:r.revision,action:'import',albums:[{...album,coverData:replacement,replaceCover:true}]})).json();
 expect(objects.get('music/covers/album-a.base64')?.text).toBe(replacement);
 expect(r.catalog.albums).toHaveLength(1);expect(r.catalog.vinyl).toEqual([album.id]);expect(r.catalog.albums[0].cover).toBe(true);
 expect(new Uint8Array(await (await call(base+'/cover/album-a')).arrayBuffer())).toEqual(Uint8Array.from(atob(replacement),c=>c.charCodeAt(0)));
});

test('Music recommendation profile is private, bounded and never sets ownership or favorites',async()=>{
 const {call,objects}=harness();
 const data=[{...album,group:'discovery',genres:['Metal']},{...album,id:'second',title:'Second',group:'discovery',genres:['Jazz']}];
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:data})).json();
 const profile={version:1,history:{Metal:.5},recent:{Jazz:2},goals:{now:{Jazz:1},collection:{Metal:.8},discovery:{Jazz:-.5}},selected:{now:['second','unknown'],collection:[album.id],discovery:[]}};
 const payload={revision:r.revision,action:'recommendationProfile',profile};
 expect((await call(base+'/api',payload,false)).status).toBe(404);
 expect((await call(base+'/api',payload,true,'https://example.invalid')).status).toBe(403);
 expect((await call(base+'/api',{...payload,profile:{...profile,history:{'unknown genre':1}}})).status).toBe(400);
 r=await (await call(base+'/api',payload)).json();
 expect(r.catalog.recommendationProfile.recent.Jazz).toBe(1);
 expect(r.catalog.recommendationProfile.selected.now).toEqual(['second']);
 expect(r.catalog.vinyl).toEqual([]);expect(r.catalog.favorites).toEqual([]);expect(r.catalog.wish).toEqual([]);
 const select=async(id:string,list:string,selected:boolean,goal:string)=>{r=await (await call(base+'/api',{revision:r.revision,action:'select',id,list,selected,goal})).json()};
 await select(album.id,'vinyl',true,'collection');await select('second','listened',true,'now');await select('second','dismissed',true,'discovery');
 expect(r.catalog.vinyl).toEqual([album.id]);expect(r.catalog.listened).toEqual(['second']);expect(r.catalog.dismissed).toEqual(['second']);
 expect(r.catalog.recommendationEvents.map(({id,list,goal}: {id:string;list:string;goal:string})=>[id,list,goal])).toEqual([[album.id,'vinyl','collection'],['second','listened','now'],['second','dismissed','discovery']]);
 await select('second','dismissed',true,'discovery');expect(r.catalog.recommendationEvents).toHaveLength(3);
 expect([...objects.keys()]).toEqual(['music/catalog-v1.json']);
 expect((await (await call()).json()).catalog).toEqual(r.catalog);
});
test('Music goal filters are distinct, do not resurrect dismissals, and keep geometry stable',async({page})=>{
 // Freeze exploration for this test of non-random selection behavior.
 await page.addInitScript(()=>{Math.random=()=>.5;});
 const {call}=harness();
 const data=[{...album,group:'discovery',genres:['Metal']},{...album,id:'second',artist:'Jazz artist',title:'Second',group:'discovery',genres:['Jazz']},{...album,id:'third',artist:'Rock artist',title:'Third',group:'discovery',genres:['Rock']},{...album,id:'fourth',artist:'Owned artist',title:'Owned',group:'favorite-candidate',genres:['Metal']}];
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:data})).json();
 const select=async(id:string,list:string)=>{r=await (await call(base+'/api',{revision:r.revision,action:'select',id,list,selected:true})).json()};
 await select('fourth','vinyl');await select('third','dismissed');
 r=await (await call(base+'/api',{revision:r.revision,action:'recommendationProfile',profile:{version:1,history:{Metal:1},recent:{Jazz:1},goals:{now:{Jazz:1},collection:{Metal:1},discovery:{}},selected:{now:['second'],collection:[],discovery:[]}}})).json();
 await page.setViewportSize({width:390,height:844});
 await page.route('**/index/music/api',async route=>{const response=await call(base+'/api',route.request().method()==='POST'?route.request().postDataJSON():undefined);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.goto(base+'/');
 await expect(page.getByRole('button',{name:'Right now',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('.album-title').first()).toHaveText('Second');
 const y=(await page.locator('.album').first().boundingBox())!.y;
 await page.getByRole('button',{name:'On vinyl',exact:true}).click();
 await expect(page.locator('.album-title').first()).toHaveText(album.title);
 await expect(page.getByRole('heading',{name:'Owned',exact:true})).toHaveCount(0);
 await expect(page.getByRole('heading',{name:'Third',exact:true})).toHaveCount(0);
 expect((await page.locator('.album').first().boundingBox())!.y).toBe(y);
 await page.getByRole('button',{name:'Discover',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Third',exact:true})).toHaveCount(0);
 expect((await page.locator('.album').first().boundingBox())!.y).toBe(y);
 await page.getByRole('button',{name:'Vinyl',exact:true}).click();await expect(page.locator('#goals')).toBeHidden();
 await expect(page.getByRole('heading',{name:'Owned',exact:true})).toBeVisible();
 expect((await page.locator('.album').first().boundingBox())!.y).toBe(y);
});

test('Verified single-LP edition evidence is optional, exact-release, idempotent and private',async()=>{
 const {call,objects}=harness();
 const edition={discCount:1,source:'Discogs',releaseId:'1234',sourceUrl:'https://www.discogs.com/release/1234-Test-album'};
 const second={...album,id:'album-b',title:'Unknown edition'};
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:[{...album,genres:['Metal'],coverData:'/9j/AAAA'},second]})).json();
 const update=async(payload:Record<string,unknown>)=>{r=await (await call(base+'/api',{revision:r.revision,...payload})).json();};
 await update({action:'select',id:album.id,list:'favorites',selected:true,goal:'now'});
 await update({action:'select',id:album.id,list:'wish',selected:true,goal:'collection'});
 const profile={version:1,history:{Metal:.5},recent:{Metal:1},goals:{now:{},collection:{},discovery:{}},selected:{now:[album.id],collection:[],discovery:[]}};
 await update({action:'recommendationProfile',profile});
 const previous=r.catalog;
 const payload={revision:r.revision,action:'import',albums:[{...album,vinylEdition:edition}]};
 expect((await call(base+'/api',payload,false)).status).toBe(404);
 expect((await call(base+'/api',payload,true,'https://example.invalid')).status).toBe(403);
 for(const invalid of [{...edition,discCount:2},{...edition,sourceUrl:'javascript:alert(1)'},{...edition,sourceUrl:'https://www.discogs.com/master/1234'},{...edition,releaseId:'9876'},{...edition,sourceUrl:'https://example.invalid/release/1234'}]){
   expect((await call(base+'/api',{...payload,albums:[{...album,vinylEdition:invalid}]})).status).toBe(400);
 }
 expect((await call(base+'/api',{...payload,albums:[{...album,id:'incorrect-id',vinylEdition:edition}]})).status).toBe(400);
 await update(payload);
 expect(r.catalog.albums[0].vinylEdition).toEqual(edition);
 expect(r.catalog.albums[1].vinylEdition).toBeUndefined();
 expect(r.catalog.albums[0].cover).toBe(true);
 expect(r.catalog.albums[0].genres).toEqual(['Metal']);
 expect(r.catalog.favorites).toEqual(previous.favorites);
 expect(r.catalog.wish).toEqual(previous.wish);
 expect(r.catalog.vinyl).toEqual([]);
 expect(r.catalog.recommendationProfile).toEqual(previous.recommendationProfile);
 expect(r.catalog.recommendationEvents).toEqual(previous.recommendationEvents);
 expect(objects.get('music/covers/album-a.base64')?.text).toBe('/9j/AAAA');
 const saved=r.catalog;
 await update({action:'import',albums:[{...album,vinylEdition:edition}]});
 expect(r.catalog).toEqual(saved);
 await update({action:'import',albums:[album]});expect(r.catalog).toEqual(saved);
 await update({action:'import',albums:[{...album,note:'stale source note',genres:['Jazz'],vinylEdition:{discCount:1,source:'Discogs',releaseId:'5678',sourceUrl:'https://www.discogs.com/release/5678-Test-album'}}]});
 expect(r.catalog).toEqual(saved);
 expect((await call(base+'/api',undefined,false)).status).toBe(404);
});
test('Single-LP evidence has a small marker, source link and independent filter in Music',async({page})=>{
 // Freeze exploration for this test of non-random selection behavior.
 await page.addInitScript(()=>{Math.random=()=>.5;});
 const {call}=harness();
 const edition={discCount:1,source:'Discogs',releaseId:'1234',sourceUrl:'https://www.discogs.com/release/1234-Test-album'};
 const second={...album,id:'album-b',title:'Unknown edition',group:'discovery'};
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:[{...album,group:'discovery',vinylEdition:edition},second]})).json();
 for(const id of [album.id,second.id])r=await (await call(base+'/api',{revision:r.revision,action:'select',id,list:'favorites',selected:true})).json();
 await page.setViewportSize({width:390,height:844});
 await page.route('**/index/music/api',async route=>{const response=await call(base+'/api',route.request().method()==='POST'?route.request().postDataJSON():undefined);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.goto(base+'/');
 await expect(page.getByRole('heading',{name:album.title,exact:true})).toBeVisible();
 const y=(await page.locator('.album').first().boundingBox())!.y;
 await page.getByRole('button',{name:'Favorites',exact:true}).click();
 const first=page.locator('.album').filter({has:page.getByRole('heading',{name:album.title,exact:true})});
 const unknown=page.locator('.album').filter({has:page.getByRole('heading',{name:second.title,exact:true})});
 await expect(first.getByText('1 LP',{exact:true})).toBeVisible();
 await expect(unknown.getByText('1 LP',{exact:true})).toHaveCount(0);
 await expect(first.getByRole('button',{name:'Add Test album to Vinyl Wishlist'})).toBeVisible();
 await page.getByText('Filters',{exact:true}).click();
 await page.getByRole('combobox',{name:'Vinyl edition'}).selectOption('1lp');
 await expect(unknown).toHaveCount(0);
 await expect(first).toBeVisible();
 expect((await first.boundingBox())!.y).toBe(y);
 await page.getByText('Filters',{exact:true}).click();
 await first.locator('.card-menu summary').click();
 await expect(first.getByText('Verified single-LP edition exists. This does not identify your own pressing.')).toBeVisible();
 await expect(first.getByRole('link',{name:'Discogs · 1234'})).toHaveAttribute('href',edition.sourceUrl);
 await page.getByRole('button',{name:'Suggestions',exact:true}).click();
 await expect(page.getByRole('button',{name:'Right now',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(unknown).toBeVisible();
 await expect(page.getByRole('button',{name:'Vinyl',exact:true})).toBeVisible();
});

test('On vinyl includes familiar unowned albums and prioritizes verified single-LP editions',async({page})=>{
 // Freeze exploration for this test of non-random selection behavior.
 await page.addInitScript(()=>{Math.random=()=>.5;});
 const {call}=harness();
 const edition={discCount:1,source:'Discogs',releaseId:'1234',sourceUrl:'https://www.discogs.com/release/1234-Test-album'};
 const unknown={...album,id:'unknown',title:'Unverified favorite'};
 const verified={...album,id:'verified',title:'Verified favorite',vinylEdition:edition};
 const owned={...album,id:'owned',title:'Owned favorite',vinylEdition:edition};
 const wished={...album,id:'wished',title:'Already wished',vinylEdition:edition};
 const dismissed={...album,id:'dismissed',title:'Dismissed favorite',vinylEdition:edition};
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:[unknown,verified,owned,wished,dismissed]})).json();
 for(const [id,list] of [[owned.id,'vinyl'],[wished.id,'wish'],[dismissed.id,'dismissed']]){
  r=await (await call(base+'/api',{revision:r.revision,action:'select',id,list,selected:true})).json();
 }
 await page.setViewportSize({width:390,height:844});
 await page.route('**/index/music/api',async route=>{const response=await call(base+'/api',route.request().method()==='POST'?route.request().postDataJSON():undefined);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.goto(base+'/');
 await expect(page.getByRole('heading',{name:unknown.title,exact:true})).toBeVisible();
 await page.getByRole('button',{name:'On vinyl',exact:true}).click();
 await expect(page.locator('.album h3').first()).toHaveText(verified.title);
 await expect(page.getByRole('heading',{name:unknown.title,exact:true})).toBeVisible();
 for(const a of [owned,wished,dismissed])await expect(page.getByRole('heading',{name:a.title,exact:true})).toHaveCount(0);
 await page.getByText('Filters',{exact:true}).click();
 await page.getByRole('combobox',{name:'Vinyl edition'}).selectOption('1lp');
 await expect(page.getByRole('heading',{name:verified.title,exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:unknown.title,exact:true})).toHaveCount(0);
});

test('Music restores the owner tab on reload and keeps the selected suggestion goal',async({page})=>{
 const {call}=harness();
 const data=[{...album,group:'discovery',genres:['Metal']}];
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:data})).json();
 r=await (await call(base+'/api',{revision:r.revision,action:'select',id:album.id,list:'favorites',selected:true})).json();
 await page.route('**/index/music/api',async route=>{const response=await call(base+'/api',route.request().method()==='POST'?route.request().postDataJSON():undefined);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.goto(base+'/');
 await page.getByRole('button',{name:'On vinyl',exact:true}).click();
 await page.reload();
 await expect(page.getByRole('button',{name:'On vinyl',exact:true})).toHaveAttribute('aria-pressed','true');
 for(const tab of ['Favorites','Wishlist','Vinyl']){
   await page.getByRole('button',{name:tab,exact:true}).click();
   await page.reload();
   await expect(page.getByRole('button',{name:tab,exact:true})).toHaveAttribute('aria-pressed','true');
   await expect(page.locator('#goals')).toBeHidden();
 }
 await page.getByRole('button',{name:'Suggestions',exact:true}).click();
 await expect(page.getByRole('button',{name:'On vinyl',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Favorites',exact:true}).click();
 await page.goto('about:blank');
 await page.goto(base+'/');
 await expect(page.getByRole('button',{name:'Suggestions',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.getByRole('button',{name:'On vinyl',exact:true})).toHaveAttribute('aria-pressed','true');
});
test('Music Shuffle samples the entire eligible album pool, avoids repeat draws and keeps two rows',async({page})=>{
 const {call}=harness();
 await page.addInitScript(()=>{let seed=123456;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}});
 const data=Array.from({length:36},(_,i)=>({...album,id:'random-'+i,title:'Random album '+i,artist:'Random artist '+i,group:i%3===0?'library-discovery':'discovery',genres:[i%2===0?'Metal':'Jazz']}));
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:data.slice(0,30)})).json();
 r=await (await call(base+'/api',{revision:r.revision,action:'import',albums:data.slice(30)})).json();
 for(const [id,list] of [['random-0','dismissed'],['random-1','vinyl'],['random-2','wish'],['random-3','listened']])r=await (await call(base+'/api',{revision:r.revision,action:'select',id,list,selected:true})).json();
 const initial=r.catalog;
 await page.route('**/index/music/api',async route=>{const response=await call(base+'/api',route.request().method()==='POST'?route.request().postDataJSON():undefined);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.setViewportSize({width:1363,height:900});
 await page.goto(base+'/');
 await page.getByRole('button',{name:'On vinyl',exact:true}).click();
 await page.getByText('Filters',{exact:true}).click();
 await page.getByRole('combobox',{name:'Genre'}).selectOption('Metal');
 await page.getByText('Filters',{exact:true}).click();
 await page.getByRole('button',{name:'Shuffle',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Shuffle',exact:true})).toBeVisible();
 await expect(page.locator('#view-period')).toHaveText('10 random picks · 33 eligible');
 const titles=()=>page.locator('.album-title').allTextContents();
 const first=await titles();
 expect(first).toHaveLength(10);expect(new Set(first).size).toBe(10);
 expect(first.every(x=>!['Random album 0','Random album 1','Random album 2'].includes(x))).toBe(true);
 await page.getByRole('button',{name:'Shuffle again',exact:true}).click();
 const second=await titles();
 expect(second).toHaveLength(10);expect(second.every(x=>!first.includes(x))).toBe(true);
 await page.setViewportSize({width:390,height:844});
 await expect(page.locator('.album')).toHaveCount(4);
 expect(await titles()).toEqual(second.slice(0,4));
 await page.reload();
 await expect(page.getByRole('heading',{name:'Shuffle',exact:true})).toBeVisible();
 await expect(page.locator('#view-period')).toHaveText('4 random picks · 33 eligible');
 await page.getByRole('button',{name:'Suggestions',exact:true}).click();
 await expect(page.getByRole('button',{name:'On vinyl',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Discover',exact:true}).click();
 await page.getByRole('button',{name:'Shuffle',exact:true}).click();
 await expect(page.locator('#view-period')).toHaveText('4 random picks · 33 eligible');
 expect((await titles()).every(x=>!['Random album 0','Random album 1','Random album 3'].includes(x))).toBe(true);
 expect((await (await call()).json()).catalog).toEqual(initial);
});

test('Classification model import is atomic, owner-only and preserves existing private selections',async()=>{
 const {call,objects}=harness();
 const data=[{...album,group:'discovery',coverData:'/9j/AAAA',genres:['Metal']},{...album,id:'second',title:'Second',group:'discovery'}];
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:data})).json();
 const update=async(payload:Record<string,unknown>)=>{r=await (await call(base+'/api',{revision:r.revision,...payload})).json();};
 await update({action:'select',id:album.id,list:'favorites',selected:true,goal:'now'});
 await update({action:'select',id:album.id,list:'wish',selected:true,goal:'collection'});
 const profile={version:1,history:{Metal:.5},recent:{Metal:1},goals:{now:{},collection:{},discovery:{}},selected:{now:[album.id],collection:[],discovery:[]}};
 await update({action:'recommendationProfile',profile});
 const previous=r.catalog;
 const predictor={threshold:.7,intercept:0,includeSourceGroup:true,coefficients:{'year_scaled':.2,'genre:Metal':1,'artist:test artist':.5,'source:discovery':.2}};
 const model={version:1,direct:{[album.id]:{action:'classify',goals:['now','collection'],primary:'now'},second:{action:'none',goals:[],primary:null}},models:{now:predictor,discovery:predictor}};
 const payload={revision:r.revision,action:'classificationModel',model};
 expect((await call(base+'/api',payload,false)).status).toBe(404);
 expect((await call(base+'/api',payload,true,'https://example.invalid')).status).toBe(403);
 for(const invalid of [
  {...model,version:2},
  {...model,direct:{...model.direct,unknown:{action:'none',goals:[],primary:null}}},
  {...model,direct:{...model.direct,second:{action:'none',goals:['now'],primary:'now'}}},
  {...model,direct:{...model.direct,second:{action:'classify',goals:['now','now'],primary:'now'}}},
  {...model,direct:{...model.direct,second:{action:'classify',goals:['now'],primary:'collection'}}},
  {...model,models:{...model.models,collection:predictor}},
  {...model,models:{...model.models,now:{...predictor,threshold:1}}},
  {...model,models:{...model.models,now:{...predictor,coefficients:{'genre:made up':1}}}},
  {...model,models:{...model.models,now:{...predictor,coefficients:{'artist:test artist':999}}}},
 ])expect((await call(base+'/api',{...payload,model:invalid})).status).toBe(400);
 expect((await (await call()).json()).catalog).toEqual(previous);
 await update({action:'classificationModel',model});
 expect(r.catalog.classificationModel).toEqual(model);
 const {classificationModel,...rest}=r.catalog;expect(rest).toEqual(previous);
 expect(objects.get('music/covers/album-a.base64')?.text).toBe('/9j/AAAA');
 const revision=r.revision;
 expect((await call(base+'/api',payload)).status).toBe(409);
 expect((await call(base+'/api',{revision:r.revision,action:'classificationModel',model:{...model,direct:{second:{action:'none',goals:[],primary:null}}}})).status).toBe(400);
 await update({action:'classificationModel',model});expect(r.catalog.classificationModel).toEqual(model);
 await update({action:'import',albums:[{...album,id:'future',title:'Future title',group:'discovery'}]});
 expect(r.catalog.classificationModel).toEqual(model);expect(r.catalog.recommendationProfile).toEqual(profile);
 expect(r.catalog.vinyl).toEqual([]);expect(r.catalog.wish).toEqual([album.id]);expect(r.catalog.favorites).toEqual([album.id]);expect(r.catalog.listened).toEqual([]);
 expect(r.revision).not.toBe(revision);expect((await call(base+'/api',undefined,false)).status).toBe(404);
});
test('Direct classifications override inferred scores and vinyl requires verified evidence',async({page})=>{
 const {call}=harness();await page.addInitScript(()=>{Math.random=()=>.5;});
 const edition={discCount:1,source:'Discogs',releaseId:'1234',sourceUrl:'https://www.discogs.com/release/1234-Test-album'};
 const make=(id:string,title:string,genre:string,group='discovery',verified=false)=>({...album,id,title,artist:'Artist '+id,genres:[genre],group,...(verified?{vinylEdition:edition}:{})});
 const data=[
  ...Array.from({length:5},(_,i)=>make('now'+i,'Direct now '+i,'Jazz')),
  make('secondary','Secondary now','Metal'),make('none','Explicit none','Metal'),
  make('wrong','Direct discover','Metal','favorite-candidate'),
  make('owned','Owned record','Metal','discovery',true),make('dismissed','Dismissed record','Metal','discovery',true),
  make('wished','Wished record','Metal','discovery',true),make('verified','Verified choice','Jazz','discovery',true),
  make('pending','Unknown pressing','Metal'),make('listened','Listened record','Metal'),
  make('future-high','Future high','Metal','discovery',true),make('future-low','Future low','Jazz'),
 ];
 let r=await (await call(base+'/api',{revision:null,action:'import',albums:data})).json();
 for(const [id,list] of [['owned','vinyl'],['dismissed','dismissed'],['wished','wish'],['listened','listened'],['none','favorites']]){
  r=await (await call(base+'/api',{revision:r.revision,action:'select',id,list,selected:true})).json();
 }
 const original=r.catalog;
 const label=(goals:string[],primary:string|null)=>({action:goals.length?'classify':'none',goals,primary});
 const direct={...Object.fromEntries(Array.from({length:5},(_,i)=>['now'+i,label(['now'],'now')])),secondary:label(['now','discovery'],'discovery'),none:label([],null),wrong:label(['discovery'],'discovery'),owned:label(['now','collection','discovery'],'collection'),dismissed:label(['now','collection','discovery'],'now'),wished:label(['collection'],'collection'),verified:label(['collection'],'collection'),pending:label(['collection'],'collection'),listened:label(['discovery'],'discovery')};
 const predictor={threshold:.7,intercept:-2,includeSourceGroup:false,coefficients:{'genre:Metal':5,'genre:Jazz':-3}};
 const model={version:1,direct,models:{now:predictor,discovery:predictor}};
 await page.setViewportSize({width:1363,height:900});
 await page.route('**/index/music/api',async route=>{const response=await call(base+'/api',route.request().method()==='POST'?route.request().postDataJSON():undefined);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.goto(base+'/');
 await expect(page.locator('.album').first()).toBeVisible();
 await page.locator('#review-toggle').click();
 await page.locator('#import-file').setInputFiles({name:'classification.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({classificationModel:model}))});
 await expect(page.getByText('Classification model imported. Existing selections preserved.')).toBeVisible();
 await expect(page.getByRole('heading',{name:'Future high',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Direct now 0',exact:true})).toBeVisible();
 for(const name of ['Explicit none','Direct discover','Dismissed record','Future low','Unknown pressing'])await expect(page.getByRole('heading',{name,exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'On vinyl',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Verified choice',exact:true})).toBeVisible();
 for(const name of ['Owned record','Dismissed record','Wished record','Unknown pressing','Future high','Explicit none'])await expect(page.getByRole('heading',{name,exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Shuffle',exact:true}).click();
 await expect(page.locator('#view-period')).toHaveText('1 random picks · 1 eligible');
 await expect(page.getByRole('heading',{name:'Verified choice',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Suggestions',exact:true}).click();
 await page.getByRole('button',{name:'Discover',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Direct discover',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Secondary now',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Future high',exact:true})).toBeVisible();
 for(const name of ['Owned record','Dismissed record','Listened record','Future low','Explicit none','Direct now 0'])await expect(page.getByRole('heading',{name,exact:true})).toHaveCount(0);
 await page.reload();
 await expect(page.getByRole('button',{name:'Discover',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.getByRole('heading',{name:'Direct discover',exact:true})).toBeVisible();
 // Existing Favorites still shows the explicitly bookmarked album; a label is not a bookmark or dismissal.
 await page.getByRole('button',{name:'Favorites',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Explicit none',exact:true})).toBeVisible();
 const saved=(await (await call()).json()).catalog;const {classificationModel,...rest}=saved;
 expect(rest).toEqual(original);expect(classificationModel).toEqual(model);
});
test('A classification model with no qualifying future titles explains empty goals without promoting them',async({page})=>{
 const {call}=harness();let r=await (await call(base+'/api',{revision:null,action:'import',albums:[{...album,group:'discovery'},{...album,id:'future',title:'Future title',group:'discovery'}]})).json();
 const predictor={threshold:.9,intercept:-5,includeSourceGroup:false,coefficients:{'year_scaled':.1}};
 r=await (await call(base+'/api',{revision:r.revision,action:'classificationModel',model:{version:1,direct:{[album.id]:{action:'none',goals:[],primary:null}},models:{now:predictor,discovery:predictor}}})).json();
 await page.route('**/index/music/api',async route=>{const response=await call(base+'/api',route.request().method()==='POST'?route.request().postDataJSON():undefined);await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});});
 await page.goto(base+'/');
 await expect(page.getByText('No matching recommendations').first()).toBeVisible();
 await expect(page.locator('.album')).toHaveCount(0);
 await page.getByRole('button',{name:'On vinyl',exact:true}).click();
 await expect(page.getByText('No verified one-LP matches').first()).toBeVisible();
 await expect(page.locator('.album')).toHaveCount(0);
});
