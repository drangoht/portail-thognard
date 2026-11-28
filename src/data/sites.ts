// Les sites publics hébergés sur le serveur. Les services à usage privé n'ont rien à faire ici.
export interface Site {
  /** Sous-domaine de thognard.net. */
  subdomain: string;
  name: string;
  description: string;
  /** Genre du site, en un ou deux mots. */
  kind: string;
  /** Langues du contenu. */
  languages: string;
  /** Lien secondaire facultatif (affiché sous la ligne, hors du lien principal). */
  extra?: { label: string; href: string };
}

export const sites: Site[] = [
  {
    subdomain: 'architectures',
    name: 'Architectures en mouvement',
    description:
      "Un virement de 250 € d'Alice à Bob, raconté par neuf schémas animés. Chaque architecture y montre ce qu'elle change vraiment : le sens des dépendances, les allers-retours, les pannes, les files qui débordent.",
    kind: 'Schémas animés',
    languages: 'Français',
  },
  {
    subdomain: 'drangit',
    name: 'Drangit',
    description:
      "Ce que j'écris en public : projets perso, katas, expériences et les outils auxquels je reviens sans cesse.",
    kind: 'Code',
    languages: 'Français, anglais',
  },
  {
    subdomain: 'drangohtsgames',
    name: 'Drangoht Games',
    description: "Tous les jeux que j'ai publiés sur itch.io, réunis en un seul endroit.",
    kind: 'Jeux',
    languages: 'Français, anglais',
  },
  {
    subdomain: 'huffmanweb',
    name: 'Algorithme de Huffman',
    description: 'La compression de Huffman à manipuler directement dans le navigateur.',
    kind: 'Algorithmique',
    languages: 'Français',
    extra: {
      label: "Politique de confidentialité de l'application Huffman Playground",
      href: 'https://huffmanplayground-rules.thognard.net/',
    },
  },
];

export const urlOf = (site: Site) => `https://${site.subdomain}.thognard.net/`;
