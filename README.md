# Morpion (tic-tac-toe)

Jeu de morpion en 3×3, 4×4 et 5×5, contre l'ordinateur ou à deux. Application web 100 % front-end : aucun serveur, aucun compte, aucune donnée envoyée.

## Fonctionnalités

- Grilles 3×3, 4×4 et 5×5, avec alignement réglable (3, 4 ou 5 cases selon la grille).
- Contre l'ordinateur (facile, moyen, difficile ; le niveau difficile est imbattable en 3×3) ou à deux sur le même écran.
- Pseudos, choix du symbole (X ou O), alternance du premier joueur à chaque manche.
- Ligne gagnante surlignée, annulation du dernier coup, statistiques persistantes (victoires, égalités, séries).
- Jouable au clavier (flèches, Entrée ou Espace), accessible aux lecteurs d'écran.
- Interface en français et en anglais, thème clair, sombre ou système.
- Guide des règles, utilisable hors ligne après une première visite.

## Technologies

React 19, TypeScript, Vite, Tailwind CSS 4, zustand, React Router, Vitest.

## Prérequis

- Node.js 20.19 ou plus récent (22 recommandé) et npm.

## Installation

```bash
npm ci
```

## Configuration

Aucune variable n'est nécessaire pour jouer. Pour un déploiement, copiez `.env.example` vers `.env` et renseignez `SITE_URL` (URL publique, sans barre finale) : elle sert au sitemap, au `robots.txt`, aux liens canoniques et à l'image de partage. Voir `docs/CONFIGURATION.md`.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement (http://localhost:5173) |
| `npm run build` | Vérification des types, compilation et génération des pages statiques dans `dist/` |
| `npm run preview` | Sert le dossier `dist/` en local |
| `npm test` | Tests automatisés (Vitest) |
| `npm run lint` | Analyse ESLint |
| `npm run typecheck` | Vérification TypeScript |

## Déploiement

Le dossier `dist/` est un site statique à publier tel quel (Netlify, Cloudflare Pages, Vercel, GitHub Pages, nginx…). Les en-têtes de sécurité sont fournis dans `public/_headers` (Netlify, Cloudflare Pages) et `vercel.json`. Détails dans `docs/CONFIGURATION.md`.

## Favicons provisoires

Les fichiers `public/favicon.ico`, `favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `og-image.png` et `site.webmanifest` sont **provisoires** : remplacez-les par votre identité graphique définitive en conservant les mêmes noms et dimensions.

## Documentation

- `docs/GUIDE_UTILISATION.md` : installer, lancer et utiliser le jeu.
- `docs/DESCRIPTION_PROJET.md` : contexte, objectifs, évolutions possibles.
- `docs/ARCHITECTURE.md` : organisation du code.
- `docs/CONFIGURATION.md` : configuration, déploiement, sécurité.

## Licence

MIT (voir `LICENSE`), au nom de « Neel MJ » : modifiez ce fichier si vous souhaitez une autre licence.
