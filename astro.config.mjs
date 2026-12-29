import { defineConfig } from 'astro/config';
// Fully static: every page is written to HTML at build time, so any free static host can serve it.
export default defineConfig({
  site: process.env.SITE_URL || 'https://tiny-solver.github.io',
  base: process.env.SITE_BASE || '/game-art-styles',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
