// Les sites publics hébergés sur le serveur. Les services à usage privé n'ont rien à faire ici.
// Les captures se refont avec tools/captures.py. Chaque texte existe en français et en anglais.
import type { ImageMetadata } from 'astro';

import apivolt from '../assets/captures/apivolt.png';
import architectures from '../assets/captures/architectures.png';
import drangit from '../assets/captures/drangit.png';
import drangohtsgames from '../assets/captures/drangohtsgames.png';
import huffmanweb from '../assets/captures/huffmanweb.png';
import glassbloom from '../assets/jeux/glassbloom.png';
import moneySurvivor from '../assets/jeux/money-survivor.png';
import smilyVolley from '../assets/jeux/smily-volley.png';
import snakeSnack from '../assets/jeux/snake-snack.png';

export type Lang = 'fr' | 'en';
export type Texte = Record<Lang, string>;

export interface Site {
  /** Sous-domaine de thognard.net. */
  subdomain: string;
  name: Texte;
  /** Une phrase courte, affichée sous le titre quand ce site y passe. */
  accroche: Texte;
  /** Ce qu'on y trouve, pour sa vitrine. */
  description: Texte;
  /** Ce qu'on peut y faire, en quelques mots chacun. */
  points: Record<Lang, string[]>;
  kind: Texte;
  languages: Texte;
  /** Chemin de la page d'accueil du site dans chaque langue (la même s'il n'existe qu'en une langue). */
  paths: Record<Lang, string>;
  /** Teinte OKLCH (0–360) du site : l'accent de sa vitrine et la couleur que prend la page quand on le regarde. */
  hue: number;
  capture: ImageMetadata;
  /** Vignettes affichées sous la capture (les jeux). */
  vignettes?: { image: ImageMetadata; alt: string }[];
  /** Lien secondaire facultatif. */
  extra?: { label: Texte; href: string };
}

export const sites: Site[] = [
  {
    subdomain: 'apivolt',
    name: { fr: 'Apivolt', en: 'Apivolt' },
    accroche: {
      fr: "La spec OpenAPI d'une API devient une interface qu'on utilise, retouchée en langage naturel.",
      en: "An API's OpenAPI spec becomes an interface you actually use, tweaked in plain language.",
    },
    description: {
      fr: "On importe la spec OpenAPI d'une API et on obtient aussitôt une interface : listes, fiches, formulaires. On la retouche ensuite en langage naturel, chaque retouche est versionnée. La démo, en lecture seule, montre PokeAPI et The Cat API ; l'outil complet s'installe en local.",
      en: "Import the OpenAPI spec of an API and get an interface right away: lists, detail views, forms. Then tweak it in plain language, with every tweak versioned. The read-only demo shows PokeAPI and The Cat API; the full tool runs on your own machine. The interface is in French.",
    },
    points: {
      fr: ['Une interface tirée de la spec, sans code', 'Des retouches en langage naturel', 'Open source, à installer avec npx apivolt'],
      en: ['An interface built from the spec, no code', 'Tweaks in plain language', 'Open source, install with npx apivolt'],
    },
    kind: { fr: 'Outil', en: 'Tool' },
    languages: { fr: 'Français', en: 'French' },
    paths: { fr: '/', en: '/' },
    hue: 205,
    capture: apivolt,
    extra: {
      label: { fr: 'Code source sur GitHub', en: 'Source code on GitHub' },
      href: 'https://github.com/drangoht/apivolt',
    },
  },
  {
    subdomain: 'architectures',
    name: { fr: 'Architectures en mouvement', en: 'Architectures in motion' },
    accroche: {
      fr: "Neuf schémas animés pour voir ce qu'une architecture change vraiment, à travers un même virement de 250 €.",
      en: 'Nine animated diagrams that show what an architecture really changes, through one €250 bank transfer.',
    },
    description: {
      fr: "Un virement de 250 € d'Alice à Bob, raconté par neuf schémas animés. Chaque architecture y montre ce qu'elle change vraiment : le sens des dépendances, les allers-retours, les pannes, les files qui débordent.",
      en: 'A €250 transfer from Alice to Bob, told by nine animated diagrams. Each architecture shows what it really changes: which way dependencies point, the round trips, the failures, the queues that overflow.',
    },
    points: {
      fr: ['Neuf schémas animés à piloter', 'Six questions pour choisir une architecture', 'Le même virement de bout en bout'],
      en: ['Nine animated diagrams you control', 'Six questions to choose an architecture', 'The same transfer from end to end'],
    },
    kind: { fr: 'Schémas animés', en: 'Animated diagrams' },
    languages: { fr: 'Français, anglais', en: 'English, French' },
    paths: { fr: '/', en: '/en/' },
    hue: 268,
    capture: architectures,
  },
  {
    subdomain: 'drangit',
    name: { fr: 'Drangit', en: 'Drangit' },
    accroche: {
      fr: "Tout ce que j'écris en public, à explorer depuis un terminal dans le navigateur.",
      en: 'Everything I write in the open, to explore from a terminal in your browser.',
    },
    description: {
      fr: "Ce que j'écris en public : projets perso, katas, expériences et les outils auxquels je reviens sans cesse.",
      en: 'Everything I write in the open: side projects, katas, experiments and the tools I keep coming back to.',
    },
    points: {
      fr: ['Tous mes dépôts publics', 'Une interface en ligne de commande', 'Recherche par langage et par sujet'],
      en: ['All my public repositories', 'A command-line interface', 'Search by language and topic'],
    },
    kind: { fr: 'Code', en: 'Code' },
    languages: { fr: 'Français, anglais', en: 'English, French' },
    paths: { fr: '/fr/', en: '/en/' },
    hue: 152,
    capture: drangit,
  },
  {
    subdomain: 'drangohtsgames',
    name: { fr: 'Drangoht Games', en: 'Drangoht Games' },
    accroche: {
      fr: 'Mes jeux publiés sur itch.io, la plupart jouables directement dans le navigateur.',
      en: 'My games released on itch.io, most of them playable right in your browser.',
    },
    description: {
      fr: "Tous les jeux que j'ai publiés sur itch.io, réunis en un seul endroit, et la plupart jouables dans le navigateur.",
      en: 'Every game I have released on itch.io, in one place, most of them playable in the browser.',
    },
    points: {
      fr: ['Jouables sans rien installer', 'Filtres par genre et par plateforme', 'Les jeux Roblox à part'],
      en: ['Play without installing anything', 'Filters by genre and platform', 'Roblox games on their own page'],
    },
    kind: { fr: 'Jeux', en: 'Games' },
    languages: { fr: 'Français, anglais', en: 'English, French' },
    paths: { fr: '/fr/', en: '/en/' },
    hue: 22,
    capture: drangohtsgames,
    vignettes: [
      { image: glassbloom, alt: 'Glassbloom' },
      { image: snakeSnack, alt: 'Snake Snack' },
      { image: smilyVolley, alt: 'Smily Volley' },
      { image: moneySurvivor, alt: 'Money Survivor' },
    ],
  },
  {
    subdomain: 'huffmanweb',
    name: { fr: 'Algorithme de Huffman', en: 'Huffman coding' },
    accroche: {
      fr: 'La compression de Huffman à manipuler : encodez un texte, décodez du binaire.',
      en: 'Huffman compression, hands on: encode a text, decode binary.',
    },
    description: {
      fr: 'La compression de Huffman à manipuler dans le navigateur : on encode un texte, on décode du binaire.',
      en: 'Huffman compression to play with in the browser: encode a text, decode binary. The site is in French.',
    },
    points: {
      fr: ['Encodage de texte', 'Décodage binaire', 'Une console rétro à phosphore vert'],
      en: ['Text encoding', 'Binary decoding', 'A retro green-phosphor console'],
    },
    kind: { fr: 'Algorithmique', en: 'Algorithms' },
    languages: { fr: 'Français', en: 'French' },
    paths: { fr: '/', en: '/' },
    hue: 128,
    capture: huffmanweb,
    extra: {
      label: {
        fr: "Politique de confidentialité de l'application Huffman Playground",
        en: 'Privacy policy of the Huffman Playground app (in French)',
      },
      href: 'https://huffmanplayground-rules.thognard.net/',
    },
  },
];

export const urlOf = (site: Site, lang: Lang) => `https://${site.subdomain}.thognard.net${site.paths[lang]}`;
