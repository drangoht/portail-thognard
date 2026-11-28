// Les textes de l'interface, en français (racine du site) et en anglais (/en/).
import type { Lang } from './data/sites';

export const langs: Lang[] = ['fr', 'en'];

/** Chemin de la page d'accueil dans chaque langue. */
export const homePath: Record<Lang, string> = { fr: '/', en: '/en/' };

export const ui = {
  fr: {
    htmlTitle: 'thognard.net',
    description: "Les sites publics de thognard.net : schémas d'architecture animés, code, jeux et algorithmes.",
    h1: 'thognard.net, les sites publics',
    skip: 'Aller aux sites',
    shortcuts: 'Aller à un site',
    sitesHeading: 'Les sites',
    gamesLabel: 'Quelques jeux',
    open: (host: string) => `Ouvrir ${host}`,
    languageNav: 'Langue',
    // Espace insécable avant les deux-points, à la française.
    footerCode: 'Le code de ce portail :',
    footerMore: 'Mes autres projets :',
    ogLocale: 'fr_FR',
    ogImage: '/og.jpg',
  },
  en: {
    htmlTitle: 'thognard.net',
    description: 'The public sites of thognard.net: animated architecture diagrams, code, games and algorithms.',
    h1: 'thognard.net, the public sites',
    skip: 'Skip to the sites',
    shortcuts: 'Go to a site',
    sitesHeading: 'The sites',
    gamesLabel: 'A few games',
    open: (host: string) => `Open ${host}`,
    languageNav: 'Language',
    footerCode: 'The code of this portal:',
    footerMore: 'My other projects:',
    ogLocale: 'en_US',
    ogImage: '/og-en.jpg',
  },
} as const;

/** Nom de chaque langue, écrit dans cette langue, pour le sélecteur. */
export const langNames: Record<Lang, string> = { fr: 'Français', en: 'English' };
