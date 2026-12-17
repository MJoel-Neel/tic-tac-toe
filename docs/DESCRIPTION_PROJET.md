# Description du projet

## Contexte et objectif

Un morpion simple, rapide et sans friction, jouable sur ordinateur et mobile, en solo ou à deux, sans compte ni publicité.

## Problème auquel il répond

Les morpions en ligne sont souvent encombrés (inscriptions, publicités) et se limitent à la grille 3×3. Ce projet propose des grilles plus grandes, un adversaire dont le niveau est réellement différencié et une interface accessible.

## Public cible

Joueurs occasionnels, familles, enfants accompagnés, et personnes qui utilisent le clavier ou un lecteur d'écran.

## Fonctionnalités principales

- Grilles 3×3, 4×4 et 5×5, alignement de 3 à 5 cases réglable.
- Ordinateur à trois niveaux (difficile : imbattable en 3×3) ou partie à deux.
- Pseudos, symbole au choix, alternance du premier joueur, annulation du dernier coup.
- Statistiques persistantes par configuration.
- Français et anglais, thème clair, sombre ou système, clavier, lecteurs d'écran.
- Guide des règles, fonctionnement hors ligne.

## Caractéristiques techniques

- Application monopage React 19 / TypeScript / Vite, sans serveur ni base de données.
- Moteur de jeu et IA en fonctions pures, testées (55 tests).
- Données (réglages, statistiques) stockées dans le `localStorage` du navigateur, validées au chargement.
- Pages statiques pré-rendues (`/`, `/game`, `/guide`, `404.html`) avec balises SEO et données structurées.

## Évolutions possibles

- Parties en ligne entre deux personnes (nécessiterait un serveur et une gestion des comptes ou des salons : non prévu).
- Sons optionnels, thèmes supplémentaires, partage du résultat.
- Niveau « difficile » plus fort sur 4×4 et 5×5 (recherche plus profonde, déportée dans un Web Worker).
