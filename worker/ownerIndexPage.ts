import { site, type SiteLanguage } from '../src/config/site';
import { ownerIndexIcon, type OwnerIndexIcon } from '../src/config/ownerIndexIcons';

type LocalizedArticle = {title:string;intro:string;perspective:string[];tags:string[];graphicAlt?:string};
type ArchiveSource = {url:string;fi:{name:string;linkText:string;title:string};en:{name:string;linkText:string;title:string}};
export type OwnerArchiveEntry = {slug:string;publishedAt:string;fi:LocalizedArticle;en:LocalizedArticle;sources:ArchiveSource[];graphic?:string;interactiveGraphic?:string};

export const ownerIndexDestinations: ReadonlyArray<{key:OwnerIndexIcon;label:string;path:string}> = [
  {key:'home',label:'Public',path:'/'},
  {key:'current',label:'Current',path:'/current/'},
  {key:'movies',label:'Movies',path:'/current/movies/manage/'},
  {key:'widget',label:'Widget',path:'/current/widget/'},
  {key:'viewer',label:'Viewer',path:'/private-model/'},
  {key:'lab',label:'Lab',path:'/lab/'},
  {key:'archive',label:'Archive',path:'/index/archive/'},
  {key:'rosa',label:'Rosa',path:'/pupu/'},
];

const entities: Record<string,string> = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc = (value:string) => value.replace(/[&<>"']/g, c => entities[c] ?? c);
const webUrl = (value:string) => {
  try { const url=new URL(value); return ['https:','http:'].includes(url.protocol)?url.href:null; }
  catch { return null; }
};
const safeImage = (value:string|undefined) => value && /^\/(?!\/)[^?#\\]*$/.test(value) ? value : null;

const style = `
:root{color-scheme:dark;--page:#151815;--ink:#dddcd3;--muted:#a6aaa0;--line:#3a453c;--bar:#1c211c;--icon-ink:#f7f8f9;--icon-muted:#a3b0b7;--icon-fill:#8597a3;--icon-hover:#303840}
*{box-sizing:border-box}body{margin:0;background:var(--page);color:var(--ink);font:16px/1.5 system-ui,-apple-system,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,summary:focus-visible{outline:2px solid var(--icon-muted);outline-offset:3px}
.topbar{height:56px;border-bottom:1px solid var(--line);background:var(--bar)}.topbar nav{max-width:896px;height:100%;margin:auto;padding:0 32px;display:flex;align-items:center;justify-content:space-between}.brand{font:20px/1 "Times New Roman",Times,serif;color:var(--muted);padding:8px 0}.actions{display:flex;gap:18px;align-items:center;margin-right:64px}.actions a{color:var(--muted);padding:8px 0;font:18px "Times New Roman",Times,serif}.actions svg{display:block;width:19px;height:19px}.topbar a:hover{color:var(--ink)}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
main.index{max-width:620px;margin:auto;padding:27px 25px 28px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.item{min-width:0;min-height:105px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:7px;display:grid;align-content:stretch}.item:nth-child(4n){border-right:0}.item:nth-child(n+5){border-bottom:0}
.destination{width:100%;display:grid;align-content:center;justify-items:center;gap:8px;min-height:94px;padding:10px 0;border:1px solid transparent;color:var(--ink)}.destination:hover,.destination:focus-visible{background:var(--icon-hover);border-color:var(--icon-muted)}
.glyph{width:40px;height:40px;display:block;fill:none;stroke:var(--icon-ink);stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}.glyph .face{fill:var(--icon-fill);stroke:none;opacity:.48}.glyph .solid{fill:var(--icon-ink);stroke:none}.glyph .detail{stroke:var(--icon-muted)}.destination[data-icon="movies"] .glyph,.destination[data-icon="widget"] .glyph,.destination[data-icon="archive"] .glyph,.destination[data-icon="rosa"] .glyph{stroke-width:1.35}
.label{font:400 13px/1.1 system-ui,sans-serif;letter-spacing:.015em}
main.archive{max-width:768px;margin:auto;padding:32px 32px 60px}.archive-top{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:var(--muted)}.archive h1{font:400 42px/1.1 "Times New Roman",Times,serif;margin:23px 0 24px}.archive-list{border-top:1px solid var(--line)}.archive details{border-bottom:1px solid var(--line)}.archive summary{cursor:pointer;min-height:44px;padding:12px 0}.archive summary time{color:var(--muted);font:12px ui-monospace,monospace;display:block}.article{padding:0 0 24px}.article p{line-height:1.75;color:var(--ink)}.article h2{font-size:15px;margin-top:24px;color:var(--muted)}.article a{color:var(--icon-muted);text-decoration:underline;text-underline-offset:3px}.article img{max-width:100%;height:auto}.article ul{padding-left:20px}
@media(max-width:620px){.topbar{height:48px}.topbar nav{padding:0 18px}.actions{margin-right:0;gap:15px}main.index{padding:16px 18px 24px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.item:nth-child(n){min-height:88px;padding:3px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}.item:nth-child(2n){border-right:0}.item:nth-child(n+7){border-bottom:0}.destination{min-height:83px;padding:4px 0;gap:5px}.glyph{width:37px;height:37px}main.archive{padding:24px 18px 50px}}
@media(max-width:355px){main.index{padding-inline:12px}}
`;
function localePath(path:string,lang:SiteLanguage) {
  return path==='/' ? site.languages[lang].homePath : path.startsWith('/index/') ? path+'?lang='+lang : path;
}
function header(lang:SiteLanguage, archive:boolean) {
  const other=lang==='fi'?'en':'fi';
  const self=archive?'/index/archive/':'/index/';
  return `<header class="topbar"><nav aria-label="${lang==='fi'?'Päänavigaatio':'Main navigation'}"><a class="brand" href="${site.languages[lang].homePath}" aria-label="${lang==='fi'?'Aapo Pihkalan etusivu':'Aapo Pihkala homepage'}">aapo</a><div class="actions"><a href="${self}?lang=${other}" lang="${other}" aria-label="${other==='en'?'English':'Suomeksi'}">${other}</a><a href="${site.linkedinUrl}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17A1.5 1.5 0 0022 20.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 116.5 4.75a1.75 1.75 0 010 3.5zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93-1.04 0-1.62.7-1.62 1.68V19h-3v-9h2.9v1.3c.4-.7 1.3-1.53 2.93-1.53 2.09 0 3.17 1.38 3.17 4V19z"/></svg></a></div></nav></header>`;
}
function page(lang:SiteLanguage,title:string,body:string,archive=false) {
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>${title} | Aapo Pihkala</title><link rel="icon" type="image/svg+xml" href="/favicon.svg"><style>${style}</style></head><body>${header(lang,archive)}${body}</body></html>`;
}
export function renderOwnerIndex(lang:SiteLanguage) {
  const links=ownerIndexDestinations.map(({key,label,path})=>`<div class="item"><a class="destination" data-icon="${key}" href="${localePath(path,lang)}" aria-label="${label}"><svg class="glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ownerIndexIcon(key)}</svg><span class="label">${label}</span></a></div>`).join('');
  return page(lang,'Index',`<main class="index"><h1 class="sr-only">Index</h1><nav aria-label="Index" class="grid">${links}</nav></main>`);
}
export function renderOwnerArchive(lang:SiteLanguage,articles:readonly OwnerArchiveEntry[]) {
  const fi=lang==='fi';
  const title=fi?'Arkisto':'Archive';
  const body=articles.map(entry=>{
    const article=entry[lang];
    const sources=entry.sources.map(source=>{
      const url=webUrl(source.url);
      return url?`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(source[lang].name)} — ${esc(source[lang].linkText)}</a></li>`:'';
    }).join('');
    const image=safeImage(entry.graphic);
    const graphic=image?`<img src="${esc(image)}" alt="${esc(article.graphicAlt ?? '')}" loading="lazy">`:'';
    return `<details id="${esc(entry.slug)}"><summary>${esc(article.title)}<time datetime="${esc(entry.publishedAt)}">${esc(entry.publishedAt.slice(0,10))}</time></summary><article class="article"><p>${esc(article.intro)}</p>${article.perspective.map(p=>`<p>${esc(p)}</p>`).join('')}${graphic}${entry.interactiveGraphic?`<p><a href="/lab/">${fi?'Interaktiiviset grafiikat: Lab':'Interactive graphics: Lab'}</a></p>`:''}<h2>${fi?'Lähteet':'Sources'}</h2><ul>${sources}</ul></article></details>`;
  }).join('');
  return page(lang,title,`<main class="archive"><div class="archive-top"><a href="/index/?lang=${lang}">Index</a><span>${articles.length} ${fi?'artikkelia':'articles'}</span></div><h1>${title}</h1><div class="archive-list">${body}</div></main>`,true);
}
