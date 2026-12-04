// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Het adres waar de site komt te staan. Canonieke adressen, de sitemap en de
// gestructureerde gegevens voor Google worden hiervan afgeleid.
export default defineConfig({
  site: 'https://nz-seafoodbar.nl',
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
