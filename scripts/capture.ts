// Une capture d'écran : dans un iPhone (`telephone`) ou nue (`ecran`).
export interface Capture {
  fichier: string;
  alt: string;
  /** `telephone` : une capture d'écran entière d'iPhone, barre d'état comprise (l'encoche dynamique est posée dessus). */
  forme: "telephone" | "ecran";
}

export function capture({ fichier, alt, forme }: Capture, immediate = false): string {
  const img = (classe = "") => `<img${classe} src="ecrans/${fichier}" alt="${alt}"${immediate ? "" : ' loading="lazy"'}>`;
  if (forme === "ecran") return img(' class="ecran"');
  // Les quatre <i> : bouton Action, volume, bouton latéral.
  return `<div class="telephone"><div class="iphone"><i></i><i></i><i></i><i></i><div class="dalle">${img()}</div></div></div>`;
}
