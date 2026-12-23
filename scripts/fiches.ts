// Le texte des pages de chaque application (theophile.html, calendrier.html…). La clé est l'`id` de l'application dans apps.ts.
// N'écrire que ce qui existe, ou le dire au futur. Aucun texte sous droits recopié ici.
import type { Capture } from "./capture.ts";

interface Etape {
  titre: string;
  texte: string[];
  image?: Capture;
}
export interface Fiche {
  /** La phrase qui dit à quoi sert l'application. */
  promesse: string;
  /** L'image du haut de page, si celle de apps.ts ne convient pas. */
  entete?: Capture;
  pourquoi: string[];
  etapes: Etape[];
  /** « En pratique » : ce qu'on veut savoir avant de l'essayer. */
  pratique: [sujet: string, reponse: string][];
  credits?: string;
}

export const FICHES: Record<string, Fiche> = {
  theophile: {
    promesse: "Le Catéchisme répond à presque toutes les questions sur la foi. Encore faut-il trouver la page.",
    pourquoi: [
      "Le livre compte 2 865 paragraphes numérotés, qui se renvoient les uns aux autres. Théophile donne le texte intégral, et de quoi s’y retrouver : un plan, une recherche, des liens qui s’ouvrent.",
      "Théophile est aussi le nom de l’assistant à qui l’on pose ses questions. Il répond à partir du Catéchisme et donne les numéros des paragraphes, pour que chacun puisse vérifier.",
    ],
    etapes: [
      {
        titre: "Voir tout le plan d’un coup d’œil",
        texte: [
          "L’application s’ouvre sur le plan du Catéchisme : ses parties, ses chapitres et leurs numéros. On touche un titre, on lit.",
          "On connaît déjà le numéro ? On le tape dans la recherche.",
        ],
        image: { fichier: "theophile-plan.jpg", alt: "Le plan du Catéchisme dans Théophile : la première partie, ses sections et ses chapitres, avec leurs numéros", forme: "telephone" },
      },
      {
        titre: "Suivre un renvoi sans perdre sa page",
        texte: [
          "Un paragraphe en cite un autre, un verset ou un texte du concile Vatican II. Dans Théophile, ces références s’ouvrent par-dessus la page.",
          "Sous chaque paragraphe, « Cité par » montre aussi ceux qui y renvoient.",
        ],
        image: { fichier: "theophile-renvois.jpg", alt: "Le texte du concile Vatican II cité au paragraphe 27, ouvert par-dessus la page", forme: "telephone" },
      },
      {
        titre: "Poser une question",
        texte: [
          "« Combien y a-t-il de sacrements ? » Théophile répond et cite ses paragraphes : on les touche pour les lire.",
          "C’est une aide à la lecture. Seul le texte du Catéchisme fait foi, et l’assistant ne remplace pas un prêtre.",
        ],
        image: { fichier: "theophile-question.jpg", alt: "Théophile répond qu’il y a sept sacrements et cite les paragraphes 1210 et 774", forme: "telephone" },
      },
      {
        titre: "Retrouver un passage",
        texte: ["Un mot, plusieurs dans n’importe quel ordre, avec ou sans accents : les paragraphes les plus proches viennent en premier."],
      },
      {
        titre: "Garder ce qui compte",
        texte: ["Dans l’application, on pose un signet sur un passage, on y ajoute une note et des étiquettes. Le texte y est embarqué : il se lit sans réseau."],
      },
    ],
    pratique: [
      ["Prix", "Gratuit, sans publicité ni achat. Le nombre de questions par jour à l’assistant est limité."],
      ["Où l’utiliser", "En ligne dès maintenant, dans la version bêta. L’application arrivera d’abord sur Android, puis sur iPhone."],
      ["Sans connexion", "Oui dans l’application, sauf pour l’assistant."],
      ["Texte", "L’édition de référence du Catéchisme (1992 et 1997), en entier."],
    ],
    credits: "Texte du Catéchisme de l’Église catholique © Libreria Editrice Vaticana, traduction française Mame. Versets : traduction liturgique © AELF.",
  },
  calendrier: {
    promesse: "Quel saint fête-t-on aujourd’hui, et pourquoi du rouge ? La réponse dépend aussi de votre diocèse.",
    pourquoi: [
      "Le calendrier romain et celui de la France se trouvent partout. Celui de son diocèse, presque jamais : ses saints, ses dédicaces, ses rangs particuliers. L’application est née de cette demande, venue du diocèse de Vannes.",
      "Elle affiche le jour que l’Église célèbre, sa couleur et ses lectures, dans l’application ou sur l’écran d’accueil du téléphone.",
    ],
    etapes: [
      {
        titre: "Le rang et la couleur, expliqués",
        texte: [
          "Que change une solennité par rapport à une fête ? Pourquoi du violet ? La page du jour répond en quelques lignes, puis donne le temps liturgique et les références des lectures.",
        ],
        image: { fichier: "calendrier-rang.jpg", alt: "La page de saint André, apôtre : le rang de fête, la couleur rouge et le temps de l’Avent expliqués", forme: "telephone" },
      },
      {
        titre: "Le calendrier de votre diocèse",
        texte: [
          "Vingt-sept diocèses français et le sanctuaire de Lourdes sont proposés, ainsi que la Belgique, la Suisse, le Luxembourg et l’Europe.",
          "Les calendriers s’empilent, du plus général au plus local, et le plus local a le dernier mot. Saint Vincent Ferrier se fête le 5 avril en France, mais le 5 mai à Vannes.",
        ],
        image: { fichier: "calendrier-vannes.jpg", alt: "Le 5 mai dans le diocèse de Vannes : saint Vincent Ferrier, patron secondaire du diocèse", forme: "telephone" },
      },
      {
        titre: "Le missel actuel et celui de 1962",
        texte: [
          "Le missel romain actuel, avec les lectures et les offices du jour. Le missel de 1962, avec la messe en latin et en français et les Heures.",
          "Les rubriques restent en rouge, comme dans un missel. On lit en latin, en français, ou les deux.",
        ],
        image: { fichier: "calendrier-1962.jpg", alt: "La messe du missel de 1962 en latin et en français, avec les rubriques en rouge", forme: "telephone" },
      },
    ],
    pratique: [
      ["Prix", "Gratuit et sans publicité."],
      ["Où l’utiliser", "Sur Android, en test privé pour l’instant. Pas encore de téléchargement public."],
      ["Compte", "Aucun. Les réglages restent sur le téléphone."],
      ["Sans connexion", "Le calendrier est dans l’application et s’affiche sans réseau. Les lectures et les offices se chargent avec une connexion."],
      ["Données", 'Nos deux calendriers sont publics : <a href="https://github.com/gratialis/calendrier-romain">missel actuel</a> et <a href="https://github.com/gratialis/calendrier-1962">missel de 1962</a>.'],
    ],
  },
  cantualis: {
    promesse: "Choisir les chants d’une messe, c’est souvent jongler entre un classeur, un fichier et la mémoire du chantre.",
    pourquoi: [
      "Cantualis veut réunir ce qui est dispersé : les chants de différents éditeurs, compositeurs et communautés, et les différentes façons de les classer selon la liturgie.",
      "Il s’adresse aux chantres, aux organistes, aux chorales, aux prêtres et aux équipes liturgiques. Il aide à choisir ; il ne choisit pas à leur place.",
    ],
    etapes: [
      { titre: "Chercher un chant", texte: ["Par son titre, par une variante du titre ou par une référence biblique, comme « Is 9 ». Chaque chant aura sa fiche : auteurs, thèmes, temps liturgique, moment de la messe."] },
      { titre: "Composer un programme", texte: ["On part d’un ou de plusieurs répertoires, on filtre, on trie, et l’on garde sa sélection pour la reprendre plus tard."] },
      { titre: "Préparer la feuille de messe", texte: ["Entrée, offertoire, communion : on remplit chaque moment de la célébration, puis on partage la feuille avec l’équipe et l’organiste."] },
      { titre: "Travailler à plusieurs", texte: ["Une paroisse ou une chorale pourra tenir son propre répertoire et le partager avec ses membres."] },
    ],
    pratique: [
      ["Prix", "Gratuit et sans publicité."],
      ["Où en est-il", "En préparation. Le site n’est pas encore ouvert au public et le répertoire reste à remplir."],
      ["Partitions", "Cantualis n’en héberge pas. Il renvoie vers les éditeurs et les boutiques officielles."],
      ["Suggestions", "Des critères visibles, que l’on règle soi-même. Pas d’algorithme caché."],
    ],
  },
  "heure-route": {
    promesse: "Une Heure de Route, c’est un court texte à méditer en marchant. Reste à trouver celui qui convient ce soir.",
    entete: { fichier: "heure-route-themes.jpg", alt: "Les 52 thèmes d’Heure Route, avec le nombre de textes de chacun", forme: "ecran" },
    pourquoi: [
      "Chez les scouts, la route se fait à pied, et une partie se marche en silence avec un texte : une méditation, quelques questions, une prière. C’est au chef de choisir ce texte pour son groupe.",
      "Heure Route en rassemble 926, rangées en 52 thèmes, et aide à préparer tout un week-end.",
    ],
    etapes: [
      {
        titre: "Chercher avec ses propres mots",
        texte: ["« Repartir après un échec », « servir sans être vu » : la recherche comprend le sens de la phrase, pas seulement les mots du titre. On peut aussi parcourir les thèmes."],
      },
      {
        titre: "Filtrer selon le moment",
        texte: ["On resserre la recherche par thème, ou par occasion liturgique pour les textes écrits pour une fête précise."],
      },
      {
        titre: "Préparer le week-end",
        texte: [
          "On donne une date, puis un point de départ : un thème, ou l’évangile du dimanche. Heure Route propose des textes, on garde ceux que l’on veut, dans l’ordre que l’on veut.",
          "À la fin, le déroulé s’imprime en A4, une Heure de Route par page.",
        ],
        image: { fichier: "heure-route-preparer.jpg", alt: "La préparation d’un week-end : son nom, le dimanche visé et le point de départ, un thème ou l’évangile du jour", forme: "ecran" },
      },
    ],
    pratique: [
      ["Prix", "Gratuit et sans publicité."],
      ["Où l’utiliser", "Dans un navigateur, sur ordinateur ou sur téléphone. Rien à installer."],
      ["Où en est-il", "En bêta. L’application y porte encore son ancien nom, Carnet de Route."],
    ],
  },
};
