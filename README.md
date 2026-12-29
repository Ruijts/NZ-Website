# NZ Seafoodbar — website

De website van NZ Seafoodbar, gebouwd met [Astro](https://astro.build) en TypeScript.
Astro bouwt vooraf kant-en-klare HTML en CSS; de bezoeker laadt bijna geen JavaScript.
Dat maakt de site snel en goed leesbaar voor zoekmachines.

## Starten

Nodig: Node.js 22.23.4 of nieuwer.

```bash
npm install        # eenmalig
npm run dev        # voorbeeld op http://localhost:4321, ververst bij elke wijziging
npm run build      # bouwt de site in de map dist/
npm run preview    # bekijk de gebouwde site
npm run check      # controleert de code op fouten
npm run responsive # bouwt de site en loopt elke pagina na op 24 schermbreedtes
npm run snelheid   # bouwt de site en meet snelheid en SEO met Lighthouse
npm run controle   # alles achter elkaar, zoals GitHub het ook doet
```

## Wat staat waar

| Map of bestand | Inhoud |
| --- | --- |
| `src/data/site.ts` | Adres, parkeren, telefoon, openingstijden, links, de melding bovenaan, vacatures |
| `src/data/menu.ts` | De menukaart en de drank- en borrelkaart: rubrieken, gerechten en prijzen |
| `src/pages/` | Eén bestand per pagina: `index` (home), `menu`, `over`, `galerij`, `[social]` (Social, staat uit), `vacatures`, `404` |
| `src/components/` | Onderdelen die op meer pagina's terugkomen (menubalk, voettekst, foto, openingstijden) |
| `src/styles/global.css` | Alle opmaak, kleuren en animaties |
| `src/scripts/site.ts` | Het weinige JavaScript: open/gesloten, mobiel menu, fotostrook, Tebi |
| `scripts/responsive.mjs` | De check op schermbreedtes |
| `src/lib/seo.ts` | Gegevens voor Google (restaurant, menukaart, kruimelpad) |
| `src/data/photos.ts` | Welke foto of video op welke plek staat |
| `src/assets/photos/`, `src/assets/video/` | De foto's en video's (zie hieronder) |
| `scripts/instagram.mjs`, `src/data/instagram.json`, `src/assets/instagram/` | De posts van Instagram voor de pagina Social (zie hieronder) |
| `public/` | Favicon, deelafbeelding en `robots.txt` |

Een prijs of openingstijd aanpassen doe je op één plek (`src/data/`). De pagina's,
de voettekst en de gegevens voor Google volgen vanzelf.

### Afwijkende openingstijden (feestdagen, vakantie)

In `src/data/site.ts` staan drie dingen die samen een afwijkende week regelen:

- `exceptions`: per datum (`'2026-12-31': null` is gesloten, of andere tijden
  zoals `['12:00', '18:00']`). De regel "nu open of gesloten", de lijst met
  openingstijden van de lopende week en de gegevens voor Google volgen dit.
- `hoursNote`: een korte toelichting boven de lijst met openingstijden.
- `notice`: de balk boven aan de pagina (alleen op grotere schermen).

De toelichting en de balk hebben een einddatum (`until`) en verdwijnen daarna
vanzelf. Oude datums in `exceptions` mogen blijven staan. Pas ook het Google
Bedrijfsprofiel aan: dat staat los van de site.

## Proefversie op GitHub Pages

De taak **Site publiceren (GitHub Pages)** (`.github/workflows/pages.yml`) zet
de site bij elke wijziging op `main` online op
`https://ruijts.github.io/NZ-Website/`.

Eenmalig aanzetten: ga in GitHub naar *Settings › Pages* en kies bij *Source*
voor **GitHub Actions**. Bij een privérepository kan dat alleen met een betaald
GitHub-abonnement; anders moet de repository eerst openbaar worden.

De proefversie vraagt zoekmachines om haar niet op te nemen, zodat ze niet naast
de echte site in Google komt. Interne links lopen via `link()` uit
`src/lib/url.ts`, zodat ze ook op dit adres kloppen: gebruik die ook voor
nieuwe links.

## Reviewscore van Tripadvisor

In de hero op de homepage, in de reserveerband op de vervolgpagina's en in de
voettekst staat de reviewscore van Tripadvisor (sterren, cijfer, aantal
reviews). De cijfers staan in `src/data/reviews.json`.

Automatisch bijwerken gaat via GitHub: de taak **Reviewscore bijwerken**
(`.github/workflows/reviews.yml`) haalt elke ochtend de score op bij
Tripadvisor en legt een wijziging vast. Daarvoor is één keer een sleutel nodig:

1. Vraag op [tripadvisor.com/developers](https://www.tripadvisor.com/developers)
   een sleutel aan voor de **Content API**. Kies bij de beperking van de sleutel
   voor het domein `nz-seafoodbar.nl`.
2. Zet die sleutel in GitHub bij *Settings › Secrets and variables › Actions*
   als geheim met de naam `TRIPADVISOR_API_KEY`.

**Logo van Tripadvisor.** Zet het officiële logobestand van Tripadvisor (te
downloaden via je beheeromgeving bij Tripadvisor) in `src/assets/brand/` als
`tripadvisor.svg`, en een witte versie als `tripadvisor-wit.svg`. Het logo
staat dan vanzelf links van de sterren; zonder bestand blijft het bij de tekst.

Zonder sleutel doet de taak niets en blijft de score staan zoals hij in het
bestand staat; je kunt hem dan met de hand aanpassen. Zelf ophalen kan ook:
`TRIPADVISOR_API_KEY=... node scripts/reviews.mjs`.

## Social: posts van Instagram

**De pagina staat voorlopig uit.** Alles is bewaard. Aanzetten gaat zo:

- zet in `src/data/site.ts` de regel `showSocial: false` op `true`: de pagina en
  het menu-item komen vanzelf terug;
- haal in `.github/workflows/instagram.yml` de `#` weg voor de drie regels van
  `schedule`, zodat de posts weer vanzelf worden opgehaald;
- zet in `lighthouserc.json` de regel `"http://localhost/social/",` terug onder
  die van de galerij, zodat de pagina ook wordt nagekeken.

De pagina **Social** (`/social/`) toont de laatste dertien posts van Instagram:
de nieuwste groot bovenaan, de rest in een raster. Een klik opent de post op
Instagram. Bij een video staat het voorbeeldbeeld; de video zelf speelt op
Instagram.

Zolang de koppeling niet aanstaat, toont de pagina foto's uit de eigen galerij
met een link naar het profiel.

Zo werkt het: de taak **Instagram bijwerken**
(`.github/workflows/instagram.yml`) haalt overdag om de twee uur de posts op
met `scripts/instagram.mjs`. De teksten komen in `src/data/instagram.json`, de
foto's in `src/assets/instagram/`. Is er iets nieuws, dan legt de taak dat vast
en wordt de site opnieuw gepubliceerd. Hashtags onderaan een bijschrift worden
weggelaten.

Eenmalig aanzetten:

1. Het Instagram-account moet een **professioneel account** zijn (zakelijk of
   creator). Dat stel je gratis in via de Instagram-app, onder Instellingen.
2. Maak op [developers.facebook.com](https://developers.facebook.com/) een app
   aan en voeg daar het product **Instagram** aan toe. Kies "API setup with
   Instagram login", koppel het account van het restaurant en laat een
   **access token** aanmaken. Meta past deze schermen geregeld aan; de actuele
   stappen staan in hun
   [handleiding](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started).
3. Zet dat token op GitHub: **Settings > Secrets and variables > Actions > New
   repository secret**, met de naam `INSTAGRAM_TOKEN`.
4. Start de taak één keer met de hand: **Actions > Instagram bijwerken > Run
   workflow**. Een paar minuten later staan de posts op de site.

Het token is 60 dagen geldig. De taak verlengt het twee keer per maand vanzelf.
Geeft Instagram bij het verlengen een ander token terug, dan kan de taak dat
alleen zelf bewaren als er ook een geheim `SECRETS_TOKEN` is: een persoonlijk
token van GitHub (fine-grained, alleen deze repository, recht "Secrets: Read
and write"). Zonder dat geheim meldt de taak met een fout dat je een nieuw
token moet aanmaken en in `INSTAGRAM_TOKEN` moet zetten. Gaat het ophalen een
keer mis, dan blijven de laatst opgehaalde posts gewoon staan.

Zelf proberen kan ook: `INSTAGRAM_TOKEN=... node scripts/instagram.mjs`.

## Afhalen aan of uit

De sectie Afhalen op de homepage staat voorlopig uit. Ze is bewaard: zet in
`src/data/site.ts` de regel `showTakeaway: false` op `true` en de sectie staat
er weer, met dezelfde foto, tekst en bestelknop.

## Foto's en video's

De foto's staan in `src/assets/photos/`, de video's in `src/assets/video/`.
Welke foto op welke plek staat, regel je in één bestand: **`src/data/photos.ts`**.
Daar koppel je een plek aan een bestandsnaam en geef je de beschrijving mee
(de `alt`-tekst, belangrijk voor Google en voor schermlezers). Eén foto mag op
meer plekken staan.

Een foto toevoegen of wisselen:

1. Zet het bestand in `src/assets/photos/` (`.jpg`, minstens 1600 pixels breed
   voor grote plekken). Verkleinen en omzetten naar AVIF en WebP gaat vanzelf.
2. Zet in `src/data/photos.ts` de bestandsnaam (zonder `.jpg`) bij de plek.

| Plek | Pagina | Vorm |
| --- | --- | --- |
| `hero` | Home, bovenaan | staand |
| `verhaal-1`, `verhaal-2` | Home, Ons verhaal (groot en klein) | staand |
| `menukaart` | Home, paginabreed boven het menukaartvlak | liggend, breed |
| `restaurant-1`, `restaurant-2` | Home, Restaurant (groot en klein) | liggend, staand |
| `afhalen` | Home, Afhalen (sectie staat nu uit) | liggend |
| `gerecht-1` t/m `gerecht-6` | Home, fotostrook | 1, 3, 5 liggend; 2, 4, 6 staand |
| `over-breed`, `over-1`, `over-2` | Over ons | breed, liggend, staand |
| `vacatures` | Vacatures | staand |

- **Galerij**: de lijst `gallery` in hetzelfde bestand bepaalt welke foto's er
  staan en in welke volgorde. Liggend of staand volgt uit de foto zelf.
  Een tik op een foto opent hem groot; bladeren kan met de pijltjes, de
  pijltjestoetsen of door te vegen. Daar hoef je niets voor in te stellen.
- **Uitsnede**: past een foto niet precies in de plek, dan wordt hij bijgesneden.
  Met `position` (bijvoorbeeld `'50% 70%'`) kies je welk deel in beeld blijft.
- **Lege plek**: staat een plek niet in `photos.ts`, dan toont de site een
  gemarkeerd vlak.

### Video's

Een plek kan ook een video tonen: zet in `photos.ts` naast `file` (het
stilstaande beeld) de regel `video: 'bestandsnaam'`. Video's spelen altijd
**zonder geluid**, in een lus, en worden pas opgehaald als ze in beeld komen,
zodat ze de pagina niet vertragen. Bezoekers kunnen de video pauzeren, en wie
bewegend beeld heeft uitgezet of data bespaart, ziet alleen de foto.

Een video is een `.mp4` zonder geluidsspoor. Voor een paginabrede video zijn
er twee versies: een grote (1920 pixels breed) en een kleine voor telefoons
(`videoSmall` in `photos.ts`). Met `pause: false` laat je de pauzeknop weg.
Met ffmpeg:

```bash
# groot, voor laptop en desktop
ffmpeg -i origineel.mp4 -an -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -crf 25 -preset slow -movflags +faststart src/assets/video/naam.mp4
# klein, voor telefoons
ffmpeg -i origineel.mp4 -an -vf "scale=960:-2:flags=lanczos" -c:v libx264 -crf 23 -preset slow -movflags +faststart src/assets/video/naam-klein.mp4
# stilstaand beeld
ffmpeg -i src/assets/video/naam.mp4 -frames:v 1 src/assets/photos/video-naam.jpg
```

## Snelheidscheck

`npm run snelheid` meet elke pagina drie keer met Lighthouse, op een gesimuleerde
telefoon met trage verbinding. De ondergrenzen staan in `lighthouserc.json`:

| Meting | Ondergrens |
| --- | --- |
| Prestatiescore | minimaal 95 |
| SEO-score | 100 |
| Toegankelijkheid | minimaal 95 |
| Best practices | minimaal 95 |
| Grootste zichtbare element geladen (LCP) | binnen 2,5 seconde |
| Verspringen van de pagina (CLS) | hoogstens 0,1 |
| Blokkeertijd (TBT) | hoogstens 200 ms |

Dezelfde check draait automatisch op GitHub bij elke wijziging
(`.github/workflows/controle.yml`). Haalt een pagina een grens niet, dan wordt de
controle rood; het volledige rapport hangt als bijlage aan de run.

## Check op schermbreedtes

`npm run responsive` opent elke pagina op 24 breedtes, van een kleine telefoon
(320 px) tot een ultrabreed scherm (3440 px), en meldt het als:

- de pagina zijwaarts kan scrollen of iets buiten het scherm valt;
- tekst buiten zijn knop steekt of een knop, tijd of prijs over twee regels breekt;
- onderdelen van de menubalk elkaar raken;
- de scroll-animaties stilstaan of half onthuld blijven hangen.

Deze check draait ook op GitHub bij elke wijziging. Chrome moet geïnstalleerd zijn.

## Wat er voor vindbaarheid in zit

- Elke pagina heeft een eigen titel, beschrijving en canoniek adres.
- Gestructureerde gegevens voor Google: het restaurant (adres, telefoon,
  openingstijden, reserveren), de volledige menukaart met prijzen, en een kruimelpad.
- `sitemap-index.xml` en `robots.txt` worden bij het bouwen aangemaakt.
- De adressen zijn gelijk aan de huidige site (`/menu/`, `/over/`, `/galerij/`,
  `/vacatures/`), zodat bestaande vermeldingen in Google blijven werken.
- De hele menukaart staat als tekst in de pagina, ook de dichtgeklapte rubrieken.
- Deelafbeelding voor WhatsApp en sociale media (`public/og-nz-seafoodbar.jpg`).

## Reserveren (Tebi)

Alle reserveerknoppen verwijzen naar `#tebi-reservations`. Het script van Tebi wordt
meteen bij het openen van de pagina geladen, zodat de zwevende reserveerbalk er
direct staat. Het laadt naast de pagina en houdt de opbouw niet tegen. Het token
en het adres staan in `src/data/site.ts`.

## Online zetten (Cloudflare)

De site wordt gehost bij Cloudflare. Dat is gratis voor een site met alleen
gewone bestanden, en Cloudflare regelt ook het slotje (https) voor het domein.

Wat er in deze repository voor staat:

- `wrangler.jsonc`: zegt tegen Cloudflare dat de map `dist/` online moet en dat
  een onbekend adres de eigen 404-pagina krijgt.
- `.nvmrc`: de Node-versie waarmee Cloudflare bouwt (dezelfde als in de controles).
- `public/_headers`: laat browsers de bestanden in `/_astro/` een jaar bewaren.

Eenmalig koppelen in Cloudflare:

1. Ga naar *Workers & Pages › Create application* en kies **Get started** bij
   *Import a repository*. Kies het GitHub-account en deze repository.
2. Projectnaam: `nz-website`. Die moet gelijk zijn aan `name` in
   `wrangler.jsonc`, anders mislukt de publicatie.
3. Bouwopdracht: `npm run build`. Publicatieopdracht: `npx wrangler deploy`.
4. Na de eerste publicatie staat de site op een testadres dat eindigt op
   `workers.dev`. Test daar ook het reserveren.
5. Koppel daarna het domein: open het project en ga naar *Settings › Domains &
   Routes › Add › Custom Domain*, voor `nz-seafoodbar.nl` en voor
   `www.nz-seafoodbar.nl`. Het domein moet daarvoor in hetzelfde
   Cloudflare-account staan, en een bestaande DNS-regel voor dezelfde naam moet
   eerst weg.

Daarna publiceert Cloudflare de site bij elke wijziging op `main` opnieuw.
De proefversie op GitHub Pages blijft daarnaast bestaan.

## Nog te doen vóór de site live gaat

- [x] Foto's en video's toevoegen. Nog gewenst: een grotere foto van het interieur (de huidige is 768 pixels breed).
- [ ] De reserveerknoppen testen op het echte adres: opent de Tebi-widget?
- [ ] Teksten op Over ons nalezen; die zijn herschreven.
- [ ] Algemene voorwaarden en privacybeleid: de pagina's bestaan nog niet. Vul de
      adressen in bij `legal` in `src/data/site.ts`; dan verschijnen de links in de voettekst.
- [ ] Vacatures: de detailpagina's per functie zijn niet overgenomen. Bestaan die
      adressen nu in Google, stel dan een doorverwijzing in naar `/vacatures/`.
- [ ] Controleren of er nog andere oude adressen zijn die moeten doorverwijzen. Toevoegen kan
      bij `redirects` in `astro.config.mjs`; `/menukaart`, `/over-ons`, `/contact` en
      `/reserveren` staan er al.
- [x] De deelafbeelding is een echte foto (oesters op ijs, 1200 × 630 pixels).
- [ ] Na livegang: de sitemap aanmelden in Google Search Console en het Google
      Bedrijfsprofiel nalopen (adres, openingstijden, link naar de menukaart).

## Vindbaarheid (SEO)

Wat de site zelf regelt:

- Elke pagina heeft een eigen titel en beschrijving (bovenaan het bestand in
  `src/pages/`), een canoniek adres en een deelafbeelding.
- De sitemap staat op `/sitemap-index.xml` en wordt bij elke publicatie opnieuw
  gemaakt; `robots.txt` verwijst ernaar.
- Google krijgt gestructureerde gegevens mee: het restaurant (adres, telefoon,
  openingstijden, kaartlocatie), de volledige menukaart met prijzen en het
  kruimelpad per pagina. Die komen uit `src/data/`, dus een gewijzigde prijs of
  openingstijd klopt daar vanzelf ook.
- Adressen die niet meer bestaan tonen de eigen "pagina niet gevonden"-pagina.

Wat je zelf één keer doet na livegang:

1. Open [Google Search Console](https://search.google.com/search-console), kies
   het domein `nz-seafoodbar.nl` en meld bij *Sitemaps* het adres
   `https://nz-seafoodbar.nl/sitemap-index.xml` aan.
2. Vraag daar via *URL-inspectie* voor de homepage "Indexering aanvragen" aan.
3. Zet in het Google Bedrijfsprofiel de link naar de site en naar `/menu/` goed,
   en controleer adres en openingstijden. Voor zoeken op "visrestaurant Den
   Bosch" weegt dat profiel zwaarder dan de site.
4. Zet dezelfde link op Instagram en Tripadvisor.
