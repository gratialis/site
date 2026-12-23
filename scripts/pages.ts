// Écrit une page par application dans dist/, après construire.ts : npm run build
import { readFileSync, writeFileSync } from "node:fs";
import { APPS, type App } from "./apps.ts";
import { FICHES, type Fiche } from "./fiches.ts";
import { GRAND, anneau, logo } from "./logo.ts";
import { SIGNES } from "./signes.ts";

const src = (nom: string) => readFileSync(new URL(`../src/${nom}`, import.meta.url), "utf8");
const ecrire = (nom: string, contenu: string) => writeFileSync(new URL(`../dist/${nom}`, import.meta.url), contenu);

const symbole = (id: string, corps: string) => `<symbol id="s-${id}" viewBox="0 0 100 100">${corps}</symbol>`;
const symboles =
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${symbole("logo", logo(GRAND))}${symbole("anneau", anneau(GRAND, "a"))}` +
  `${Object.entries(SIGNES).map(([id, corps]) => symbole(id, corps)).join("")}</svg>`;

/** L'espace avant « ; : ? ! » et dans les guillemets ne se coupe pas. */
const typo = (texte: string) => texte.replace(/ ([;:?!»])/g, "\u00a0$1").replaceAll("« ", "«\u00a0");
const signe = (app: App) => `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#s-anneau"/><use href="#s-${app.signe}"/></svg>`;
const paragraphes = (textes: string[]) => textes.map((t) => `<p>${typo(t)}</p>`).join("");
const image = (i: { fichier: string; alt: string; forme: string }) => `<img class="${i.forme}" src="ecrans/${i.fichier}" alt="${typo(i.alt)}" loading="lazy">`;

/** Avec une image : une grande bande. Sans image : une simple entrée de liste. Les entrées qui se suivent sont groupées. */
function etapes(fiche: Fiche): string {
  let html = "", liste = "";
  const vider = () => { if (liste) html += `<div class="w gestes">${liste}</div>`; liste = ""; };
  for (const e of fiche.etapes) {
    const texte = `<h2>${typo(e.titre)}</h2>${paragraphes(e.texte)}`;
    if (!e.image) { liste += `<section>${texte}</section>`; continue; }
    vider();
    html += `<section class="w bande"><div class="dire">${texte}</div><div class="montrer">${image(e.image)}</div></section>`;
  }
  vider();
  return html;
}

const autres = (app: App) =>
  APPS.filter((a) => a.id !== app.id)
    .map((a) => `<a href="${a.id}.html" style="--teinte:${a.teinte};--point:#fff">${signe(a)}<b>${a.nom}</b><span>${a.description}</span></a>`)
    .join("");

const modele = src("fiche.html");
for (const app of APPS) {
  const fiche = FICHES[app.id];
  if (!fiche) throw new Error(`fiches.ts : pas de texte pour « ${app.id} »`);
  const entete = fiche.entete ?? app.image;
  const champs: Record<string, string> = {
    nom: app.nom,
    description: app.description,
    etat: app.etat,
    teinte: app.teinte,
    seconde: app.seconde,
    symboles,
    signe: signe(app),
    essayer: app.lien ? `<a class="essayer" href="${app.lien.adresse}">${app.lien.texte}</a>` : "",
    image: entete ? image(entete).replace(' loading="lazy"', "") : "",
    promesse: typo(fiche.promesse),
    pourquoi: paragraphes(fiche.pourquoi),
    etapes: etapes(fiche),
    pratique: fiche.pratique.map(([sujet, reponse]) => `<div><dt>${sujet}</dt><dd>${typo(reponse)}</dd></div>`).join(""),
    credits: fiche.credits ? `<p class="credits">${typo(fiche.credits)}</p>` : "",
    autres: autres(app),
  };
  ecrire(`${app.id}.html`, modele.replace(/\{\{(\w+)\}\}/g, (_, champ: string) => {
    if (!(champ in champs)) throw new Error(`fiche.html : champ inconnu « ${champ} »`);
    return champs[champ];
  }));
}
ecrire("fiche.css", src("fiche.css"));
console.log(`${APPS.length} pages d'applications prêtes`);
