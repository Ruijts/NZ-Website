// Laat na een mislukte Lighthouse-controle per pagina zien welke onderdelen niet slagen,
// zodat de oorzaak in het logboek staat en het rapport niet gedownload hoeft te worden.
// Leest de metingen die `lhci autorun` in de map .lighthouseci/ heeft gezet.

import { existsSync, readdirSync, readFileSync } from 'node:fs';

const DIR = '.lighthouseci';
if (!existsSync(DIR)) process.exit(0);

const seen = new Set();
for (const file of readdirSync(DIR).filter((name) => /^lhr-.*\.json$/.test(name)).sort()) {
  const lhr = JSON.parse(readFileSync(`${DIR}/${file}`, 'utf8'));
  const path = new URL(lhr.finalDisplayedUrl ?? lhr.finalUrl ?? lhr.requestedUrl).pathname;
  if (seen.has(path)) continue; // per pagina is één meting genoeg
  seen.add(path);

  for (const category of Object.values(lhr.categories)) {
    if (category.score === null || category.score >= 1) continue;
    const failed = category.auditRefs
      .map((ref) => ({ ref, audit: lhr.audits[ref.id] }))
      .filter(({ ref, audit }) => ref.weight > 0 && audit && audit.score !== null && audit.score < 0.9);
    if (!failed.length) continue;
    console.log(`\n${path}  ${category.title}: ${Math.round(category.score * 100)}`);
    for (const { ref, audit } of failed) {
      console.log(`  - ${audit.id} (weegt ${ref.weight}): ${audit.title}${audit.displayValue ? ` [${audit.displayValue}]` : ''}`);
      for (const item of (audit.details?.items ?? []).slice(0, 3)) {
        const where = item.node?.snippet ?? item.node?.selector ?? item.url ?? '';
        if (where) console.log(`      ${String(where).replace(/\s+/g, ' ').slice(0, 200)}`);
      }
    }
  }
}
