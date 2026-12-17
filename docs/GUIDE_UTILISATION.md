# Guide d'utilisation

## Récupérer le projet

1. Téléchargez l'archive `tic-tac-toe_FINAL.zip`.
2. Extrayez-la (clic droit, « Extraire tout » ou `unzip tic-tac-toe_FINAL.zip`).
3. Ouvrez un terminal dans le dossier extrait.

## Installer et lancer

Prérequis : Node.js 20.19 ou plus récent.

```bash
npm ci          # installe les dépendances
npm run dev     # lance le jeu sur http://localhost:5173
```

Aucune variable d'environnement n'est requise pour jouer en local.

## Produire la version à publier

```bash
npm run build   # crée le dossier dist/
npm run preview # le sert sur http://localhost:4173 pour vérifier
```

## Jouer

- **Accueil** : « Jouer » ouvre la partie, « Lire le guide » les règles.
- **Partie** : cliquez sur une case, ou déplacez-vous aux flèches puis Entrée ou Espace. Le score de la configuration en cours s'affiche en haut.
- **Manche suivante / Recommencer** : après une manche, le premier joueur change. « Recommencer » relance la manche sans changer de premier joueur.
- **Annuler le coup** : revient en arrière tant que la manche n'est pas terminée (face à l'ordinateur, son coup et le vôtre).
- **Réglages** : adversaire (ordinateur ou ami), niveau, taille de grille, alignement pour gagner, symbole, pseudos, thème, langue. Modifier l'adversaire, le niveau, la grille, l'alignement ou le symbole relance la manche. Un pseudo compte 1 à 15 caractères (lettres, chiffres, espaces, apostrophe, tiret, point).
- **Statistiques** : sous le plateau, par configuration (taille, alignement, adversaire, niveau). Le bouton de remise à zéro est dans les réglages.

## Hors ligne

Après une première visite d'une version publiée (HTTPS ou `localhost`), le jeu fonctionne sans connexion. Le mode hors ligne est actif uniquement dans la version construite (`npm run build`), pas avec `npm run dev`.

## Problèmes fréquents

| Problème | Solution |
| --- | --- |
| `npm ci` échoue ou signale une version de Node | Installez Node.js 20.19 ou plus récent (`node -v`). |
| Le port 5173 est occupé | `npm run dev -- --port 5180`. |
| Un message indique que `SITE_URL` est absent au build | Normal sans déploiement : sitemap, liens canoniques et image de partage absolue sont omis. Renseignez `SITE_URL` (voir `docs/CONFIGURATION.md`). |
| Les réglages ont disparu | Ils sont stockés dans le navigateur : navigation privée, effacement des données du site ou autre navigateur les réinitialisent. |
| Une ancienne version s'affiche après une mise à jour | Rechargez la page deux fois : le service worker récupère la nouvelle version en arrière-plan. |
