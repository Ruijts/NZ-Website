// Haalt de actuele reviewscore van Google op en zet die in src/data/reviews.json.
//
// Gebruik:  GOOGLE_PLACES_API_KEY=... node scripts/reviews.mjs
// Zonder sleutel doet het script niets en blijft de score zoals hij in het bestand staat.
// Op GitHub draait dit elke dag vanzelf (.github/workflows/reviews.yml).
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/reviews.json', import.meta.url);
const QUERY = "NZ Seafoodbar, Stationsplein 81-83, 's-Hertogenbosch";

const key = process.env.GOOGLE_PLACES_API_KEY;
if (!key) {
  console.log('Geen GOOGLE_PLACES_API_KEY ingesteld: de reviewscore blijft zoals hij is.');
  process.exit(0);
}

const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Goog-Api-Key': key,
    'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.rating,places.userRatingCount',
  },
  body: JSON.stringify({ textQuery: QUERY, languageCode: 'nl', regionCode: 'NL' }),
});
if (!response.ok) {
  console.error(`Google gaf een fout (${response.status}): ${(await response.text()).slice(0, 300)}`);
  process.exit(1);
}

const { places = [] } = await response.json();
// Alleen het restaurant zelf telt: de naam en de straat moeten kloppen.
const place = places.find(
  (p) => /nz\s*sea\s*food/i.test(p.displayName?.text ?? '') && /stationsplein/i.test(p.formattedAddress ?? ''),
);
if (!place) {
  console.error('NZ Seafoodbar niet gevonden in het antwoord van Google; de score is niet aangepast.');
  process.exit(1);
}

const rating = Number(place.rating);
const count = Number(place.userRatingCount);
if (!(rating >= 1 && rating <= 5) || !Number.isInteger(count) || count < 1) {
  console.error(`Onverwachte waarden van Google (score ${place.rating}, aantal ${place.userRatingCount}); niets aangepast.`);
  process.exit(1);
}

const current = JSON.parse(await readFile(FILE, 'utf8'));
if (current.rating === rating && current.count === count) {
  console.log(`Ongewijzigd: ${rating} uit ${count} reviews.`);
} else {
  const next = { rating, count, updated: new Date().toISOString().slice(0, 10) };
  await writeFile(FILE, JSON.stringify(next, null, 2) + '\n');
  console.log(`Bijgewerkt: ${current.rating} (${current.count}) -> ${rating} (${count}).`);
}
