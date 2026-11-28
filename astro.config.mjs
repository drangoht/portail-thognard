// @ts-check
import { defineConfig } from 'astro/config';

// Site 100 % statique : `npm run build` produit dist/, servi tel quel par nginx (cf. deploy/).
export default defineConfig({
  site: 'https://thognard.net',
  build: {
    // Pas de <style> ni de <script> en ligne : la CSP du conteneur n'autorise que 'self'.
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
