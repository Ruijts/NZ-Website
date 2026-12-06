// Interne links en bestanden uit public/ gaan via link(), zodat de site ook werkt als hij
// niet in de hoofdmap van een domein staat (bijvoorbeeld op GitHub Pages: /NZ-Website/).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function link(path: string): string {
  return `${base}${path}`;
}
