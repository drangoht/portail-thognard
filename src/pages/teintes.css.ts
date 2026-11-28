// Feuille générée au build à partir de sites.ts : la teinte de chaque site. Un fichier plutôt que des attributs
// style="", que la CSP (style-src 'self') interdit.
import type { APIRoute } from 'astro';
import { sites } from '../data/sites';

export const GET: APIRoute = () => {
  const regles = sites.map((site) => `[data-site='${site.subdomain}']{--site-hue:${site.hue}}`);
  const css = [`:root{--hue:${sites[0].hue}}`, ...regles].join('\n') + '\n';
  return new Response(css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
};
