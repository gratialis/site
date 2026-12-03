// Le logo de Gratialis : un G tracé à la plume, fermé par le bras droit d'une croix évasée.
// Tout est dans un carré de 100 unités.
export interface Trace {
  /** Rayon du cercle extérieur, centré en 50, 50. */
  R: number;
  /** Centre (en x) et rayon du cercle intérieur : décalé à droite, il donne le plein à gauche. */
  ic: number;
  ir: number;
  /** Croix : centre, hauteur au-dessus, hauteur au-dessous, bras gauche, demi-épaisseur, évasement. */
  cx: number;
  cy: number;
  h: number;
  b: number;
  g: number;
  w: number;
  e: number;
}

export const GRAND: Trace = { R: 46, ic: 52.5, ir: 34.5, cx: 52, cy: 46, h: 20, b: 29, g: 23, w: 4.5, e: 8.5 };
/** Plus gras, pour les petites tailles (icône du navigateur). */
export const PETIT: Trace = { R: 47, ic: 53.5, ir: 31, cx: 53, cy: 46, h: 17, b: 25, g: 20, w: 6, e: 9.5 };

/** La croix. Son bras droit dépasse du carré : le cercle extérieur le coupe, pour que le bout du G suive l'anneau. */
export function croix(t: Trace): string {
  const { cx, cy, h, b, g, w, e } = t;
  return (
    `M${cx - e} ${cy - h}Q${cx - w} ${cy - h + 6} ${cx - w} ${cy - w}Q${cx - g + 6} ${cy - w} ${cx - g} ${cy - e}V${cy + e}` +
    `Q${cx - g + 6} ${cy + w} ${cx - w} ${cy + w}Q${cx - w} ${cy + b - 8} ${cx - e} ${cy + b}H${cx + e}` +
    `Q${cx + w} ${cy + b - 8} ${cx + w} ${cy + w}H110V${cy - w}H${cx + w}Q${cx + w} ${cy - h + 6} ${cx + e} ${cy - h}Z`
  );
}

/** L'anneau ouvert seul, d'une seule couleur (`currentColor`) : la forme commune à toute la famille. */
export function anneau(t: Trace, id = ""): string {
  const { R, ic, ir, cx, cy, w } = t;
  const trace =
    `M50 ${50 - R}A${R} ${R} 0 1 0 50 ${50 + R}A${R} ${R} 0 1 0 50 ${50 - R}Z` +
    `M${ic} ${50 - ir}A${ir} ${ir} 0 1 1 ${ic} ${50 + ir}A${ir} ${ir} 0 1 1 ${ic} ${50 - ir}Z`;
  return (
    `<defs><mask id="g${id}"><rect width="100" height="100" fill="#fff"/><path d="M${cx} ${cy - w}H110V-30H100Z" fill="#000"/></mask></defs>` +
    `<path fill="currentColor" fill-rule="evenodd" mask="url(#g${id})" d="${trace}"/>`
  );
}

/** Le logo : l'anneau, fermé par le bras droit de la croix. `id` distingue deux tracés posés dans la même page. */
export function logo(t: Trace, id = ""): string {
  return (
    anneau(t, id) +
    `<defs><clipPath id="r${id}"><circle cx="50" cy="50" r="${t.R}"/></clipPath></defs>` +
    `<path fill="currentColor" clip-path="url(#r${id})" d="${croix(t)}"/>`
  );
}

export const svg = (corps: string, attributs = ""): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"${attributs}>${corps}</svg>\n`;
