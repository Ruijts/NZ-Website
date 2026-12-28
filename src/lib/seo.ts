// Gestructureerde gegevens (schema.org) voor zoekmachines. Hiermee weet Google
// dat dit een restaurant is, waar het zit, wanneer het open is en wat er op de kaart staat.

import { site, hours, exceptions } from '../data/site';
import type { MenuPanel, MenuPrice } from '../data/menu';

const SCHEMA_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}

function openingHours() {
  // Dagen met dezelfde tijden worden samengenomen.
  const groups = new Map<string, string[]>();
  hours.forEach((day, index) => {
    if (!day) return;
    const key = `${day[0]}-${day[1]}`;
    groups.set(key, [...(groups.get(key) ?? []), SCHEMA_DAYS[index]!]);
  });
  return [...groups.entries()].map(([key, days]) => {
    const [opens, closes] = key.split('-');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes };
  });
}

/** Afwijkende dagen die nog komen. Een gesloten dag is voor Google 00:00 tot 00:00. */
function specialHours() {
  const today = new Date().toISOString().slice(0, 10);
  return Object.entries(exceptions)
    .filter(([date]) => date >= today)
    .map(([date, day]) => ({
      '@type': 'OpeningHoursSpecification',
      validFrom: date,
      validThrough: date,
      opens: day ? day[0] : '00:00',
      closes: day ? day[1] : '00:00',
    }));
}

export function restaurantSchema() {
  const special = specialHours();
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${site.url}/#restaurant`,
    name: site.name,
    description: site.description,
    url: `${site.url}/`,
    image: absoluteUrl('/og-nz-seafoodbar.jpg'),
    telephone: site.phone.international,
    email: site.email,
    servesCuisine: ['Vis', 'Zeevruchten', 'Seafood'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetPlain,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude },
    hasMap: site.mapsUrl,
    openingHoursSpecification: openingHours(),
    ...(special.length ? { specialOpeningHoursSpecification: special } : {}),
    menu: absoluteUrl('/menu/'),
    hasMenu: { '@id': `${site.url}/menu/#menu` },
    acceptsReservations: true,
    // de eigen pagina's van het restaurant elders op het web
    sameAs: [site.social.instagram, site.social.tripadvisorPage],
  };
}

function toNumber(amount: string): number | null {
  const value = Number(amount.replace(',', '.'));
  return Number.isFinite(value) ? value : null;
}

function offers(prices: MenuPrice[]) {
  const list = prices.flatMap((price) => {
    const value = toNumber(price.amount);
    if (value === null) return []; // "dagprijs": geen vast bedrag
    const label = price.before ?? price.after;
    return [{ '@type': 'Offer', price: value.toFixed(2), priceCurrency: 'EUR', ...(label ? { name: label } : {}) }];
  });
  if (list.length === 0) return {};
  return { offers: list.length === 1 ? list[0] : list };
}

export function menuSchema(menu: MenuPanel[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${site.url}/menu/#menu`,
    name: `Menukaart ${site.name}`,
    url: absoluteUrl('/menu/'),
    inLanguage: 'nl',
    hasMenuSection: menu.flatMap((panel) =>
      panel.groups.map((group) => ({
        '@type': 'MenuSection',
        name: group.title,
        ...(group.note ? { description: group.note } : {}),
        hasMenuItem: group.items.map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          ...offers(item.prices),
        })),
      })),
    ),
  };
}

/** Voor de homepage: de naam van de site zoals Google die boven een zoekresultaat toont. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/`,
    inLanguage: 'nl',
    publisher: { '@id': `${site.url}/#restaurant` },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}
