# Site de Gratialis

Une page d'accueil, une page par application et la planche de la direction artistique. Sans serveur ni script.

```bash
npm run build   # écrit dist/
open dist/index.html dist/planche.html
```

- `scripts/logo.ts` : le tracé du logo. La construction en tire `dist/logo.svg`, `logo-petit.svg`, `icone.svg` et `avatar.svg`.
- `scripts/signes.ts` : le signe de chaque application, au centre de l'anneau commun.
- `scripts/apps.ts` : la liste des applications. En ajouter une ici ajoute son carreau à la page.
- `scripts/fiches.ts` : le texte de la page de chaque application, posé dans `src/fiche.html` par `scripts/pages.ts`.
- `public/avatar-1024.png` : l'image de profil de l'organisation (G blanc sur encre), capture de `dist/avatar.svg`.
- `src/planche.html` : la direction artistique. `src/pistes.html` : les essais qui y ont mené.
- Les polices sont servies par le site, sous licence OFL.

## Branches

- `develop` : préproduction, publiée à chaque push sur <https://gratialis.github.io/site/> (`.github/workflows/preprod.yml`).
- `main` : production, pas encore hébergée. Rien n'en part vers GitHub Pages.
