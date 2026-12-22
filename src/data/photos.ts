// Welke foto of video op welke plek staat.
//
// De foto's staan in src/assets/photos/, de video's in src/assets/video/.
// Hier koppel je een plek op de site aan een bestand (zonder .jpg) en geef je
// de beschrijving mee die Google en schermlezers te zien krijgen. Eén foto mag
// op meer plekken staan.
//
// - `position` bepaalt welk deel in beeld blijft als de foto wordt bijgesneden:
//   "50% 50%" is het midden, "50% 70%" schuift de uitsnede naar beneden.
// - `video` zet een video (zonder geluid) op de plek. De foto in `file` is dan
//   het stilstaande beeld dat te zien is tot de video speelt.
// - `videoSmall` is een kleinere versie van dezelfde video voor telefoons.
// - `pause: false` laat de pauzeknop weg.
//
// Staat een plek hier niet in, dan toont de site een gemarkeerd leeg vlak.

export interface PhotoChoice {
  file: string;
  alt: string;
  position?: string;
  video?: string;
  videoSmall?: string;
  pause?: boolean;
}

const foto = {
  oestersBlauw: { file: 'oesters-blauw-bord', alt: 'Schaal met verse oesters op ijs, met citroen en zeewier' },
  oestersIjs: { file: 'oesters-op-ijs', alt: 'Oesters op ijs met een partje citroen' },
  tataki: { file: 'tataki-tonijn-zalm', alt: 'Tataki van tonijn en zalm met coquille, wakame en sesam' },
  sashimi: { file: 'sashimi-met-menukaart', alt: 'Sashimi van zalm, tonijn en coquille naast de menukaart van NZ Seafoodbar' },
  garnaal: { file: 'gerecht-garnaal-schelpdieren', alt: 'Gerecht met garnaal, witvis, schelpdieren en zeekraal' },
  visplank: { file: 'visplank-bovenaanzicht', alt: 'Visplank met tataki van tonijn, gerookte zalm, garnalen en salades' },
  kreeftIjs: { file: 'kreeft-op-ijs', alt: 'Kreeft op ijs met zeekraal, citroen, gesmolten boter en mayonaise' },
  kreeftPlank: { file: 'kreeft-op-plank', alt: 'Hele kreeft op een houten plank met salade, kreeftensalade en twee sauzen' },
  tong: { file: 'gebakken-tong', alt: 'In roomboter gebakken tong met aardappelpuree, spinazie en saus' },
  tongrolletjes: { file: 'tongrolletjes-garnalen', alt: 'Tongrolletjes met zalm en Hollandse garnalen in een romige saus' },
  visburger: { file: 'visburger-friet', alt: 'Broodje gebakken vis met krokante zeekraal en friet' },
  plateau: { file: 'plateau-fruits-de-mer', alt: 'Plateau fruits de mer met kreeft, langoustines, scheermessen en schelpdieren' },
  plateauGeserveerd: { file: 'plateau-geserveerd', alt: 'Een rijk gevuld plateau fruits de mer wordt geserveerd bij NZ Seafoodbar' },
  tafel: { file: 'visplateau-aan-tafel', alt: 'Visplateau en een schaal met kreeft aan tafel bij NZ Seafoodbar, met een glas rosé' },
  chef: { file: 'chef-maakt-visplank-op', alt: 'De chef van NZ Seafoodbar maakt een visplank op met garnalen, gerookte zalm en krabsalade' },
  interieur: { file: 'interieur-restaurant', alt: 'Het interieur van NZ Seafoodbar: marmeren tafels, blauwe stoelen en een getekende kreeft op de muur' },
  tafelVol: { file: 'tafel-vol-plateaus', alt: 'Een lange tafel vol plateaus met kreeft, langoustines, oesters en gerookte vis bij NZ Seafoodbar' },
  rog: { file: 'rog-met-kappertjes', alt: 'Gebakken rogvleugel met kappertjessaus, zeekraal en krieltjes, met een glas witte wijn' },
  coquillesZwart: { file: 'coquilles-zwart-bord', alt: 'Gebakken coquilles op geroosterde prei met een romige saus, op een zwart bord' },
  coquillesEi: { file: 'coquilles-kwartelei', alt: 'Coquilles met een kwartelei, spinazie en aardappelpuree in een gele saus' },
  schelpdieren: { file: 'schelpdieren-oesters', alt: 'Schaal in de vorm van vissen met vongole, kokkels, scheermessen, oesters en octopus' },
  broodjeKreeft: { file: 'broodje-kreeft', alt: 'Briochebroodje met kreeft, sla en mayonaise, versierd met viooltjes' },
  visplankHout: { file: 'visplank-houten-vis', alt: 'Houten plank in de vorm van een vis met gerookte vis, garnalen, sardines en zalm' },
  koudVisbord: { file: 'koud-visbord', alt: 'Glazen schaal met gerookte vis, garnalen, salade en een garnalencocktail' },
  flammkuchenGarnalen: { file: 'flammkuchen-garnalen', alt: 'Flammkuchen met garnalen, spinazie, rode ui en tomaat' },
  flammkuchenZalm: { file: 'flammkuchen-zalm', alt: 'Flammkuchen met gerookte zalm, spinazie, rode ui en tomaat' },
  pastaGambas: { file: 'pasta-gambas', alt: "Pasta met gamba's in een romige saus met peterselie, in een blauw-wit gestreepte kom" },
  ravioliKreeft: { file: 'ravioli-kreeft', alt: 'Ravioli in een romige saus met een halve kreeft en tomaat, op een blauw bord' },
  pastaTonijn: { file: 'pasta-tonijn', alt: 'Pasta met plakken kort gebakken tonijn, citroen, tomaat en dille, op een blauw bord' },
  makreel: { file: 'makreel', alt: 'Makreelfilet met zeekraal, paddenstoelen en een viooltje, op een blauw-wit gestreept bord' },
  sashimiSchotel: { file: 'sashimi-schotel', alt: 'Schotel sashimi van tonijn, zalm en witvis met coquille, wakame en limoen' },
  team: { file: 'team-op-het-terras', alt: 'Vrolijke groep op het terras van NZ Seafoodbar tijdens carnaval in Den Bosch' },
  // video's: `file` is het stilstaande beeld
  zalmSnijden: { file: 'video-zalm-snijden', video: 'zalm-snijden', videoSmall: 'zalm-snijden-klein', pause: false, alt: 'Een chef snijdt verse zalm in plakken' },
  tongBakken: { file: 'video-tong-in-de-pan', video: 'tong-in-de-pan', alt: 'Tong wordt in roomboter gebakken in de keuken van NZ Seafoodbar' },
} satisfies Record<string, PhotoChoice>;

// ---- Galerij: in deze volgorde. Liggend of staand volgt uit de foto zelf.
export const gallery: PhotoChoice[] = [
  foto.tataki,
  foto.kreeftIjs,
  foto.coquillesZwart,
  foto.oestersIjs,
  foto.plateauGeserveerd,
  foto.flammkuchenZalm,
  foto.tong,
  foto.ravioliKreeft,
  foto.oestersBlauw,
  foto.schelpdieren,
  foto.kreeftPlank,
  foto.visplankHout,
  foto.pastaTonijn,
  foto.plateau,
  foto.tafel,
  foto.broodjeKreeft,
  foto.tongrolletjes,
  foto.sashimiSchotel,
  foto.pastaGambas,
  foto.garnaal,
  foto.sashimi,
  { ...foto.rog, position: '50% 62%' },
  foto.visplank,
  foto.makreel,
  foto.koudVisbord,
  foto.chef,
  foto.coquillesEi,
  foto.flammkuchenGarnalen,
  foto.visburger,
  foto.interieur,
];

export const photos: Record<string, PhotoChoice> = {
  // ---- Home
  hero: foto.oestersBlauw,
  'verhaal-1': { ...foto.plateauGeserveerd, position: '50% 25%' },
  // het onderste plateau en de tafel erachter blijven in beeld
  'verhaal-2': { ...foto.tafelVol, position: '50% 88%' },
  menukaart: { ...foto.zalmSnijden, position: '50% 42%' },
  'restaurant-1': foto.interieur,
  'restaurant-2': { ...foto.tafel, position: '38% 50%' },
  // dezelfde visplank, een kwartslag gedraaid: zo past hij in zijn geheel in het liggende vak
  afhalen: { ...foto.visplank, file: 'visplank-liggend' },
  // fotostrook "Onze gerechten": 1, 3 en 5 liggend, 2, 4 en 6 staand
  'gerecht-1': foto.oestersIjs,
  'gerecht-2': foto.tong,
  'gerecht-3': foto.kreeftPlank,
  'gerecht-4': foto.tongrolletjes,
  'gerecht-5': foto.tataki,
  'gerecht-6': foto.plateau,

  // ---- Over ons
  'over-breed': { ...foto.tafel, position: '50% 70%' },
  'over-1': foto.chef,
  'over-2': { ...foto.tongBakken, position: '50% 45%' },

  // ---- Vacatures
  vacatures: foto.team,

  // ---- Galerij: galerij-1, galerij-2, ...
  ...Object.fromEntries(gallery.map((choice, index) => [`galerij-${index + 1}`, choice])),
};
