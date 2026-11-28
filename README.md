# Portail thognard.net

Page d'accueil de https://thognard.net, qui regroupe les sites publics hébergés sur le même serveur.

- **Astro** en sortie 100 % statique : une page HTML, une feuille de style, un petit module JS (le défilement du
  sous-domaine), polices auto-hébergées (Bricolage Grotesque, Instrument Sans via Fontsource).
- Aucun script ni style en ligne : CSP stricte `default-src 'self'`.
- Animations : une seule séquence d'ouverture, puis uniquement en réponse au survol ou au focus. Tout est coupé avec
  `prefers-reduced-motion`. Thème clair ou sombre selon le système.

## Ajouter ou retirer un site

Modifier `src/data/sites.ts`, puis redéployer.

## Développer

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # produit dist/
```

## Déployer

Voir [deploy/LISEZMOI.md](deploy/LISEZMOI.md).
