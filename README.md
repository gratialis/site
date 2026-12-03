# Site de Gratialis

Une page, sans serveur ni script, et la planche de la direction artistique.

```bash
node scripts/construire.ts   # écrit dist/
open dist/index.html dist/planche.html
```

- `scripts/logo.ts` : le tracé du logo. La construction en tire `dist/logo.svg`, `logo-petit.svg`, `icone.svg`, `avatar.svg` et `avatar-encre.svg`.
- `scripts/signes.ts` : le signe de chaque application, au centre de l'anneau commun.
- `scripts/apps.ts` : la liste des applications. En ajouter une ici ajoute son carreau à la page.
- `public/avatar-1024.png` : l'image de profil (jaune), capture de `dist/avatar.svg`. `avatar-encre-1024.png` : la variante sur encre.
- `src/planche.html` : la direction artistique. `src/pistes.html` : les essais qui y ont mené.
- Les polices sont servies par le site, sous licence OFL.
