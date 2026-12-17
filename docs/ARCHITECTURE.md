# Architecture

Application 100 % front-end : il n'y a ni backend, ni API, ni base de données. Les seuls échanges de données sont les lectures et écritures dans le `localStorage` du navigateur.

## Organisation des dossiers

```
├── index.html            Modèle HTML (meta, favicons, racine React)
├── public/               Fichiers servis tels quels : favicons, manifeste, sw.js, theme-init.js, _headers
├── scripts/postbuild.mjs Génère les pages statiques par route, sitemap.xml, robots.txt, identifiant du service worker
├── src/
│   ├── main.tsx          Point d'entrée, enregistrement du service worker (production)
│   ├── routes.tsx        Routes (chargement paresseux des pages)
│   ├── index.css         Jetons de couleur, thèmes, plateau
│   ├── game/             Règles du jeu, pures et sans React
│   │   ├── lines.ts      Génération des lignes gagnantes (n, k)
│   │   ├── engine.ts     Plateau, détection de victoire et d'égalité, coups légaux
│   │   ├── ai.ts         Ordinateur : facile, moyen, difficile (minimax exact ou alpha-bêta)
│   │   └── types.ts
│   ├── store/
│   │   ├── game.ts       Store zustand : manche, réglages, statistiques, persistance versionnée
│   │   └── settings.ts   Réglages, validation des pseudos, assainissement des données stockées, import de l'ancien format
│   ├── i18n/             Dictionnaires fr.json et en.json, fonction de traduction
│   ├── hooks/            Tour de l'ordinateur, confettis, titre et description de page
│   ├── components/       Layout, Board, Mark, SettingsDialog, MiniBoard
│   └── pages/            Home, Game, Guide, NotFound, ErrorPage
└── tests/                Tests Vitest (moteur, IA, store, i18n, plateau)
```

## Responsabilités

- **`game/`** ne dépend ni de React ni du store. Le plateau est un tableau immuable de n×n cases ; chaque coup produit un nouveau tableau.
- **`store/game.ts`** est la seule source de vérité : l'action `play` refuse les coups illégaux, calcule le résultat et met à jour les statistiques en une seule opération. Le gagnant et l'égalité ne sont jamais déduits par des effets.
- **`hooks/useAiTurn.ts`** déclenche le coup de l'ordinateur après un délai ; le minuteur est annulé si la partie change.
- **Composants** : affichage uniquement ; le plateau est un groupe de boutons (focus par flèches, `aria-label` par case).

## Données et persistance

Clé `localStorage` : `tictactoe:v2` (réglages et statistiques ; la manche en cours n'est pas conservée). À la lecture, les données sont reconstruites par `sanitizeSettings` et `sanitizeStats` : toute valeur inattendue est remplacée par la valeur par défaut. L'ancien format (`ticTactoe-storage`) est importé une fois (thème, grille, pseudos, symbole, mode, niveau) ; les anciens scores ne sont pas repris car leur définition a changé.

Les statistiques sont rangées par configuration : `mode|taille|alignement|niveau`.

## Pages statiques et hors ligne

`npm run build` compile l'application puis `scripts/postbuild.mjs` écrit une page HTML par route (`index.html`, `game/index.html`, `guide/index.html`, `404.html`) avec titre, description, `noindex` pour la 404, JSON-LD (WebApplication, FAQPage) et un contenu de repli que React remplace au chargement. `public/sw.js` met en cache pages et ressources pour le fonctionnement hors ligne.
