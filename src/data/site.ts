// Vaste gegevens van het restaurant. Wijzig ze hier; alle pagina's,
// de voettekst en de gegevens voor Google volgen vanzelf.

export const site = {
  name: 'NZ Seafoodbar',
  url: 'https://nz-seafoodbar.nl',
  description:
    'NZ Seafoodbar is het visrestaurant aan het Stationsplein in Den Bosch. Dagverse vis, oesters, kreeft en fruits de mer, voor lunch en diner. Reserveer online.',
  phone: { display: '073 690 7616', href: 'tel:+31736907616', international: '+31736907616' },
  email: 'info@nz-seafoodbar.nl',
  address: {
    street: 'Stationsplein 81–83',
    streetPlain: 'Stationsplein 81-83',
    postalCode: '5211 BM',
    city: "'s-Hertogenbosch",
    region: 'Noord-Brabant',
    country: 'NL',
  },
  mapsUrl: 'https://maps.app.goo.gl/DztZ3PBg97YvVbei7',
  // De kaart op Over ons: Google Maps, gezocht op naam en adres van het restaurant.
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent("NZ Seafoodbar, Stationsplein 81-83, 5211 BM 's-Hertogenbosch")}&z=16&hl=nl&output=embed`,
  // Waar Google Maps het restaurant aanwijst.
  geo: { latitude: 51.6907031, longitude: 5.2954621 },
  // Staat overal waar het adres staat: home, Over ons en de voettekst.
  parking: {
    // de plaatsnaam komt er op de pagina achter en blijft op één regel
    text: 'Gemakkelijk in de parkeergarage van station',
    short: 'Parkeren: garage van het station',
  },
  social: {
    instagram: 'https://www.instagram.com/nz.seafood.bar/',
    tripadvisor:
      'https://www.tripadvisor.nl/UserReviewEdit-g188581-d26627096-Nz_Seafoodbar-Den_Bosch_North_Brabant_Province.html',
    // De pagina van het restaurant op Tripadvisor, waar de reviewscore naartoe linkt.
    tripadvisorPage:
      'https://www.tripadvisor.nl/Restaurant_Review-g188581-d26627096-Reviews-NZ_Seafoodbar-Den_Bosch_North_Brabant_Province.html',
  },
  // Reserveren loopt via de widget van Tebi. Links naar `hash` openen de widget.
  reservations: {
    hash: '#tebi-reservations',
    widgetSrc: 'https://live.tebi.co/ecom/widget-manager.js',
    widgetToken: '716564_5336bc891ddaff5a612391d6c68cdc296ff4dc958e6a0f2e4055e5343c7ac655',
    // De losse reserveerpagina van Tebi, voor als de widget niet kan laden.
    fallbackUrl:
      'https://live.tebi.co/ecom/reservations/716564_174581684dab16565ed93ceb407d764192ce3f31a80b546dbb2f0dec2ecce304',
  },
  // Afhalen staat voorlopig uit. Zet `showTakeaway` op true om de sectie op de homepage weer te tonen.
  showTakeaway: false,
  // De pagina Social (posts van Instagram) staat voorlopig uit. Zet `showSocial` op true om hem
  // weer te tonen: de pagina en het menu-item komen dan vanzelf terug. Zie de README.
  showSocial: false,
  // De bestelpagina waar de knop "Online bestellen" in die sectie naartoe gaat.
  orderUrl: 'https://ccdl.zenchef.com/articles?rid=368144',
  // Nog niet ingevuld: zodra hier een adres staat, verschijnt de link in de voettekst.
  legal: { terms: '', privacy: '' },
} as const;

// Tijdelijke melding boven aan elke pagina. Zet op `null` om hem weg te halen;
// na `until` (jjjj-mm-dd) verdwijnt hij vanzelf bij de bezoeker.
export const notice: {
  label: string;
  text: string;
  linkLabel: string;
  href: string;
  until: string;
} | null = {
  label: 'Jaarwisseling',
  text: 'Deze week alleen open op woensdag 30 december en zaterdag 2 januari. Vanaf dinsdag 5 januari weer de gewone tijden.',
  linkLabel: 'Reserveer',
  href: site.reservations.fallbackUrl,
  until: '2027-01-03',
};

// Openingstijden per weekdag, zondag = 0. `null` betekent gesloten.
export type DayHours = readonly [open: string, close: string] | null;

export const hours: readonly DayHours[] = [
  null, // zondag
  null, // maandag
  ['11:30', '21:00'], // dinsdag
  ['11:30', '21:00'], // woensdag
  ['11:30', '21:30'], // donderdag
  ['11:30', '21:30'], // vrijdag
  ['11:30', '21:30'], // zaterdag
];

// Afwijkende dagen, bijvoorbeeld rond feestdagen. Datum als jjjj-mm-dd.
// `null` is gesloten; andere tijden kunnen ook: ['12:00', '18:00'].
// Een dag die hier staat gaat voor op de gewone week hierboven. De site past de
// status, de lijst met openingstijden en de gegevens voor Google er vanzelf op aan.
// Oude datums mogen blijven staan; ze doen niets meer.
export const exceptions: Readonly<Record<string, DayHours>> = {
  '2026-12-29': null,
  '2026-12-31': null,
  '2027-01-01': null,
};

// Toelichting bij de openingstijden. Zet op `null` om hem weg te halen;
// na `until` (jjjj-mm-dd) verdwijnt hij vanzelf bij de bezoeker.
export const hoursNote: { text: string; until: string } | null = {
  text: 'Deze week zijn we alleen open op woensdag 30 december en zaterdag 2 januari. Vanaf dinsdag 5 januari gelden weer de gewone tijden.',
  until: '2027-01-03',
};

export const dayNames = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'] as const;

// Volgorde waarin de dagen getoond worden: maandag tot en met zondag.
export const weekOrder = [1, 2, 3, 4, 5, 6, 0] as const;

export type PageKey = 'home' | 'menu' | 'over' | 'galerij' | 'social' | 'vacatures';

const pages: readonly { key: PageKey; label: string; href: string }[] = [
  { key: 'menu', label: 'Menukaart', href: '/menu/' },
  { key: 'over', label: 'Over ons', href: '/over/' },
  { key: 'galerij', label: 'Galerij', href: '/galerij/' },
  { key: 'social', label: 'Social', href: '/social/' },
  { key: 'vacatures', label: 'Vacatures', href: '/vacatures/' },
];

/** De pagina's in het menu en de voettekst. Een pagina die uit staat, doet niet mee. */
export const nav = pages.filter((item) => item.key !== 'social' || site.showSocial);

export const vacancies: readonly { title: string; meta: string }[] = [
  { title: 'Bediening / barmedewerker', meta: "Fulltime of parttime · ook in het weekend · 's-Hertogenbosch" },
  { title: 'Allround kok', meta: "Fulltime of parttime · 's-Hertogenbosch" },
];
