# aapopihkala.fi

Aapo Pihkalan henkilökohtainen kaksikielinen Astro-sivusto.

Sivusto:

- https://aapopihkala.fi/
- https://aapopihkala.fi/en/

## Teknologia

- Astro
- Astro Content Collections
- TypeScript
- Three.js
- Playwright
- Cloudflare Workers
- `@astrojs/sitemap`
- Google Analytics 4

## Ympäristövaatimus

Projektin Node-vaatimus on:

```text
Node.js >= 24.20.0
```

Versiovaatimus on määritelty `package.json`-tiedoston `engines`-kentässä.

## Kehitys paikallisesti

Asenna lukitut riippuvuudet:

```bash
npm ci
```

Käynnistä kehityspalvelin:

```bash
npm run dev
```

Aja Astron staattiset tarkistukset:

```bash
npm run check
```

Tee tuotantobuild:

```bash
npm run build
```

Aja selainregressiotestit:

```bash
npm run test:e2e
```

Playwright käynnistää testipalvelimen automaattisesti `playwright.config.ts`-asetusten mukaan.

## Riippuvuudet ja lockfile

Repo sisältää `package-lock.json`-tiedoston.

Käytä normaalisti:

```bash
npm ci
```

`npm install` voi päivittää lockfilea, joten sitä käytetään vain silloin, kun riippuvuuksia tarkoituksella lisätään tai päivitetään.

## CI

GitHub Actions -workflow sijaitsee tiedostossa:

```text
.github/workflows/build-check.yml
```

Workflow ajetaan:

- pushissa `main`-haaraan
- pull requestissa kohti `main`-haaraa
- manuaalisesti `workflow_dispatch`-ajona

Rakennusvaiheen CI on tarkoituksella nopea ennen mergeä:

- pelkkä projektidokumentaatio (`README.md`, `AGENTS.md`, `CHATGPT.md`, `ROADMAP.md`, `docs/**`) saa minimaalisen onnistuneen `build`-tarkistuksen ilman Node-, build- tai Playwright-vaiheita
- vain `.css`-tiedostoja muuttavat pull requestit ajavat `npm ci` ja `npm run build`, mutta ohittavat `npm run check` -vaiheen
- muut suoritettavat pull requestit ajavat `npm ci`, `npm run check` ja `npm run build`
- ennen mergeä ajettavat selaintestit valitaan muuttuneiden tiedostojen perusteella skriptillä `.github/scripts/select-browser-tests.sh`: osion muutokset ajavat kyseisen osion tarkistukset, yhteiset riippuvuudet ja tuntemattomat Current-tiedostot laajemman tarkistusjoukon
- koko Playwright-regressiosarja ei blokkaa pull requestin mergeä rakennusvaiheessa

CSS-only-muutoksessa tuotantobuild on edelleen blokkaava ennen mergeä. Muissa suoritettavissa muutoksissa sekä `npm run check` että tuotantobuild ovat blokkaavia. Chromium asennetaan PR:ssä vain, kun valitsin palauttaa selaintestejä. Muutettujen osioiden testit yhdistetään ilman duplikaatteja. Muutettu olemassa oleva selaintesti ajetaan myös yksinään. Valitsimen kevyt regressiotarkistus ajetaan Pythonilla ilman Node- tai selainasennusta.

Omistajan samasta repositoriosta avaamat ei-draft pull requestit squash-mergataan automaattisesti heti onnistuneen pakollisen `build`-tarkistuksen jälkeen. Jos strict `main` -sääntö toteaa tavallisen omistajan PR:n jääneen jälkeen, workflow päivittää tarkan headin kerran ja odottaa uutta aitoa `pull_request`-tarkistusta. GitHub voi edellyttää omistajan hyväksyntää; workflow-tiedostoja muuttava tai uudelleen vanhentunut botin päivittämä PR päivitetään valtuutetulla identiteetillä. `workflow_dispatch` on vain `main`-validointiin: sen tarkistukset eivät täytä PR:n pakollista build-ehtoa. Älä käynnistä korvaavaa replay-buildia, joka voi syrjäyttää oikean PR-ajon.

**Automaation luomien PR:ien hyväksyntäpoikkeus:** Jos GitHub Actionsin `GITHUB_TOKEN` luo tai päivittää pull requestin, GitHub voi merkitä `pull_request`-workflow'n tilaan `action_required` ennen ensimmäistäkään jobia. Tämä on hyväksyntäportti, ei epäonnistunut testi. Repositorion kirjoitusoikeuden haltija hyväksyy odottavan ajon PR:n tai Actions-ajon **Approve workflows to run** -toiminnolla; hyväksynnän ja onnistuneen vaaditun `build`-tarkistuksen jälkeen normaali automerge voi jatkua. Älä merkitse hyväksyntää odottavaa PR:ää CI-hyväksytyksi, äläkä korvaa PR-kohtaista pre-merge-CI:tä onnistuneella `main`- tai tuotantosmokella.

Automaattinen merge käynnistää erikseen täyden `workflow_dispatch`-validoinnin `main`-haaraan. Tämä ajo suorittaa staattiset tarkistukset, tuotantobuildin, Chromium-asennuksen ja koko Playwright-regressiosarjan, joten mergeä seuraava selainregressio ei riipu tokenilla tehdyn mergen push-triggeristä. Dispatchin jälkeen workflow yrittää poistaa onnistuneesti mergetyn owner-branchin. Branchin poistovirhe ei muuta jo onnistunutta mergeä epäonnistuneeksi, ja varsinainen historia säilyy Git-historiassa sekä mergetyssä pull requestissa.

Erillinen `.github/workflows/current2-live-data-smoke.yml` toimii Currentin post-merge-tuotantosmokena. Se käynnistyy `main`-pushissa ja owner-PR:n automergen jälkeen eksplisiittisenä `workflow_dispatch`-ajona. Vakioitu concurrency peruu päällekkäisen vanhemman ajon. Smoke odottaa tarvittaessa Cloudflare-deployta lyhyillä uusintayrityksillä ja tarkistaa tuotannosta Current-portfolion 19 riviä ja vaaditut tuottojaksot, market macro -syötteen keskeiset Euribor- ja aikasarjasopimukset sekä Liiga-syötteen lähteen, upstreamin, 17 joukkueen rakenteen ja Ilves-yhteenvedon johdonmukaisuuden. Live-smoke on post-merge-tarkistus eikä se hidasta tai blokkaa pull requestin mergeä.

Jos samaan pull requestiin tai refiin tulee uusi commit vanhan CI-ajon ollessa kesken, vanhentunut ajo perutaan automaattisesti.

Rakennusvaiheen tavallinen ChatGPT-päivitystehtävä päättyy onnistuneeseen pakolliseen CI:hin ja automergeen. Täyttä jälkivalidointia tai Cloudflare-julkaisua ei odoteta oletuksena. Vastauksessa erotetaan yhdistetty muutos, tarkistettu tuotantojulkaisu ja taustalle jääneet tarkistukset. Jälkitarkistuksen korjaustehtävässä tai erikseen pyydetyssä tuotantovarmennuksessa odotetaan kyseinen tulos.

Jos `main`-haaran selainregressio tai Currentin live-data-smoke epäonnistuu, epäonnistuminen tutkitaan ja todellinen regressio korjataan erillisellä jatkomuutoksella. Selainregressioiden `test-results/`-aineisto tallennetaan CI-artifaktiksi silloin, kun se on saatavilla.

## Testaus

Playwright-regressiot sijaitsevat hakemistossa:

```text
tests/e2e/
```

Ne suojaavat muun muassa sivujen rakennetta, FI/EN-lokalisaatiota, saavutettavuutta, reduced motion -käyttäytymistä, SEO-metatietoja, mobiilinäkymiä sekä interaktiivisia selain- ja 3D-ominaisuuksia.

Testikoodi on yksittäisten regressiosopimusten tarkka lähde. README:ssa ei ylläpidetä täydellistä testitiedostojen tai assertioiden luetteloa.

## Cloudflare

Tuotanto julkaistaan Cloudflare Workers Builds -integraatiolla. Projektin asetukset käyttävät:

```text
Build command: npm run build
Deploy command: npx wrangler deploy
Version command: npx wrangler versions upload
Root directory: /
Production branch: main
```

`wrangler.jsonc` on deployn kanoninen konfiguraatio. Astro tuottaa staattisen sivuston `dist/`-hakemistoon, jonka Wrangler julkaisee Worker Static Assets -resursseina. Worker-entry sijaitsee tiedostossa `worker/index.ts`.

Tavalliset sivupyynnöt palvellaan staattisista asseteista. Palvelinlogiikka ajetaan vain erikseen määritetyille Currentin API-reiteille, kuten pörssisähkö-, markkina-, uutis- ja Liiga-reiteille. Selain hakee nämä saman originin reitit, ja Worker hakee tai normalisoi varsinaisen datan ulkoisista lähteistä.

GitHub Actionsin Build check ja Cloudflaren tuotantodeploy ovat eri vaiheita. CI tarkistaa repomuutoksen ja Cloudflare julkaisee tuotantoversion oman Workers Builds -integraationsa mukaisesti. Currentin erillinen live-data-smoke tarkistaa julkaistut tuotanto-API:t post-merge-vaiheessa eikä korvaa Cloudflaren deploy-mekanismia.

## Projektin rakenne

Keskeiset hakemistot ja deploy-tiedostot:

```text
worker/                  Cloudflare Worker -entry ja palvelinreititys
functions/               Worker-puolen rajatut palvelinhandlerit
wrangler.jsonc           Cloudflare Workers -deploykonfiguraatio
src/components/          sivu- ja käyttöliittymäkomponentit
src/features/            selainruntimejen feature-moduulit
src/layouts/             yhteiset layoutit
src/scripts/             yhteiset selain- ja Three.js-runtimet
src/config/              sivuston yhteiset asetukset
src/content/posts/       artikkelien Markdown-tiedostot
src/pages/               Astro-reitit
src/styles/              globaalit tyylit
tests/e2e/               Playwright-regressiot
public/                  staattiset lähdeassetit
dist/                    Astron generoima build-output
```

Tarkempi arkkitehtuurin omistajuus kuvataan `docs/ARCHITECTURE.md`-tiedostossa. Dokumentaatiossa ei ylläpidetä täydellistä tiedostopuuta, koska koodipohja muuttuu usein.

## Sisältö

Uudet artikkelit tehdään hakemistoon:

```text
src/content/posts/
```

Valmis tekninen pohja löytyy tiedostosta:

```text
src/content/post-template.md
```

Artikkelien rakenne validoidaan tiedostossa:

```text
src/content.config.ts
```

FI- ja EN-versiot ovat saman artikkelin kaksi kieliversiota ja ne pidetään sisällöllisesti synkassa.

Tarkemmat kirjoitus-, lähde-, meta description-, kuva- ja julkaisuohjeet ovat tiedostossa `docs/CONTENT.md`.

## Sivuston yhteiset asetukset

Yhteiset asetukset sijaitsevat tiedostossa:

```text
src/config/site.ts
```

Siellä määritellään muun muassa sivuston perustiedot, tuotanto-URL, analytiikan asetukset, yhteinen meta-kuva ja kieliasetukset.

## SEO

Astro generoi sitemapin `@astrojs/sitemap`-integraatiolla.

Sitemap:

```text
https://aapopihkala.fi/sitemap-index.xml
```

Robots-tiedosto:

```text
public/robots.txt
```

Yhteisiä metatietoja käsitellään keskitetysti layoutissa. Artikkelisivut muodostavat omat artikkelikohtaiset metatietonsa ja `BlogPosting`-rakenteisen datan.

## Current

Repo sisältää myös henkilökohtaisen Current-näkymän reitissä:

```text
/current/
```

Current käyttää projektin yhteistä layoutia mutta on erillinen, päänavigaatiosta piilotettu näkymä. Sen arkkitehtuuriperiaatteet kuvataan `docs/ARCHITECTURE.md`-tiedostossa.

## Projektidokumentaatio

- `CHATGPT.md` - kompakti tehtäväkartta, joka ohjaa repository-työn suoraan relevantteihin lähteisiin ja testeihin
- `docs/ARCHITECTURE.md` - arkkitehtuurin vastuurajat ja ylläpitoperiaatteet
- `docs/CONTENT.md` - artikkelien kirjoittaminen ja julkaiseminen
- `AGENTS.md` - projektin pysyvät kehityssäännöt
- `ROADMAP.md` - ajantasainen jatkokehityksen työlista

## Työn jatkuvuus

GitHub toimii projektin pysyvänä muistina. Uuden työsession ei pidä olla riippuvainen aiempien chat-keskustelujen kontekstista.

Ennen merkittävää repository-muutosta `CHATGPT.md` toimii ensimmäisenä tehtäväkarttana. Sen perusteella tarkistetaan tehtävään liittyvät `docs/`-tiedostot, tarvittaessa `ROADMAP.md`, viimeisimmät relevantit pull requestit sekä varsinainen koodi ja testit. `README.md` luetaan silloin, kun tehtävä koskee setupia, komentoja, CI:tä, deployta tai projektin yleiskuvaa, eikä sitä tarvitse avata jokaisessa rajatussa toteutusmuutoksessa.

Merkittävän pull requestin kuvaukseen jätetään tiivis handoff: mitä muutettiin, miksi, mikä rajattiin tarkoituksella ulos, miten muutos validoitiin ja mitä jatkotyötä mahdollisesti jäi.

Kun käyttäjä pyytää ChatGPT:tä tekemään repository-muutoksen, oletus on viedä työ loppuun asti branchista ja pull requestista vaadittuun nopeaan pre-merge-CI-tarkistukseen ja automaattiseen onnistuneeseen mergeen. Erillistä merge-lupaa ei oletuksena kysytä, eikä tavallista owner-PR:ää tarvitse pollata manuaalisesti mergen odottamiseksi, ellei automaattinen merge epäonnistu, käyttäjä pyydä jättämään PR:ää auki, vaadittu tarkistus epäonnistu, merge-konflikti synny tai työn rajaus muutu olennaisesti.

Keskeneräinen merkittävä työ pidetään näkyvissä avoimessa pull requestissa tai `ROADMAP.md`:ssä eikä vain chat-kontekstissa.

## Dokumentaation ylläpito

Dokumentaatio päivitetään silloin, kun dokumentoitu sopimus, kehitysprosessi tai arkkitehtuurin vastuuraja muuttuu.

Yksittäinen toteutusdetalji ei automaattisesti vaadi dokumentaatiomuutosta. Esimerkiksi uuden regressiotestin, uuden saman arkkitehtuurin mukaisen komponentin tai animaatioparametrin muutoksen tarkka dokumentaatio kuuluu ensisijaisesti koodiin ja testeihin.

Merkittävät keskeneräiset kehitystarpeet kirjataan `ROADMAP.md`-tiedostoon.

