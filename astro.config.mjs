// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Het adres waar de site komt te staan. Canonieke adressen en de sitemap worden
// hiervan afgeleid. Voor een proefversie op een ander adres (GitHub Pages) geeft
// de publicatietaak SITE_URL en SITE_BASE mee; zonder die twee geldt het echte adres.
export default defineConfig({
  site: process.env.SITE_URL || 'https://nz-seafoodbar.nl',
  base: process.env.SITE_BASE || '/',
  // Zelfde adressen als de huidige site (/menu/, /over/, /galerij/, /vacatures/),
  // zodat bestaande vermeldingen in Google blijven kloppen.
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [sitemap()],
  vite: {
    build: {
      // Bewust esbuild in plaats van de standaard (lightningcss): die voegt
      // `animation-timeline` samen met `animation`, waardoor browsers de regel
      // negeren en de scroll-animaties in de gebouwde site stilvallen.
      cssMinify: 'esbuild',
    },
  },
});
