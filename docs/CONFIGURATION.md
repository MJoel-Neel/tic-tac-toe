# Configuration

## Prérequis techniques

- Node.js 20.19 ou plus récent, npm.
- Aucun service externe : pas de base de données, pas d'API, pas de service tiers. Les polices (Instrument Serif) sont auto-hébergées via `@fontsource/instrument-serif`.

## Variables d'environnement

| Variable | Obligatoire | Rôle |
| --- | --- | --- |
| `SITE_URL` | Non | URL publique du site, sans barre finale (ex. `https://exemple.fr`). Utilisée uniquement par `npm run build` pour `sitemap.xml`, `robots.txt`, liens canoniques, `og:url`, `og:image` et `twitter:image`. Absente : ces éléments absolus sont omis et un avertissement s'affiche. |

Copiez `.env.example` vers `.env` (ignoré par Git) ou définissez la variable dans votre hébergeur. Elle n'est jamais incluse dans le code envoyé au navigateur.

## Local et production

- Local : `npm run dev`. Le service worker n'est pas enregistré.
- Production : `SITE_URL=https://exemple.fr npm run build`, puis publier `dist/`. Le service worker est enregistré automatiquement (HTTPS requis, sauf `localhost`).

## Hébergement

Le build produit une page par route (`/`, `/game`, `/guide`) et `404.html` : aucune règle de réécriture vers `index.html` n'est nécessaire, et les adresses inconnues reçoivent un vrai code 404 sur les hébergeurs qui utilisent `404.html` (Netlify, Cloudflare Pages, Vercel, GitHub Pages).

- **Netlify / Cloudflare Pages** : `public/_headers` est copié dans `dist/` et appliqué.
- **Vercel** : `vercel.json` applique les mêmes en-têtes.
- **nginx** (exemple) :

```nginx
root /var/www/morpion;
location / { try_files $uri $uri/index.html =404; }
error_page 404 /404.html;
location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location = /sw.js { add_header Cache-Control "no-cache"; }
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'" always;
add_header X-Content-Type-Options nosniff always;
add_header Referrer-Policy strict-origin-when-cross-origin always;
```

Ces en-têtes n'ont pas pu être testés sur un hébergeur réel : vérifiez-les après déploiement (outil de votre choix, par exemple l'onglet Réseau du navigateur).

## Migrations

Pas de base de données. Les données du navigateur sont versionnées (`version: 2`) et l'ancien format est importé automatiquement (voir `docs/ARCHITECTURE.md`).

## Précautions de sécurité

- Pas de secret dans le dépôt : `.env*` est ignoré par Git, sauf `.env.example`.
- CSP stricte : aucun script inline (le script de thème est un fichier externe `theme-init.js`) ; `style-src 'unsafe-inline'` est nécessaire aux styles en ligne de React.
- Pseudos validés puis affichés par React (échappés) ; aucune insertion HTML brute.
- Dépendances : `npm audit` doit rester à zéro vulnérabilité élevée ; Dependabot est configuré (`.github/dependabot.yml`).
- Intégration continue : `.github/workflows/ci.yml` exécute lint, types, tests, build et audit.

## Favicons provisoires

Voir le README : remplacez les fichiers d'icônes de `public/` par vos ressources définitives (mêmes noms). Mettez aussi à jour `theme_color` et `background_color` dans `public/site.webmanifest` si votre charte change.
