import { expect, test } from '@playwright/test';
import { existsSync } from 'node:fs';
import archiveData from '../../worker/ownerIndexArchive.generated.mjs';
import { handleOwnerIndexRequest, isOwnerIndexPath } from '../../worker/ownerIndex';
import { OWNER_INDEX_COOKIE, OWNER_INDEX_LOGIN, ownerIndexTokens } from '../../worker/ownerIndexSession';
import { handleMoviesRequest, type MoviesEnv } from '../../worker/movies';
import { ownerIndexDestinations, renderOwnerIndex } from '../../worker/ownerIndexPage';
import { ownerIndexIconVariants, ownerIndexIconSelection, archivedOwnerIndexIconVariants } from '../../src/config/ownerIndexIcons';

const origin='https://aapopihkala.fi';
const team='https://owner-index-test.cloudflareaccess.com';
const audience='owner-index-test-movies-audience';
const owner='owner@example.invalid';
const env:MoviesEnv={ASSETS:{fetch:async()=>new Response('asset')},CF_ACCESS_TEAM_DOMAIN:team,CF_MOVIES_ACCESS_AUD:audience,MOVIES_OWNER_EMAIL:owner};
const b64=(value:Uint8Array|string)=>Buffer.from(typeof value==='string'?new TextEncoder().encode(value):value).toString('base64url');

test('only signed exact owner can read Index or archive and guest is silently returned home', async()=>{
  const keys=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
  const jwk={...await crypto.subtle.exportKey('jwk',keys.publicKey),kid:'index-key'};
  const now=Math.floor(Date.now()/1000);
  const claims={iss:team,aud:[audience],exp:now+3600,sub:'human-user',email:owner};
  async function jwt(overrides:Record<string,unknown>={}){
    const signed=b64(JSON.stringify({alg:'RS256',kid:'index-key'}))+'.'+b64(JSON.stringify({...claims,...overrides}));
    const signature=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',keys.privateKey,new TextEncoder().encode(signed));
    return signed+'.'+b64(new Uint8Array(signature));
  }
  const realFetch=globalThis.fetch;
  globalThis.fetch=async (input, init)=>{
    if(String(input)===team+'/cdn-cgi/access/certs')return Response.json({keys:[jwk]});
    return realFetch(input,init);
  };
  try{
    const good=await jwt();
    const cookie=(token:string)=>({Cookie:OWNER_INDEX_COOKIE+'='+token});
    const guest=await handleOwnerIndexRequest(new Request(origin+'/index/?lang=en'),env);
    expect(guest.status).toBe(302);expect(guest.headers.get('Location')).toBe('/en/');
    expect(await guest.text()).toBe('');
    expect(guest.headers.get('Cache-Control')).toContain('no-store');
    const invalid=[await jwt({email:'guest@example.invalid'}),await jwt({sub:''}),await jwt({aud:['another-aud']}),await jwt({exp:now-1}),good.split('.').slice(0,2).join('.')+'.'+(good.split('.')[2][0]==='A'?'B':'A')+good.split('.')[2].slice(1)];
    for(const token of invalid){
      for(const path of ['/index/','/index/archive/']){
        const denied=await handleOwnerIndexRequest(new Request(origin+path,{headers:cookie(token)}),env);
        expect(denied.status).toBe(302);expect(denied.headers.get('Location')).toBe('/');expect(await denied.text()).toBe('');
      }
    }
    const headerOnly=await handleOwnerIndexRequest(new Request(origin+'/index/',{headers:{'cf-access-jwt-assertion':good}}),env);
    expect(headerOnly.status).toBe(302);
    const valid=await handleOwnerIndexRequest(new Request(origin+'/index/',{headers:cookie(good)}),env);
    expect(valid.status).toBe(200);expect(await valid.text()).toContain('data-icon="rosa"');
    expect(valid.headers.get('X-Robots-Tag')).toContain('noindex');expect(valid.headers.get('Referrer-Policy')).toBe('no-referrer');
    const csp=valid.headers.get('Content-Security-Policy')!;
    expect(csp.match(/'sha256-[A-Za-z0-9+/=]+'/g)).toHaveLength(2);
    expect(csp.match(/script-src[^;]+/)?.[0]).not.toContain('unsafe-inline');
    const passive=await handleOwnerIndexRequest(new Request(origin+'/index/',{headers:{Cookie:'CF_Authorization='+good}}),env);
    expect(passive.status).toBe(200);
    const archive=await handleOwnerIndexRequest(new Request(origin+'/index/archive/?lang=en',{headers:cookie(good)}),env);
    expect(archive.status).toBe(200);const html=await archive.text();expect(html).toContain('Archive');expect(html).toContain('<details');expect(html).not.toContain(good);
    const missingConfig=await handleOwnerIndexRequest(new Request(origin+'/index/',{headers:cookie(good)}),{ASSETS:env.ASSETS});
    expect(missingConfig.status).toBe(302);
    const otherHost=await handleOwnerIndexRequest(new Request('https://preview.example.invalid/index/',{headers:cookie(good)}),env);
    expect(otherHost.status).toBe(404);
    const raw=await handleOwnerIndexRequest(new Request(origin+'/index/archive-build-data.json',{headers:cookie(good)}),env);
    expect(raw.status).toBe(404);
    expect((await handleOwnerIndexRequest(new Request(origin+'/index/',{method:'POST',headers:cookie(good)}),env)).status).toBe(405);
    const login=await handleOwnerIndexRequest(new Request(origin+OWNER_INDEX_LOGIN,{headers:{'cf-access-jwt-assertion':good}}),env);
    expect(login.status).toBe(302);expect(login.headers.get('Location')).toBe('/index/?lang=fi');
    const setCookie=login.headers.get('Set-Cookie')!;
    expect(setCookie.startsWith(OWNER_INDEX_COOKIE+'=')).toBe(true);
    for(const part of ['Path=/index','HttpOnly','Secure','SameSite=Lax'])expect(setCookie).toContain(part);
    expect(Number(setCookie.match(/Max-Age=(\d+)/)?.[1])).toBeLessThanOrEqual(3600);
    expect(await login.text()).toBe('');
    expect((await handleOwnerIndexRequest(new Request(origin+OWNER_INDEX_LOGIN),env)).status).toBe(404);
    const moviesPage=await handleMoviesRequest(new Request(origin+'/current/movies/manage/',{headers:{'cf-access-jwt-assertion':good}}),env);
    expect(moviesPage.status).toBe(200);expect(moviesPage.headers.get('Set-Cookie')).toContain(OWNER_INDEX_COOKIE+'=');
    const deniedMovies=await handleMoviesRequest(new Request(origin+'/current/movies/manage/'),env);
    expect(deniedMovies.status).toBe(404);expect(deniedMovies.headers.get('Set-Cookie')).toBeNull();
    expect(ownerIndexTokens(new Request(origin+'/index/',{headers:{Cookie:'other='+good}}))).toHaveLength(0);
  } finally {globalThis.fetch=realFetch;}
});

test('public homepage has only the approved aapo entry; archive data is never a static asset',async({page,request})=>{
  for(const [path,lang] of [['/','fi'],['/en/','en']]){
    await page.goto(path,{waitUntil:'domcontentloaded'});
    await expect(page.locator('.topbar-name')).toHaveAttribute('href','/index/?lang='+lang);
    await expect(page.locator('.topbar-name')).toHaveText('aapo');
    await expect(page.locator('a[href^="/index/"]')).toHaveCount(1);
    await expect(page.locator('.main-container > .feed')).toHaveCount(0);
  }
  await page.goto('/about/',{waitUntil:'domcontentloaded'});
  await expect(page.locator('.topbar-name')).toHaveAttribute('href','/');
  expect(existsSync(new URL('../../dist/index/archive-build-data.json',import.meta.url))).toBe(false);
  expect(existsSync(new URL('../../worker/ownerIndexArchive.generated.mjs',import.meta.url))).toBe(true);
  expect(Array.isArray(archiveData)).toBe(true);expect((archiveData as unknown[]).length).toBeGreaterThan(0);
  const raw=await request.get('/index/archive-build-data.json');expect(raw.status()).toBe(404);
  const sitemapIndex=await request.get('/sitemap-index.xml');
  for(const [,location] of (await sitemapIndex.text()).matchAll(/<loc>([^<]+)<\/loc>/g)){
    const sitemap=await request.get(new URL(location).pathname);expect(await sitemap.text()).not.toContain('/index/');
  }
});

test('eight approved main icons and geometry fit one view on desktop and phone',async({page})=>{
  expect(ownerIndexIconSelection).toEqual({home:1,current:0,movies:9,music:0,widget:1,viewer:0,lab:1,archive:8,rosa:11});
  expect(ownerIndexIconVariants.movies).toHaveLength(12);expect(archivedOwnerIndexIconVariants.moviesRound2).toHaveLength(12);
  for(const [width,height,columns] of [[1363,936,4],[1120,465,4],[390,844,2],[360,800,2]]){
    await page.setViewportSize({width,height});
    await page.setContent(renderOwnerIndex('fi'));
    const destinations=page.locator('.destination');
    await expect(destinations).toHaveCount(9);
    await expect(page.locator('.destination svg')).toHaveCount(9);
    expect(await destinations.evaluateAll(elements=>elements.map(e=>e.getAttribute('href')))).toEqual(ownerIndexDestinations.map(d=>d.path.startsWith('/index/')?d.path+'?lang=fi':d.path));
    const boxes=await destinations.evaluateAll(elements=>elements.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom};}));
    expect(new Set(boxes.map(b=>b.x)).size).toBe(columns);
    expect(Math.max(...boxes.map(b=>b.b))).toBeLessThanOrEqual(height);
    expect(await page.locator('html').evaluate(el=>el.scrollWidth)).toBeLessThanOrEqual(width);
  }
  for(const path of ['/index','/index/','/index/index.html','/index/archive/','/index/archive-build-data.json',OWNER_INDEX_LOGIN])expect(isOwnerIndexPath(path)).toBe(true);
  for(const path of ['/','/index.html','/current/widget/','/current/movies/manage/','/private-model/'])expect(isOwnerIndexPath(path)).toBe(false);
});


test('Index and Archive reuse the actual homepage chrome in both modes and keep the chosen theme across navigation', async({page})=>{
  // Exercise the real Worker HTML and its strict CSP at the same origin as the
  // public Astro homepage. Only authentication is substituted by this fixture.
  await page.route('**/index/**', async route=>{
    const url=new URL(route.request().url());
    const response=await handleOwnerIndexRequest(new Request(origin+url.pathname+url.search,{headers:{Cookie:OWNER_INDEX_COOKIE+'=test.header.signature'}}),env,async()=>true);
    await route.fulfill({status:response.status,headers:Object.fromEntries(response.headers.entries()),body:await response.text()});
  });
  await page.emulateMedia({reducedMotion:'reduce'});
  const toggle=page.locator('.night-mode-toggle');
  const getChrome=()=>page.evaluate(()=>{
    const css=(selector:string)=>getComputedStyle(document.querySelector(selector)!);
    const header=css('.topbar');
    const nav=css('.topbar-inner');
    return {page:css('body').backgroundColor,ink:css('body').color,bar:header.backgroundColor,
      border:header.borderBottomColor,height:nav.height,padding:nav.paddingLeft,
      logoSize:css('.topbar-name').fontSize,logoColor:css('.topbar-name').color,
      logoFont:css('.topbar-name').fontFamily,languageColor:css('.language-switch').color,
      iconColor:css('.linkedin-link').color,gap:css('.topbar-actions').gap,
      iconWidth:css('.linkedin-icon').width,linkedinPath:document.querySelector('.linkedin-icon path')?.getAttribute('d'),toggleWidth:css('.night-mode-toggle').width};
  });
  for(const [width,height] of [[1363,936],[390,844]]){
    await page.setViewportSize({width,height});
    await page.goto('/',{waitUntil:'domcontentloaded'});
    await expect(toggle).toBeVisible();
    if(await toggle.getAttribute('aria-pressed')!=='true')await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed','true');
    const night=await getChrome();
    expect(night.page).toBe('rgb(32, 42, 52)');
    await page.locator('.topbar-name').click();
    await expect(page.locator('.destination')).toHaveCount(9);
    await expect(toggle).toHaveAttribute('aria-pressed','true');
    await expect.poll(getChrome).toEqual(night);
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed','false');
    await expect(page.locator('html')).not.toHaveClass(/site-night-mode/);
    const day=await getChrome();
    expect(day.page).toBe('rgb(255, 255, 255)');
    await page.getByRole('link',{name:'Archive',exact:true}).click();
    await expect(toggle).toHaveAttribute('aria-pressed','false');
    await expect.poll(getChrome).toEqual(day);
    await page.reload({waitUntil:'domcontentloaded'});
    await expect(toggle).toHaveAttribute('aria-pressed','false');
    await page.locator('.topbar-name').click();
    await expect(toggle).toHaveAttribute('aria-pressed','false');
    await expect.poll(getChrome).toEqual(day);
  }
});

