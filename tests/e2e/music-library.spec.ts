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
