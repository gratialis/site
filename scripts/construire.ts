// Construit le site dans dist/ : node scripts/construire.ts
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { GRAND, PETIT, anneau, logo, svg } from "./logo.ts";
import { APPS, blocs } from "./apps.ts";
import { SIGNES } from "./signes.ts";

const ENCRE = "#16202b";

const dist = new URL("../dist/", import.meta.url);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
cpSync(new URL("../public/", import.meta.url), dist, { recursive: true });
const lire = (nom: string) => readFileSync(new URL(`../src/${nom}`, import.meta.url), "utf8");
const ecrire = (nom: string, contenu: string) => writeFileSync(new URL(nom, dist), contenu);

const symbole = (id: string, corps: string) => `<symbol id="s-${id}" viewBox="0 0 100 100">${corps}</symbol>`;
/** Les tracés partagés par les pages, à poser une fois puis à appeler par `<use href="#s-…">`. */
const symboles =
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${symbole("logo", logo(GRAND))}${symbole("anneau", anneau(GRAND, "a"))}` +
  `${Object.entries(SIGNES).map(([id, corps]) => symbole(id, corps)).join("")}</svg>`;

const poser = (page: string, apps = APPS) =>
  lire(page)
    .replaceAll("<!--logo-->", logo(GRAND))
    .replaceAll("<!--logo-petit-->", logo(PETIT, "p"))
    .replaceAll("<!--symboles-->", symboles)
    .replaceAll("<!--applis-->", blocs(apps));
for (const page of ["index.html", "planche.html", "pistes.html"]) ecrire(page, poser(page));

ecrire("style.css", lire("style.css"));

ecrire("logo.svg", svg(logo(GRAND), ` color="${ENCRE}"`));
ecrire("logo-petit.svg", svg(logo(PETIT), ` color="${ENCRE}"`));
ecrire("icone.svg", svg(`<rect width="100" height="100" rx="20" fill="${ENCRE}"/><g color="#fff" transform="translate(13 13) scale(.74)">${logo(PETIT)}</g>`));
// L'image de profil : le G en encre sur le jaune de Gratialis. Variante sur encre, pour les fonds clairs.
const JAUNE = "#f7b500";
const avatar = (fond: string, trait: string) =>
  svg(`<rect width="100" height="100" fill="${fond}"/><g color="${trait}" transform="translate(19.5 19.5) scale(.62)">${logo(GRAND)}</g>`, ' width="1024" height="1024"');
ecrire("avatar.svg", avatar(JAUNE, ENCRE));
ecrire("avatar-encre.svg", avatar(ENCRE, "#fff"));
console.log("dist/ prêt");
