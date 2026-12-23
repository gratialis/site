// Les applications de Gratialis. Ajouter une application = ajouter une entrée ici :
// son grand carreau s'ajoute à la suite des autres. Écrire aussi le texte de sa page dans fiches.ts.
import { capture, type Capture } from "./capture.ts";

export interface App {
  id: string;
  nom: string;
  description: string;
  etat: string;
  /** Couleur du carreau. Le texte y est blanc : garder un contraste d'au moins 4,5. */
  teinte: string;
  /** Sa seconde police, pour le texte (la première, Ysabeau, est commune). */
  seconde: string;
  /** Son signe au centre de l'anneau : une clé de signes.ts. */
  signe: string;
  image?: Capture;
  /** Où l'essayer, quand une version est en ligne. `simple` : un lien souligné à la place du bouton. */
  lien?: { adresse: string; texte: string; simple?: true };
}

export const APPS: App[] = [
  {
    id: "theophile",
    nom: "Théophile",
    description: "Lire le Catéchisme de l’Église catholique, y chercher un passage et poser ses questions.",
    etat: "En bêta",
    lien: { adresse: "https://cec.paul-emile-robert.fr", texte: "Essayer la bêta de Théophile" },
    teinte: "#1b3878",
    seconde: "Public Sans",
    signe: "livre",
    image: { fichier: "theophile.jpg", alt: "Le chapitre « L’homme est capable de Dieu » dans Théophile", forme: "telephone" },
  },
  {
    id: "calendrier",
    nom: "Calendrier liturgique",
    description: "Savoir quel jour l’Église célèbre, dans son diocèse ou son pays, avec le missel actuel ou celui de 1962.",
    etat: "En test privé",
    teinte: "#1e7a46",
    seconde: "Inter",
    signe: "point",
    image: { fichier: "calendrier.jpg", alt: "Le jour liturgique dans l’application", forme: "telephone" },
  },
  {
    id: "cantualis",
    nom: "Cantualis",
    description: "Chercher un chant, composer son programme et partager la feuille de messe.",
    etat: "En préparation",
    teinte: "#5b3a8e",
    seconde: "Inter",
    signe: "croche",
    image: { fichier: "cantualis.jpg", alt: "La page d’accueil de Cantualis", forme: "ecran" },
  },
  {
    id: "heure-route",
    nom: "Heure Route",
    description: "Trouver la méditation juste pour la route de ce soir, en la cherchant avec ses propres mots.",
    etat: "En bêta",
    lien: { adresse: "https://heure-route.paul-emile-robert.fr", texte: "Voir le site d’Heure Route", simple: true },
    teinte: "#c7421a",
    seconde: "Inter",
    signe: "boussole",
    image: { fichier: "heure-route.jpg", alt: "La page d’accueil d’Heure Route", forme: "ecran" },
  },
];

/** Couleurs gardées en réserve pour les prochaines applications. */
export const RESERVE = ["#0e6b6f", "#8c1d3a", "#45566b", "#7a5a12", "#b04a72"];

const signe = (app: App) => `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#s-anneau"/>${app.signe ? `<use href="#s-${app.signe}"/>` : ""}</svg>`;

/** Le bouton (ou le lien) vers la version en ligne. */
export const essayer = ({ lien }: App): string => (lien ? `<a class="${lien.simple ? "savoir" : "essayer"}" href="${lien.adresse}">${lien.texte}</a>` : "");

/** Un grand bloc par application. */
export const blocs = (apps: App[]): string =>
  apps
    .map(
      (a) =>
        `<section class="appli" id="${a.id}" style="--teinte:${a.teinte};--point:#fff;--seconde:'${a.seconde}'">` +
        `<div class="texte">${signe(a)}<h2>${a.nom}</h2><p>${a.description}</p><p class="etat">${a.etat}</p><p class="actions">${essayer(a)}<a class="savoir entier" href="${a.id}.html" aria-label="En savoir plus sur ${a.nom}">En savoir plus</a></p></div>` +
        (a.image ? `<div class="image">${capture(a.image)}</div>` : "") +
        `</section>`,
    )
    .join("\n    ");
