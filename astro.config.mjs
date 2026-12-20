// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const google = fontProviders.google();

// https://astro.build/config
export default defineConfig({
  // Set SITE_URL to the real domain at build time: it drives canonical, Open Graph and sitemap URLs.
  site: process.env.SITE_URL ?? 'https://example.com',
  integrations: [sitemap()],
  fonts: [
    { provider: google, name: 'Geist', cssVariable: '--font-geist', weights: [300, 400, 500, 600, 700], styles: ['normal'], subsets: ['latin'] },
    { provider: google, name: 'Geist Mono', cssVariable: '--font-geist-mono', weights: [400, 500], styles: ['normal'], subsets: ['latin'], fallbacks: ['ui-monospace', 'monospace'] },
    { provider: google, name: 'IBM Plex Sans Thai', cssVariable: '--font-plex-thai', weights: [400, 500, 600], styles: ['normal'], subsets: ['thai'] },
    { provider: google, name: 'Noto Sans Thai Looped', cssVariable: '--font-looped', weights: [300], styles: ['normal'], subsets: ['thai'] },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
