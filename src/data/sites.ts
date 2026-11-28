// Les sites publics hébergés sur le serveur. Les services à usage privé n'ont rien à faire ici.
// Les captures se refont avec tools/captures.py.
import type { ImageMetadata } from 'astro';

import architectures from '../assets/captures/architectures.png';
import drangit from '../assets/captures/drangit.png';
import drangohtsgames from '../assets/captures/drangohtsgames.png';
import huffmanweb from '../assets/captures/huffmanweb.png';
import glassbloom from '../assets/jeux/glassbloom.png';
import moneySurvivor from '../assets/jeux/money-survivor.png';
import smilyVolley from '../assets/jeux/smily-volley.png';
import snakeSnack from '../assets/jeux/snake-snack.png';

export interface Site {
  /** Sous-domaine de thognard.net. */
  subdomain: string;
  name: string;
  /** Une phrase qui dit ce qu'on y trouve. */
  description: string;
  /** Ce qu'on peut y faire, en quelques mots chacun. */
  points: string[];
  kind: string;
  languages: string;
  /** Teinte OKLCH (0–360) du site : l'accent de sa vitrine et la couleur que prend la page quand on le regarde. */
  hue: number;
  capture: ImageMetadata;
  /** Vignettes affichées sous la capture (les jeux). */
  vignettes?: { image: ImageMetadata; alt: string }[];
  /** Lien secondaire facultatif. */
  extra?: { label: string; href: string };
}

export const sites: Site[] = [
  {
    subdomain: 'architectures',
    name: 'Architectures en mouvement',
    description:
      "Un virement de 250 € d'Alice à Bob, raconté par neuf schémas animés. Chaque architecture y montre ce qu'elle change vraiment : le sens des dépendances, les allers-retours, les pannes, les files qui débordent.",
    points: ['Neuf schémas animés à piloter', 'Six questions pour choisir une architecture', 'Le même virement de bout en bout'],
    kind: 'Schémas animés',
    languages: 'Français, anglais',
    hue: 268,
    capture: architectures,
  },
  {
    subdomain: 'drangit',
    name: 'Drangit',
    description:
      "Ce que j'écris en public : projets perso, katas, expériences et les outils auxquels je reviens sans cesse.",
    points: ['Tous mes dépôts publics', 'Une interface en ligne de commande', 'Recherche par langage et par sujet'],
    kind: 'Code',
    languages: 'Français, anglais',
    hue: 152,
    capture: drangit,
  },
  {
    subdomain: 'drangohtsgames',
    name: 'Drangoht Games',
    description: "Tous les jeux que j'ai publiés sur itch.io, réunis en un seul endroit, et la plupart jouables dans le navigateur.",
    points: ['Jouables sans rien installer', 'Filtres par genre et par plateforme', 'Les jeux Roblox à part'],
    kind: 'Jeux',
    languages: 'Français, anglais',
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
    name: 'Algorithme de Huffman',
    description: "La compression de Huffman à manipuler dans le navigateur : on encode un texte, on décode du binaire.",
    points: ['Encodage de texte', 'Décodage binaire', 'Une console rétro à phosphore vert'],
    kind: 'Algorithmique',
    languages: 'Français',
    hue: 128,
    capture: huffmanweb,
    extra: {
      label: "Politique de confidentialité de l'application Huffman Playground",
      href: 'https://huffmanplayground-rules.thognard.net/',
    },
  },
];

export const urlOf = (site: Site) => `https://${site.subdomain}.thognard.net/`;
