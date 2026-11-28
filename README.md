# Portail thognard.net

Page d'accueil de https://thognard.net, qui regroupe les sites publics hébergés sur le même serveur.

- **Astro** en sortie 100 % statique, polices auto-hébergées (Bricolage Grotesque, Instrument Sans via Fontsource).
- **Images** : vraies captures des sites, converties au build en AVIF (repli WebP) à plusieurs largeurs, chargées
  à la demande, dimensions réservées (pas de décalage de mise en page).
- **Couleur** : chaque site a sa teinte OKLCH (`hue` dans `src/data/sites.ts`). Le fond prend la teinte du site
  affiché dans l'en-tête, puis celle de la vitrine qu'on lit ; la transition passe par une propriété typée
  (`@property --hue`). Les teintes arrivent par `/teintes.css`, généré au build depuis `sites.ts`.
- **Mouvement** : séquence d'ouverture, sous-domaine du titre et pile de captures qui défilent ensemble, aurore
  lente en fond ; plus bas, animations liées au défilement en CSS seul (`animation-timeline: view()`), sans effet
  sur les navigateurs qui ne les gèrent pas. Tout est coupé avec `prefers-reduced-motion`.
- **Sécurité** : aucun script ni style en ligne, CSP `default-src 'self'`.
- Thème clair ou sombre selon le système ; contrastes au niveau AA dans les deux.
- **Langues** : français à la racine, anglais sous `/en/` (même composant `src/components/Portail.astro`, textes de
  l'interface dans `src/i18n.ts`, textes des sites dans `sites.ts`), liens `hreflang` et sélecteur de langue.
  L'accroche sous le titre change avec le site affiché.

## Ajouter ou retirer un site

Modifier `src/data/sites.ts` (texte, teinte, capture), refaire les visuels si besoin, puis redéployer.

## Refaire les visuels

```sh
py -3.13 tools/captures.py            # captures des sites et jaquettes des jeux
npm run build && npm run preview      # puis, dans un autre terminal :
py -3.13 tools/captures.py --apercu   # images d'aperçu public/og.jpg (fr) et og-en.jpg (en)
```

## Développer

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # produit dist/
```

## Déployer

Voir [deploy/LISEZMOI.md](deploy/LISEZMOI.md).
