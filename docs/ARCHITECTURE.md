# Arkkitehtuuri

Tämä dokumentti kuvaa projektin vakaita vastuurajoja ja ylläpidon kannalta olennaisia periaatteita. Yksittäisten tiedostojen, testien ja animaatioparametrien tarkka nykytila kuuluu ensisijaisesti koodiin ja regressiotesteihin.

## Sivun yhteinen runko

Koko HTML-dokumentin yhteinen runko sijaitsee tiedostossa:

```text
src/layouts/BaseLayout.astro
```

`BaseLayout` keskittää muun muassa:

- yhteisen `<html>`, `<head>` ja `<body>` -rakenteen
- globaalit tyylit
- FI/EN skip-navigation-linkin
- `SiteHeader`-komponentin
- `SiteInteractionLayer`-komponentin erillisenä yhteisenä kerroksena
- Analytics-komponentin
- title-, description-, canonical- ja hreflang-metatiedot
- tavallisten sivujen Open Graph- ja Twitter/X-metatiedot
- tarvittaessa yötilan ennen ensimmäistä maalausta

Etusivu, About-sivu, artikkelisivut ja muut reitit käyttävät yhteistä layoutia silloin, kun niillä ei ole erityistä syytä poiketa siitä. Route-tiedostojen tehtävä pidetään ensisijaisesti reitityksessä ja oikean sivukomponentin käynnistämisessä.

## Sivukomponentit

Keskeiset sivut toteutetaan erillisillä komponenteilla `src/components/`-hakemistossa. Esimerkiksi:

- etusivu käyttää `HomePage.astro`-komponenttia
- About käyttää `AboutPage.astro`-komponenttia
- yksittäiset artikkelit käyttävät `ArticlePage.astro`-komponenttia

FI- ja EN-reittitiedostot eivät saa muodostua toisistaan eriytyviksi rinnakkaisiksi sivutoteutuksiksi ilman erityistä syytä.

## Header ja yhteiset interaktiot

Varsinainen navigaatio sijaitsee tiedostossa:

```text
src/components/SiteHeader.astro
```

Sivuston yhteinen interaktiokerros sijaitsee tiedostossa:

```text
src/components/SiteInteractionLayer.astro
```

`SiteHeader` vastaa varsinaisesta navigaatiosta ja kielenvaihdosta. `SiteInteractionLayer` omistaa sivustonlaajuisen kokeellisen interaktiokerroksen markupin ja käynnistää pienemmät TypeScript-featuret.

Yhteiset selaininteraktiot sijaitsevat pääosin hakemistossa:

```text
src/features/interactions/
```

Tähän kuuluvat esimerkiksi scroll-, GRID-, coordinate-, AREA-, legacy shortcut- ja päivämäärätoiminnot. Dokumentaatiossa ei ylläpidetä täydellistä featuretiedostojen inventaariota. Hakemisto ja testit ovat niiden tarkka lähde.

AREA:n varsinainen tila ja tapahtumankäsittely pidetään yhdessä kanonisessa runtimessa. Valinnainen rasteriesitys ei omista erillistä pointer- tai polygonitilaa. Raskaat tai harvoin tarvittavat riippuvuudet, kuten rasterointikirjasto, ladataan vasta silloin, kun toiminto niitä tarvitsee.

## Artikkelien interaktiivinen grafiikka

`FeedPost.astro` käyttää yhteistä selainmoduulia interaktiivisten grafiikoiden hit-area- ja pointer-käsittelyyn:

```text
src/scripts/postInteractiveGraphics.ts
```

Samaa logiikkaa ei pidä kopioida erikseen jokaiseen artikkelipostaukseen.

## Three.js

Repo käyttää npm-asennettua Three.js:ää yhteisen runtimen kautta:

```text
src/scripts/threeRuntime.ts
```

Yhteinen runtime tarjoaa tarvittavat Three.js-moduulit ja tavallisesti käytetyt apuluokat, kuten orbit-ohjaimet ja GLTF-latauksen. Three.js-komponenttien tulee käyttää tätä yhteistä runtimea eikä erillisiä CDN-tuonteja.

Runtime- ja TypeScript-tyyppiversiot pidetään yhteensopivina. Tarkat versionumerot ovat `package.json`-tiedoston vastuulla eikä niitä toisteta tässä dokumentissa.

## 3D-visualisointien elinkaari

Etusivun ja About-osion keskeiset 3D-visualisoinnit sijaitsevat omissa komponenteissaan. Raskas Three.js- tai GLB-alustus pyritään lykkäämään siihen hetkeen, jolloin visualisointi on oikeasti tulossa näkyviin.

Renderöintisilmukoiden tulee huomioida näkyvyys ja dokumentin aktiivisuus. Kun visualisointi ei ole näkyvissä tai välilehti ei ole aktiivinen, turhaa renderöintiä vältetään silloin kun se voidaan tehdä muuttamatta näkyvää käyttäytymistä.

Kamera-, geometria-, materiaali-, piste-, morph-, damping- ja animaatioparametreja ei muuteta sivuvaikutuksena arkkitehtuuri- tai cleanup-refaktoroinneissa. Regressiotestit suojaavat tarkoituksellista käyttäytymistä.

Interaktiivisten 3D-animaatioiden orbitointia koskeva projektisääntö on `AGENTS.md`-tiedostossa.

## Suojattu 3D-katselu

Yksityinen 3D-katselu käyttää geneeristä `/private-model/`-reittiä. Reitti ei ole julkinen sisältöreitti eikä sitä linkitetä navigaatioon tai indeksoida hakukoneisiin.

Sekä viewer-sivu että mallin `/private-model/model.glb`-vastine kulkevat Cloudflare Worker -kerroksen läpi ennen Static Assets -fallbackia. Worker validoi Cloudflare Accessin `Cf-Access-Jwt-Assertion`-tokenin allekirjoituksen, issuerin, audience-claimin ja voimassaolon ennen kuin se palvelee yhtään private-model-reitin assettia. Puuttuva tai virheellinen Access-konfiguraatio epäonnistuu suljetusti eikä päästä pyyntöä staattisille asseteille.

Varsinainen 3D-malli ei kuulu Git-repositoryyn eikä Astro-buildin julkisiin assetteihin. Malli haetaan vain Workerille sidotusta yksityisestä objektitallennuksesta. Reitti pysyy tarkoituksella käyttökelvottomana, kunnes Cloudflare Access -sovellus, `CF_ACCESS_TEAM_DOMAIN`, `CF_ACCESS_AUD`, `PRIVATE_MODEL_BUCKET`-binding ja `PRIVATE_MODEL_OBJECT_KEY` on asetettu tuotantoympäristöön. Mallin tai tunnistetietojen lisääminen Git-historiaan ei kuulu tähän julkaisureittiin.

Viewer käyttää repositoryn yhteistä npm Three.js -runtimea. Se ei käytä erillistä CDN-runtimea eikä muodosta rinnakkaista 3D-kirjastopinon versiota.

Objektien lähdekortit palvellaan Access-tarkistetusta `/private-model/source-cards.json`-reitistä. Alkuperäiset sidecar-moduulit säilyvät Workerissä, eivät julkisissa Astro-asseteissa. Tavallinen mallilataus laskee SHA-256:n samoista tavuista, jotka GLTFLoader avaa. Kortti edellyttää lisäksi alkuperäistä sisäistä sceneä, solmua, lähdekenttiä ja hierarkiaa. Erikoisnäkymät ja uudet malliversiot eivät peri vanhoja kortteja ilman varmennettua sidontaa. Kortti ei muuta mallia, lähderooleja tai toteuma- ja katselmusmerkintöjä.

D2F:n varmennetut versiosidonnat ovat erillinen aineisto alkuperäisen korttikoosteen rinnalla. Sidonta nimeää version oman solmun ja root-polun sekä tarkistaa alkuperäisen kortin pysyvän lähdeavaimen, lähdetekstin ja linkkien roolit. Lähde-GLB ja julkaisupoiminta varmennetaan kumpikin erikseen. Uuden sidonnan auditointi edellyttää alkuperäisiä GLB-tavuja sekä kohteiden geometrian ja maailmamuunnosten vertailua. Mallitavuja ei tallenneta Git-repositoryyn.

KPH:n kytkin- ja peilikaappikorttien versiosidonnat varmentavat lisäksi valitun osan oman ryhmäjuuren lähde- ja donor-tiedot. Uudemman kytkinversion himmennystoiminto perustuu kirjattuun omistajahavaintoon, kun taas kehyksen fyysiset mitat, tuote ja tarkka asennuspaikka pysyvät avoimina. Alkuperäinen korttimoduuli säilyttää oman versionsa tiedot. KPH-auditointiskripti vertaa 22 kohteen geometriaa, maailmamuunnoksia ja metatietomuutoksia alkuperäiseen SHARED302:een sekä testaa oikeiden GLB:ien ajonaikaisen korttikohdistuksen. Ennakkoon varmennettu poimintasidonta ei rekisteröi tai julkaise mallia.

HI12 on alkuperäisen C80:n rinnalla erikseen SHA-lukittu WORK_TEST-lähde nykyisessä katselimessa (`?hi12=1`). C70/default ja `?c80=1` säilyttävät omat sopimuksensa. Vastaanotto tarkistaa kaikki neljä alkuperäistä sceneä, GLTFLoaderin aktiivisten solmujen parent-polut ja primitiivit sekä HI12:n omat K17- ja SITE-ryhmät. Historiallisia käyttämättömiä nodeja ei ladata sidontaa varten. Lähdekontekstin piilotus jättää K17:n ja SITE:n näkyviin, eikä muuta kameraa. SITE rajataan sisätilan fit-laskennasta. Korvatut umpinaiset G1-massat eivät palaa. Vanhoja lähdekortteja ei siirretä uuteen SHA:han; mallin omat native sourceLinks -viitteet säilyvät.

## Animation Lab

Animation Lab sijaitsee `src/pages/lab/`-reitissä. Uusien interaktiivisten animaatiotutkielmien pariteettisääntö on määritelty `AGENTS.md`-tiedostossa.

Lab toimii erillisenä kokeilu- ja tarkistusympäristönä eikä sen yksittäisten kokeiden täydellistä luetteloa ylläpidetä tässä dokumentissa.

## Current

Henkilökohtainen Current-näkymä sijaitsee reitissä:

```text
/current/
```

Route ja sivukomponentti ovat erillään, ja Current käyttää yhteistä `BaseLayout.astro`-layoutia. Currentia ei linkitetä sivuston päänavigaatioon ilman erillistä päätöstä, ja näkymä pidetään hakukoneilta rajattuna silloin kun se on tarkoitettu henkilökohtaiseksi näkymäksi.

Currentin selainruntimet sijaitsevat omassa `src/features/current/`-kokonaisuudessaan. Ulkoiset datalähteet, päivitysvälit ja moduulikohtaiset regressiosopimukset kuuluvat ensisijaisesti toteutukseen ja testeihin eikä niitä toisteta yksityiskohtaisesti tässä dokumentissa.

Kun ulkoista dataa ei voida hakea selaimesta suoraan esimerkiksi CORS-rajoituksen tai salaisen tunnisteen vuoksi, Current käyttää saman originin palvelinreittiä Cloudflare Worker -kerroksen kautta. Worker-entry sijaitsee tiedostossa:

```text
worker/index.ts
```

Cloudflare Workers Builds käyttää `wrangler.jsonc`-konfiguraatiota. Astro tuottaa edelleen staattisen `dist/`-buildin, joka julkaistaan Worker Static Assets -resursseina. Tavalliset sivupyynnöt palvellaan staattisina assetteina. `worker/index.ts`:n omistamat Current-API-reitit listataan `wrangler.jsonc`:n `assets.run_worker_first`-asetuksessa, jotta Worker käsittelee ne ennen staattisten assettien fallbackia. Worker-entryn reitityksen ja Worker-first-listan pitää pysyä keskenään synkassa.

Rajatut ulkoisen datan handlerit voivat sijaita `functions/`-hakemistossa, mutta hakemisto ei ole Cloudflare Pages Functions -automaattireititys. Worker-entry vastaa varsinaisesta HTTP-reitityksestä. Palvelinhandlerin tehtävä on rajata ja validoida ulkoinen datayhteys sekä tarvittaessa normalisoida, yhdistää tai aggregoida lähdedata vakaaksi saman originin API-sopimukseksi. Käyttöliittymän esitystila, DOM-päivitykset ja näkymäkohtainen selainkäyttäytyminen säilyvät `src/features/current/`-kokonaisuudessa.

Currentin selainpyyntöjen tulee käyttää vakaata saman originin API-osoitetta, kun palvelinreitti tarjoaa tarkoituksellisen HTTP-cache-sopimuksen. Turhaa query-parametripohjaista cachebustia ei lisätä päälle, ellei lähde tai ominaisuus sitä nimenomaisesti vaadi.

## Analytics

Google Analyticsin yhteinen komponentti on:

```text
src/components/Analytics.astro
```

Analytics liitetään yhteisen layoutin kautta eikä Googlen `gtag`-koodia lisätä erikseen sivuille. Seuranta käynnistyy vasta käyttäjän hyväksynnän jälkeen.

Sivuston yhteiset analytiikka- ja muut asetukset sijaitsevat tiedostossa:

```text
src/config/site.ts
```

## SEO ja metatiedot

Yhteisiä title-, description-, canonical- ja hreflang-kenttiä sekä tavallisten sivujen Open Graph- ja Twitter/X-metatietoja käsittelee `BaseLayout.astro`.

Artikkelisivut muodostavat artikkelikohtaiset metatiedot ja rakenteisen datan `ArticlePage.astro`-komponentissa.

Astro generoi sitemapin `@astrojs/sitemap`-integraatiolla. Robots-tiedosto sijaitsee `public/robots.txt`-polussa.

Yhteinen meta-kuva määritellään sivuston yhteisissä asetuksissa. Artikkelien sisältökuvat ovat eri asia kuin sosiaalisen median meta-kuva.

## Tyylien omistajuus

Sivuston yhteiset tyylit sijaitsevat tiedostossa:

```text
src/styles/global.css
```

Komponenteilla on lisäksi omia Astro-tyylejä. Globaalien selectorien ja komponenttikohtaisten overridejen omistajuus pidetään mahdollisimman selkeänä.

Refaktoroinnissa poistetaan vain todistetusti kuollut tai päällekkäinen CSS. Cleanupia ei yhdistetä tarkoituksettomaan visuaaliseen muutokseen.

## Testaus arkkitehtuurin suojana

Playwright-regressiot sijaitsevat hakemistossa:

```text
tests/e2e/
```

Testit suojaavat erityisesti:

- sivujen keskeistä rakennetta ja lokalisaatiota
- saavutettavuutta
- reduced motion -käyttäytymistä
- SEO- ja metadata-sopimuksia
- mobiilinäkymiä
- interaktiivisia 3D- ja selainominaisuuksia
- suorituskyvyn kannalta tarkoituksellisia latausratkaisuja

Dokumentaatiossa ei ylläpidetä täydellistä testitiedostojen tai yksittäisten assertioiden luetteloa. Testikoodi on niiden tarkka lähde.

## Dokumentoinnin periaate

Tämä dokumentti päivitetään, kun projektin arkkitehtuurin vastuuraja tai pysyvä ylläpitoperiaate muuttuu.

Sitä ei tarvitse päivittää esimerkiksi silloin, kun:

- lisätään uusi regressiotesti olemassa olevan testistrategian sisään
- lisätään uusi komponentti olemassa olevaan arkkitehtuuriin
- muutetaan yksittäisen animaation parametria
- tehdään paikallinen CSS-korjaus
- refaktoroidaan toteutusta muuttamatta omistajuutta tai julkista sopimusta

Näissä tapauksissa koodi ja testit ovat ensisijainen dokumentaatio.


## Movies shortlist and owner library

`/current/movies/` redirects to the owner's Access-protected management page; `/current/movies/shortlist/` remains the shareable public shortlist using the same-origin `GET /api/current/movies` endpoint. The old `/current/leffailta/` alias continues to serve the public shortlist. `/current/movies/manage/` and its library API are separately Access-gated and verify the signed JWT audience and exact owner email at the Worker. Neither the full CSV nor imported private notes/personal ratings belong in the repository or public assets.

The dedicated private R2 binding `MOVIES_BUCKET` stores a versioned catalog at `library-v1.json`. Updates require the owner's same-origin POST and the last read R2 ETag; conditional writes prevent concurrent edits from overwriting one another. Only shortlist entries and their public display properties are exposed publicly. CSV imports merge by IMDb ID and preserve shortlist/watched/dismissed state; recommendation JSON can add or promote library entries to Suggestions. The private Suggestions view groups entries into Top Picks (new discoveries imported with `kind: 'discovery'`) and From Your Watchlist (legacy and ordinary suggestions). Verified IMDb Watchlist CSV sync is additive: new titles enter Library; existing discoveries gain confirmed IMDb membership without changing their status, metadata, poster or provenance. Confirmed discoveries are eligible for From Your Watchlist and the Watchlist tab, not outside-list Top Picks. No removal in either direction is inferred from absence. Discovery provenance is saved in R2; importing that group preserves existing owner status and artwork, and public shortlist responses omit provenance. Top Picks cards have a separate private IMDb Watchlist queue. The owner can queue or cancel discoveries and confirm a saved item only after IMDb verifies the addition; the queue does not change shortlist, watched or dismissal status and neither queue nor confirmation state is exposed by the public endpoint. The app does not call an undocumented IMDb API or store IMDb login credentials. Owner cards show labeled IMDb and List bookmarks in opposite top corners; queued IMDb requests remain visibly pending, and poster editing is no longer exposed in the card UI (automatic lookup remains under Library tools). Removing a shortlist entry returns it to Library, and dismissing a suggestion does not mark it watched. Poster URLs are restricted to the JustWatch and TMDB image CDN formats. The private library API can resolve missing posters by existing IMDb IDs through TMDB’s `/find` endpoint in batches of at most eight, using a production-only `MOVIES_TMDB_READ_TOKEN`. The owner view automatically looks up visible missing posters and new imports; Fill missing posters runs a resumable batch pass. Existing artwork and watch decisions are never overwritten by lookups. Definitive misses are retried after 30 days; temporary errors stop the pass without discarding completed results. The public API never performs lookups or returns lookup metadata. TMDB attribution is displayed in Movies credits.

Deployment prerequisites: private Standard R2 bucket `movies-library`; Access app covering management path and all descendants; existing `CF_ACCESS_TEAM_DOMAIN` plus server-only `CF_MOVIES_ACCESS_AUD` and `MOVIES_OWNER_EMAIL`. Do not enable public bucket access, reuse a private-model service-token audience, or add owner identity to browser content. Verify unauthorized management/API requests fail before importing real data. Public shortlist is intentionally noindex, not an access boundary.

### Movies: Gizmo / Gizmo Edition

The owner-only Movies management UI has a Gizmo tab and a six-title rotating section in Suggestions. Metadata, compatibility component scores, and Gizmo-specific feedback live in the separate private R2 object `gizmo-v1.json`, behind the same Movies Access/JWT check at `/current/movies/manage/api/gizmo`. It never appears in the public shortlist payload. Gizmo JSON imports use validated IMDb IDs and weighted compatibility (35/25/20/10/10); feedback and watched state are independent of the owner's personal library. An explicit IMDb or List bookmark may add a new Gizmo title to the personal catalog without copying Gizmo metadata. Do not store user taste data in repository assets. Existing owner choices remain unchanged unless explicitly selected.

## Owner Index and article archive

The existing bilingual homepage `aapo` brand link is the unobtrusive entry to `/index/?lang=fi|en`. The Worker returns unauthenticated visitors to the corresponding homepage, without presenting a login prompt or exposing the Index. The public About link and other navigation stay unchanged. Only the exact configured human Movies owner (signed JWT issuer, audience, validity, signature, nonempty subject and owner email) is eligible; the shared Gizmo audience/guest, Viewer service tokens, unsigned cookies, and other hosts do not grant access. The existing Movies management HTML GET silently issues a host-only, HttpOnly, Secure, SameSite=Lax Index cookie scoped to `/index`, valid no longer than the signed Access token and at most eight hours. An owner may also bootstrap deliberately at `/current/movies/manage/index-login` through the existing Movies Access policy. The Index revalidates the signed token on every request, fails closed, emits private/no-store/noindex/no-referrer headers, and never forwards callers to an arbitrary redirect target. No new Cloudflare Access application or change to the Viewer/Movies/Gizmo access policy is required.

The approved Index is eight equal primary icons, four by two on desktop and two by four on mobile: Public (house), Current (graph), Movies (two-tone clapperboard), Widget (full top row), Viewer (isometric cube), Lab (flask), Archive (two-tone archive box), Rosa (round rabbit head). No subordinate icons, extra title, or extra public navigation item. The complete selectable SVG library and earlier alternatives remain in `src/config/ownerIndexIcons.ts`; the Worker renders only the selected fragments. Keep the 24-unit Viewer-style icon grammar; future changes use an owner-approved visual review. The private HTML consumes the actual homepage global/header/night-mode source CSS and theme toggle scripts from a build-generated Worker module; the day/night selection shares `aapopihkala-night-mode` with the public homepage. Only the two exact build-hashed theme scripts are permitted by the private CSP. Keep header dimensions, typography, palette and theme state aligned on desktop and mobile, without changing the icon grid or access boundary.

The private Archive renders all previously published localized article text and sources directly from the canonical Astro collection, with links to Lab for interactive graphics. Astro's build-only export is removed from `dist` in the build completion hook and written to the ignored Worker bundle ES module; no raw archive asset, public article route, analytics, or public sitemap entry is added. Drafts remain excluded. Existing destination authorization boundaries are unchanged.
