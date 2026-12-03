// Les signes de la famille : chaque application pose le sien au centre de l'anneau commun.
// Tracés dans un carré de 100 unités, d'une seule couleur (`currentColor`), sauf le point du Calendrier.
export const SIGNES: Record<string, string> = {
  /** Théophile : le Catéchisme ouvert. */
  livre: '<path fill="currentColor" d="M28 35Q40 30 51 37V70Q40 63 28 67ZM53 37Q64 30 76 35V67Q64 63 53 70Z"/>',
  /** Calendrier liturgique : le point du jour, dans l'ouverture de l'anneau (déjà son icône). */
  point: '<circle cx="83.7" cy="26.4" r="9" fill="var(--point, #b3261e)"/>',
  /** Cantualis : la croche. La tige suit le bord de la tête, le crochet s'affine en pointe. */
  croche:
    '<g fill="currentColor"><ellipse cx="45.5" cy="66.5" rx="10.6" ry="7.6" transform="rotate(-22 45.5 66.5)"/>' +
    '<path d="M51.73 26H55.73C56.7 36 69.4 39.5 71.1 51.5C71.9 57 70 62 67 65.5C68.3 57 65.8 50 55.73 45V64.65H51.73Z"/></g>',
  /** Heure Route : l'aiguille de la boussole. */
  boussole: '<path fill="currentColor" fill-rule="evenodd" transform="rotate(38 52 50)" d="M52 23L61 50L52 77L43 50ZM47.03 52.6H56.97L52 67.5Z"/>',
};
