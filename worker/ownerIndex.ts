import { verifyMoviesOwner, type MoviesEnv } from './movies';
import { OWNER_INDEX_LOGIN, ownerIndexTokens, verifiedOwnerIndexCookie, isOwnerIndexHost } from './ownerIndexSession';
import { renderOwnerArchive, renderOwnerIndex, ownerIndexScriptSources, type OwnerArchiveEntry } from './ownerIndexPage';
import archive from './ownerIndexArchive.generated.mjs';
import type { SiteLanguage } from '../src/config/site';

const headers: Record<string,string> = {
  'Cache-Control':'private, no-store, max-age=0',
  'Vary':'Cookie',
  'X-Robots-Tag':'noindex, nofollow, noarchive',
  'X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'no-referrer',
  'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src " + ownerIndexScriptSources + "; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
};
const indexRoot = '/index';
const archivePath = '/index/archive';
const isLogin = (pathname:string) => pathname===OWNER_INDEX_LOGIN || pathname===OWNER_INDEX_LOGIN+'/';
export const isOwnerIndexPath = (pathname:string) => pathname===indexRoot || pathname.startsWith(indexRoot+'/') || isLogin(pathname);
const redirect = (location:string,cookie?:string) => {
  const h=new Headers(headers);h.set('Location',location);if(cookie)h.append('Set-Cookie',cookie);
  return new Response(null,{status:302,headers:h});
};
const notFound=()=>new Response(null,{status:404,headers});
const notAllowed=()=>new Response(null,{status:405,headers:{...headers,Allow:'GET, HEAD'}});

export async function verifyOwnerIndexRequest(request:Request,env:MoviesEnv,verify=verifyMoviesOwner):Promise<boolean>{
  // No anonymous public header or localStorage value can grant access. Only the existing
  // signed Movies app JWT with the configured exact owner email and non-empty subject.
  if(!isOwnerIndexHost(request))return false;
  for(const token of ownerIndexTokens(request)){
    const candidate=new Request(request.url,{headers:{'cf-access-jwt-assertion':token}});
    if(await verify(candidate,env))return true;
  }
  return false;
}
export async function handleOwnerIndexRequest(request:Request,env:MoviesEnv,verify=verifyMoviesOwner):Promise<Response>{
  if(!isOwnerIndexHost(request))return notFound();
  if(request.method!=='GET'&&request.method!=='HEAD')return notAllowed();
  const url=new URL(request.url);
  const lang:SiteLanguage=url.searchParams.get('lang')==='en'?'en':'fi';
  const home=lang==='en'?'/en/':'/';
  if(isLogin(url.pathname)){
    // This route is under the existing Movies Access policy. Only a verified owner assertion
    // can bootstrap a scoped Index session; do not follow a caller-supplied return URL.
    if(request.method!=='GET'||!await verify(request,env))return notFound();
    const cookie=verifiedOwnerIndexCookie(request);
    if(!cookie)return new Response('Index session unavailable',{status:503,headers});
    return redirect('/index/?lang='+lang,cookie);
  }
  if(!await verifyOwnerIndexRequest(request,env,verify))return redirect(home);
  let html:string;
  if(url.pathname===indexRoot||url.pathname===indexRoot+'/'||url.pathname===indexRoot+'/index.html')html=renderOwnerIndex(lang);
  else if(url.pathname===archivePath||url.pathname===archivePath+'/'||url.pathname===archivePath+'/index.html')html=renderOwnerArchive(lang,archive as OwnerArchiveEntry[]);
  else return notFound();
  return new Response(request.method==='HEAD'?null:html,{status:200,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
}
