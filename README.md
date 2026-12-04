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
| `src/data/site.ts` | Adres, telefoon, openingstijden, links, de melding bovenaan, vacatures |
| `src/data/menu.ts` | De volledige menukaart met prijzen |
| `src/pages/` | Eén bestand per pagina: `index` (home), `menu`, `over`, `galerij`, `vacatures`, `404` |
| `src/components/` | Onderdelen die op meer pagina's terugkomen (menubalk, voettekst, foto, openingstijden) |
| `src/styles/global.css` | Alle opmaak, kleuren en animaties |
| `src/scripts/site.ts` | Het weinige JavaScript: open/gesloten, mobiel menu, fotostrook, Tebi |
| `scripts/responsive.mjs` | De check op schermbreedtes |
| `src/lib/seo.ts` | Gegevens voor Google (restaurant, menukaart, kruimelpad) |
| `src/assets/photos/` | De foto's (zie hieronder) |
| `public/` | Favicon, deelafbeelding en `robots.txt` |

Een prijs of openingstijd aanpassen doe je op één plek (`src/data/`). De pagina's,
de voettekst en de gegevens voor Google volgen vanzelf.

## Foto's toevoegen

Er zitten nog **geen foto's** in het project. Op elke plek staat een gemarkeerd vlak.
Zet een foto met de juiste naam in `src/assets/photos/` en hij verschijnt vanzelf,
automatisch verkleind en omgezet naar AVIF en WebP. Lever foto's aan als `.jpg`,
liefst 2000 pixels of breder aan de lange kant.

| Bestandsnaam | Pagina | Plek | Vorm |
| --- | --- | --- | --- |
| `hero.jpg` | Home | Bovenaan, naast de kop | staand |
| `verhaal-1.jpg` | Home | Ons verhaal, grote foto | staand |
| `verhaal-2.jpg` | Home | Ons verhaal, kleine foto | staand |
| `menukaart.jpg` | Home | Paginabrede foto boven het menukaartvlak | liggend, breed |
| `restaurant-1.jpg` | Home | Restaurant, grote foto | liggend |
| `restaurant-2.jpg` | Home | Restaurant, kleine foto | staand |
| `afhalen.jpg` | Home | Naast "afhalen" | liggend |
| `gerecht-1.jpg` t/m `gerecht-6.jpg` | Home | Fotostrook gerechten (1, 3, 5 liggend; 2, 4, 6 staand) | wisselend |
| `over-breed.jpg` | Over ons | Paginabrede foto | liggend, breed |
| `over-1.jpg` | Over ons | Grote foto | liggend |
| `over-2.jpg` | Over ons | Kleine foto | staand |
| `galerij-1.jpg` t/m `galerij-11.jpg` | Galerij | Raster (2, 7 en 10 staand, de rest liggend) | wisselend |
| `vacatures.jpg` | Vacatures | Naast de vacatures | staand |

De beschrijving van elke foto (de `alt`-tekst, belangrijk voor Google en voor
schermlezers) staat in het paginabestand bij de foto. Pas die aan als de foto
iets anders toont dan de beschrijving zegt. In `src/pages/galerij.astro` hebben
de elf foto's nu allemaal dezelfde algemene beschrijving; geef ze elk een eigen.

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
pas geladen bij de eerste aanraking of muisbeweging, zodat het de pagina niet
vertraagt. Het token en het adres staan in `src/data/site.ts`.

## Online zetten

`npm run build` levert een map `dist/` met gewone bestanden. Die kan op elke
webhost staan (bijvoorbeeld Netlify, Vercel, Cloudflare Pages of de huidige host).
Stel bij de host in: bouwopdracht `npm run build`, uitvoermap `dist`.

## Nog te doen vóór de site live gaat

- [ ] Foto's toevoegen (zie de tabel hierboven).
- [ ] De reserveerknoppen testen op het echte adres: opent de Tebi-widget?
- [ ] Teksten op Over ons nalezen; die zijn herschreven.
- [ ] Algemene voorwaarden en privacybeleid: de pagina's bestaan nog niet. Vul de
      adressen in bij `legal` in `src/data/site.ts`; dan verschijnen de links in de voettekst.
- [ ] Vacatures: de detailpagina's per functie zijn niet overgenomen. Bestaan die
      adressen nu in Google, stel dan een doorverwijzing in naar `/vacatures/`.
- [ ] Controleren of er nog andere oude adressen zijn die moeten doorverwijzen.
- [ ] De deelafbeelding vervangen door een echte foto (1200 × 630 pixels).
- [ ] Na livegang: de sitemap aanmelden in Google Search Console en het Google
      Bedrijfsprofiel nalopen (adres, openingstijden, link naar de menukaart).
