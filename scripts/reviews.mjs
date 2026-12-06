// Haalt de actuele reviewscore van Tripadvisor op en zet die in src/data/reviews.json.
//
// Gebruik:  TRIPADVISOR_API_KEY=... node scripts/reviews.mjs
// Zonder sleutel doet het script niets en blijft de score zoals hij in het bestand staat.
// Op GitHub draait dit elke dag vanzelf (.github/workflows/reviews.yml).
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/reviews.json', import.meta.url);
const LOCATION = '26627096'; // NZ Seafoodbar op Tripadvisor (het getal achter "-d" in het adres van de pagina)

const key = process.env.TRIPADVISOR_API_KEY;
if (!key) {
  console.log('Geen TRIPADVISOR_API_KEY ingesteld: de reviewscore blijft zoals hij is.');
  process.exit(0);
}

const url = `https://api.content.tripadvisor.com/api/v1/location/${LOCATION}/details?language=nl&key=${encodeURIComponent(key)}`;
const response = await fetch(url, {
  // Een sleutel die aan het domein van de site is gekoppeld, verwacht deze afzender.
  headers: { accept: 'application/json', referer: 'https://nz-seafoodbar.nl' },
});
if (!response.ok) {
  console.error(`Tripadvisor gaf een fout (${response.status}): ${(await response.text()).slice(0, 300)}`);
  process.exit(1);
}

const place = await response.json();
if (!/nz\s*sea\s*food/i.test(place.name ?? '')) {
  console.error(`Onverwacht antwoord van Tripadvisor (naam: ${place.name}); de score is niet aangepast.`);
  process.exit(1);
}

const rating = Number(place.rating);
const count = Number(place.num_reviews);
if (!(rating >= 1 && rating <= 5) || !Number.isInteger(count) || count < 1) {
  console.error(`Onverwachte waarden van Tripadvisor (score ${place.rating}, aantal ${place.num_reviews}); niets aangepast.`);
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
