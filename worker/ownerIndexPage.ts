import { site, type SiteLanguage } from '../src/config/site';
import { ownerIndexIcon, type OwnerIndexIcon } from '../src/config/ownerIndexIcons';
import generatedChrome from './ownerIndexChrome.generated.mjs';

const chrome = generatedChrome as { css:string; toggleMarkup:string; bootScript:string; toggleScript:string; scriptHashes:string[] };
export const ownerIndexScriptSources = chrome.scriptHashes.map(hash => `'${hash}'`).join(' ');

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
:root{--icon-ink:var(--ink);--icon-muted:var(--stone-light);--icon-fill:var(--lichen);--icon-hover:var(--bar);--index-rule:var(--line)}
html.site-night-mode{--index-rule:var(--line-soft)}
body{min-height:100vh}
.destination,.archive-top a{text-decoration:none}
.destination:focus-visible,summary:focus-visible{outline:2px solid var(--lichen);outline-offset:3px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
main.index{max-width:620px;margin:auto;padding:27px 25px 28px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--index-rule);border-bottom:1px solid var(--index-rule)}
.item{min-width:0;min-height:105px;border-right:1px solid var(--index-rule);border-bottom:1px solid var(--index-rule);padding:7px;display:grid;align-content:stretch}.item:nth-child(4n){border-right:0}.item:nth-child(n+5){border-bottom:0}
.destination{width:100%;display:grid;align-content:center;justify-items:center;gap:8px;min-height:94px;padding:10px 0;border:1px solid transparent;color:var(--ink)}.destination:hover,.destination:focus-visible{background:var(--icon-hover);border-color:var(--icon-muted)}
.glyph{width:40px;height:40px;display:block;fill:none;stroke:var(--icon-ink);stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}.glyph .face{fill:var(--icon-fill);stroke:none;opacity:.48}.glyph .solid{fill:var(--icon-ink);stroke:none}.glyph .detail{stroke:var(--icon-muted)}.destination[data-icon="movies"] .glyph,.destination[data-icon="widget"] .glyph,.destination[data-icon="archive"] .glyph,.destination[data-icon="rosa"] .glyph{stroke-width:1.35}
.label{font:400 13px/1.1 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;letter-spacing:.015em}
main.archive{max-width:768px;margin:auto;padding:32px 32px 60px}.archive-top{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:var(--stone)}.archive h1{font:400 42px/1.1 "Times New Roman",Times,serif;margin:23px 0 24px}.archive-list{border-top:1px solid var(--index-rule)}.archive details{border-bottom:1px solid var(--index-rule)}.archive summary{cursor:pointer;min-height:44px;padding:12px 0}.archive summary time{color:var(--stone);font:12px ui-monospace,monospace;display:block}.article{padding:0 0 24px}.article p{line-height:1.75;color:var(--ink)}.article h2{font-size:15px;margin-top:24px;color:var(--stone)}.article a{color:var(--moss-deep);text-decoration:underline;text-underline-offset:3px}.article img{max-width:100%;height:auto}.article ul{padding-left:20px}
@media(max-width:620px){main.index{padding:16px 18px 24px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.item:nth-child(n){min-height:88px;padding:3px;border-right:1px solid var(--index-rule);border-bottom:1px solid var(--index-rule)}.item:nth-child(2n){border-right:0}.item:nth-child(n+7){border-bottom:0}.destination{min-height:83px;padding:4px 0;gap:5px}.glyph{width:37px;height:37px}main.archive{padding:24px 18px 50px}}
@media(max-width:355px){main.index{padding-inline:12px}}
`;
function localePath(path:string,lang:SiteLanguage) {
  return path==='/' ? site.languages[lang].homePath : path.startsWith('/index/') ? path+'?lang='+lang : path;
}
function header(lang:SiteLanguage, archive:boolean) {
  const fi=lang==='fi';
  const other=fi?'en':'fi';
  const self=archive?'/index/archive/':'/index/';
  // Match SiteHeader.astro's class names so the actual Astro styles apply.
  const toggle=chrome.toggleMarkup.replace('aria-label={label}', 'aria-label="'+(fi?'Yötila':'Night mode')+'"');
  return `<header class="topbar"><nav class="topbar-inner" aria-label="${fi?'Päänavigaatio':'Main navigation'}"><a class="topbar-name" href="${site.languages[lang].homePath}" aria-label="${fi?'Aapo Pihkalan etusivu':'Aapo Pihkala homepage'}">aapo</a><div class="topbar-actions">${toggle}<a class="language-switch" href="${self}?lang=${other}" lang="${other}" hreflang="${other}" aria-label="${fi?'English':'Suomeksi'}">${other.toUpperCase()}<span class="language-switch__meta" aria-hidden="true">${fi?'FI → EN / LANG 02':'EN → FI / LANG 01'}</span></a><a class="linkedin-link" href="${site.linkedinUrl}" target="_blank" rel="noopener noreferrer" aria-label="${fi?'Aapo Pihkala LinkedInissä':'Aapo Pihkala on LinkedIn'}" title="LinkedIn"><svg class="linkedin-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17a1.5 1.5 0 001.5 1.5h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93a1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"/></svg></a></div></nav></header>`;
}
function page(lang:SiteLanguage,title:string,body:string,archive=false) {
  return `<!doctype html><html lang="${lang}" class="site-night-mode"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>${title} | Aapo Pihkala</title><link rel="icon" type="image/svg+xml" href="/favicon.svg"><script>${chrome.bootScript}</script><style>${chrome.css}\n${style}</style></head><body>${header(lang,archive)}${body}<script>${chrome.toggleScript}</script></body></html>`;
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
