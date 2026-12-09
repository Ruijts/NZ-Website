// Loopt elke pagina van de gebouwde site na op een reeks schermbreedtes, van
// kleine telefoon tot ultrabreed scherm, en meldt alles wat niet past:
//   1. de pagina kan zijwaarts scrollen
//   2. iets zichtbaars valt buiten het scherm
//   3. tekst steekt buiten zijn knop of vak
//   4. onderdelen van de menubalk overlappen
//   5. een knoptekst breekt over twee regels
//   6. een tijd of prijs breekt over twee regels
//   7. de scroll-animaties staan stil of blijven half onthuld hangen
//
// Gebruik: `npm run responsive` (bouwt eerst de site).

import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const DIST = new URL('../dist/', import.meta.url).pathname;
// Een pagina die uit staat (zoals Social, zie `showSocial` in src/data/site.ts) wordt overgeslagen.
const PAGES = ['/', '/menu/', '/over/', '/galerij/', '/social/', '/vacatures/'].filter((path) => existsSync(join(DIST, path, 'index.html')));
const WIDTHS = [320, 360, 375, 390, 414, 480, 600, 601, 768, 820, 900, 901, 1024, 1160, 1161, 1280, 1366, 1440, 1536, 1680, 1920, 2032, 2560, 3440];

const chromePath = process.env.CHROME_PATH || Launcher.getInstallations()[0];
if (!chromePath) {
  console.error('Geen Chrome gevonden. Installeer Chrome of zet CHROME_PATH.');
  process.exit(1);
}

// Kleine server die de gebouwde site (de map dist/) aanbiedt.
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(DIST, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('niet gevonden');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const BASE = `http://127.0.0.1:${server.address().port}`;
try {
  await readFile(join(DIST, 'index.html'));
} catch {
  console.error('De map dist/ ontbreekt. Bouw eerst de site: npm run build');
  process.exit(1);
}

/** Controles 1 t/m 6: draait in de pagina zelf. */
function inspectLayout() {
  const out = [];
  const vw = document.documentElement.clientWidth;
  const describe = (el) =>
    el.tagName.toLowerCase() +
    (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : '') +
    ' "' + (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28) + '"';

  const sideways = document.documentElement.scrollWidth - vw;
  if (sideways > 0) out.push(`pagina scrolt ${sideways}px zijwaarts`);

  for (const el of document.querySelectorAll('body *')) {
    // De fotostrook en de rubriekenbalk van de kaart schuiven bewust, de golf in de hero is bewust afgekapt,
    // de skiplink staat bewust buiten beeld.
    if (el.closest('.strip, .acc__nav, .hero__sweep, svg, .skip')) continue;
    // Een foto mag binnen zijn kader iets groter zijn (inzoomen bij scrollen): het kader kapt hem af
    // en wordt zelf wel gecontroleerd.
    if (el.parentElement?.closest('.photo')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const style = getComputedStyle(el);
    if (style.visibility === 'hidden' || style.position === 'fixed') continue;
    if (r.right > vw + 1 || r.left < -1) out.push(`buiten beeld: ${describe(el)} (${Math.round(r.left)} tot ${Math.round(r.right)})`);
  }

  for (const el of document.querySelectorAll('.btn, .acc__tab, .hero__link, .more, .lnk, .round, h1, h2, h3, .eyebrow, .mrow__name, .mrow__prices, .hours__row, .status')) {
    if (el.closest('.strip') || !el.getClientRects().length) continue;
    if (getComputedStyle(el).display !== 'inline' && el.scrollWidth > el.clientWidth + 1) {
      out.push(`tekst past niet: ${describe(el)} (${el.scrollWidth} in ${el.clientWidth})`);
    }
  }

  const parts = [...document.querySelectorAll('.header__logo, .header__nav, .status, .header__side .btn, .header__toggle')]
    .filter((el) => el.getClientRects().length)
    .map((el) => [describe(el), el.getBoundingClientRect()]);
  for (let i = 0; i < parts.length; i++) {
    for (let j = i + 1; j < parts.length; j++) {
      const [a, ra] = parts[i];
      const [b, rb] = parts[j];
      if (ra.right > rb.left + 0.5 && rb.right > ra.left + 0.5) out.push(`menubalk overlapt: ${a} en ${b}`);
    }
  }

  for (const el of document.querySelectorAll('.btn, .hero__link')) {
    const label = [...el.querySelectorAll('span')].find((s) => s.getClientRects().length);
    if (!label) continue;
    const oneLine = parseFloat(getComputedStyle(el).fontSize) * 1.7;
    if (label.getBoundingClientRect().height > oneLine * 1.6) out.push(`knoptekst breekt af: ${describe(el)}`);
  }

  // Tijden, prijzen en de open/gesloten-regel horen op één regel te blijven.
  for (const el of document.querySelectorAll('.hours__row dd, .mrow__amount, .status, .fact [data-today-hours]')) {
    if (!el.getClientRects().length) continue;
    const oneLine = parseFloat(getComputedStyle(el).fontSize) * 1.7;
    if (el.getBoundingClientRect().height > oneLine * 1.5) out.push(`breekt over twee regels: ${describe(el)}`);
  }

  return [...new Set(out)];
}

/** Controle 7, voor één schermstand: draait in de pagina zelf. */
function inspectMotion() {
  const supported = CSS.supports('animation-timeline: view()');
  const vh = innerHeight;
  let animated = 0;
  const stuck = [];
  for (const el of document.querySelectorAll('.rv, .wipe, .line-in')) {
    const style = getComputedStyle(el);
    if (style.animationName !== 'none') animated++;
    const r = el.getBoundingClientRect();
    // Ruim in beeld (minstens 320 px boven de onderrand): dan hoort de animatie klaar te zijn.
    if (r.top < 0 || r.bottom > vh - 320) continue;
    const clip = style.clipPath;
    const hidden = clip !== 'none' && !/^inset\((-?[\d.]+(px|%)?) 0(px|%)? (-?[\d.]+(px|%)?) 0(px|%)?\)$|^inset\(0(px|%)?( 0(px|%)?){0,3}\)$|^inset\(-?[\d.]+% 0(px|%)?\)$/.test(clip);
    if (Number(style.opacity) < 0.99 || hidden) stuck.push(`${el.className.split(' ').slice(0, 2).join('.')} (opacity ${style.opacity}, uitsnede ${clip})`);
  }
  return { supported, animated, stuck };
}

let problems = 0;
const report = (width, path, findings) => {
  if (!findings.length) return;
  problems += findings.length;
  console.log(`\n[${width}px] ${path}`);
  findings.slice(0, 12).forEach((f) => console.log('   - ' + f));
};

const browser = await puppeteer.launch({ executablePath: chromePath, args: ['--no-sandbox'] });
const page = await browser.newPage();

try {
  for (const width of WIDTHS) {
    const height = width < 700 ? 800 : width < 1700 ? 900 : 1300;
    await page.setViewport({ width, height });
    for (const path of PAGES) {
      await page.goto(BASE + path, { waitUntil: 'networkidle0' });
      const findings = await page.evaluate(inspectLayout);

      // Scroll-animaties: op drie breedtes de hele pagina doorlopen.
      if ([390, 1440, 2560].includes(width)) {
        const total = await page.evaluate(() => document.documentElement.scrollHeight);
        let animated = 0;
        let supported = true;
        const stuck = new Set();
        for (let y = 0; y < total; y += Math.round(height / 2)) {
          await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
          await wait(80);
          const motion = await page.evaluate(inspectMotion);
          supported = motion.supported;
          animated = Math.max(animated, motion.animated);
          motion.stuck.forEach((s) => stuck.add(s));
        }
        const expected = await page.$$eval('.rv, .wipe, .line-in', (els) => els.length);
        if (supported && expected > 0 && animated === 0) findings.push('scroll-animaties staan stil in de gebouwde site');
        stuck.forEach((s) => findings.push(`blijft half onthuld: ${s}`));
      }
      report(width, path, findings);
    }
  }
} finally {
  await browser.close();
  server.close();
}

console.log(`\n${WIDTHS.length} schermbreedtes x ${PAGES.length} pagina's nagelopen: ${problems === 0 ? 'alles past.' : problems + ' bevinding(en).'}`);
process.exit(problems === 0 ? 0 : 1);
