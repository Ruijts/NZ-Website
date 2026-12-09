// Haalt de laatste posts van Instagram op: de gegevens komen in src/data/instagram.json,
// de foto's in src/assets/instagram/. De pagina /social/ toont ze.
//
// Gebruik:  INSTAGRAM_TOKEN=... node scripts/instagram.mjs
//           INSTAGRAM_TOKEN=... node scripts/instagram.mjs --verleng   (sleutel 60 dagen verlengen)
// Zonder sleutel doet het script niets en blijft alles zoals het is.
// Op GitHub draait dit vanzelf (.github/workflows/instagram.yml). Uitleg: README.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/instagram.json', import.meta.url);
const FOLDER = new URL('../src/assets/instagram/', import.meta.url);
const API = process.env.INSTAGRAM_API ?? 'https://graph.instagram.com'; // alleen bij het testen wijkt dit af
const MAX = 13; // één grote post bovenaan en twaalf in het raster
const KEEP = new Set(['LEESMIJ.md']);
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

const token = process.env.INSTAGRAM_TOKEN;
if (!token) {
  console.log('Geen INSTAGRAM_TOKEN ingesteld: de posts blijven zoals ze zijn.');
  process.exit(0);
}

async function ask(path, params) {
  const url = `${API}/${path}?${new URLSearchParams({ ...params, access_token: token })}`;
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.error) {
    // de sleutel staat in het adres: nooit het adres zelf tonen
    throw new Error(`Instagram gaf een fout (${response.status}): ${body.error?.message ?? 'onbekend'}`);
  }
  return body;
}

// ---- sleutel verlengen ------------------------------------------------------
// Een sleutel is 60 dagen geldig en kan steeds met 60 dagen verlengd worden.
// Geeft Instagram daarbij een andere sleutel terug, dan komt die in het bestand
// dat INSTAGRAM_TOKEN_OUT aanwijst, zodat de taak op GitHub hem kan bewaren.
if (process.argv.includes('--verleng')) {
  try {
    const fresh = await ask('refresh_access_token', { grant_type: 'ig_refresh_token' });
    const days = Math.round(Number(fresh.expires_in) / 86400);
    if (fresh.access_token && fresh.access_token !== token) {
      if (process.env.INSTAGRAM_TOKEN_OUT) await writeFile(process.env.INSTAGRAM_TOKEN_OUT, fresh.access_token);
      console.log(`Sleutel verlengd (${days} dagen). Instagram gaf een nieuwe sleutel terug.`);
    } else {
      console.log(`Sleutel verlengd: nog ${days} dagen geldig.`);
    }
    process.exit(0);
  } catch (error) {
    console.error(String(error.message ?? error));
    process.exit(1);
  }
}

// ---- posts ophalen ----------------------------------------------------------
/** Hashtags onderaan een bijschrift horen bij Instagram, niet op de site. */
function tidy(caption = '') {
  const lines = caption.replace(/\r/g, '').split('\n').map((line) => line.trim());
  while (lines.length > 0 && /^([#.·•\s]|#[\p{L}\p{N}_]+)*$/u.test(lines.at(-1))) lines.pop();
  if (lines.length > 0) lines[lines.length - 1] = lines.at(-1).replace(/(\s+#[\p{L}\p{N}_]+)+$/u, '');
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/** De foto bij een post: bij een video het voorbeeldbeeld, bij meerdere foto's de eerste. */
function picture(item) {
  if (item.media_type === 'VIDEO') return item.thumbnail_url;
  if (item.media_type === 'CAROUSEL_ALBUM') {
    const first = item.children?.data?.[0];
    return first?.media_type === 'VIDEO' ? first.thumbnail_url : (first?.media_url ?? item.media_url);
  }
  return item.media_url;
}

try {
  const me = await ask('me', { fields: 'username' });
  const feed = await ask('me/media', {
    fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}',
    limit: '30',
  });
  if (!Array.isArray(feed.data)) throw new Error('Onverwacht antwoord van Instagram: geen lijst met posts.');

  await mkdir(FOLDER, { recursive: true });
  const present = new Set(await readdir(FOLDER));
  const posts = [];

  for (const item of feed.data) {
    if (posts.length >= MAX) break;
    const source = picture(item);
    if (!/^\d+$/.test(item.id ?? '') || !source || !item.permalink || !item.timestamp) continue;

    // Het adres van een foto bij Instagram verloopt, dus de foto wordt hier bewaard.
    let file = [...present].find((name) => name.startsWith(`${item.id}.`));
    if (!file) {
      const response = await fetch(source);
      const extension = TYPES[(response.headers.get('content-type') ?? '').split(';')[0]];
      if (!response.ok || !extension) continue; // geen bruikbare foto: post overslaan
      file = `${item.id}.${extension}`;
      await writeFile(new URL(file, FOLDER), Buffer.from(await response.arrayBuffer()));
      present.add(file);
    }

    posts.push({
      id: item.id,
      type: item.media_type === 'VIDEO' ? 'video' : item.media_type === 'CAROUSEL_ALBUM' ? 'album' : 'image',
      caption: tidy(item.caption),
      date: new Date(item.timestamp).toISOString(),
      url: item.permalink,
      image: file,
    });
  }

  if (posts.length === 0) throw new Error('Instagram gaf geen bruikbare posts terug; er is niets aangepast.');

  // foto's van posts die niet meer getoond worden, gaan weg
  const used = new Set(posts.map((post) => post.image));
  for (const name of present) {
    if (!used.has(name) && !KEEP.has(name)) await rm(new URL(name, FOLDER));
  }

  const current = JSON.parse(await readFile(FILE, 'utf8'));
  if (current.username === me.username && JSON.stringify(current.posts) === JSON.stringify(posts)) {
    console.log(`Ongewijzigd: ${posts.length} posts van @${me.username}.`);
  } else {
    const next = { username: me.username, updated: new Date().toISOString().slice(0, 10), posts };
    await writeFile(FILE, JSON.stringify(next, null, 2) + '\n');
    console.log(`Bijgewerkt: ${posts.length} posts van @${me.username}, de nieuwste van ${posts[0].date.slice(0, 10)}.`);
  }
} catch (error) {
  console.error(String(error.message ?? error));
  process.exit(1);
}
