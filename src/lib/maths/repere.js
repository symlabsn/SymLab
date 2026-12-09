// Repérage sur une droite graduée et dans un plan muni d'un repère (6e) : écriture des
// coordonnées à la française, accrochage à la grille, position d'un point. Fonctions pures.
import { arrondi, ecrireFr, nbDecimales } from './nombres';

/** Coordonnées écrites à la française : « A(2 ; −1) ». */
export function ecrireCoordonnees(nom, x, y) {
  return `${nom}(${ecrireFr(x)} ; ${ecrireFr(y)})`;
}

/** Ramène v au multiple de `pas` le plus proche, entre min et max. */
export function accrocher(v, pas = 1, min = -Infinity, max = Infinity) {
  const d = nbDecimales(pas);
  const r = arrondi(Math.round(arrondi(v / pas, 6)) * pas, d);
  return Math.min(max, Math.max(min, r === 0 ? 0 : r));
}

/** Où est le point : origine, sur un axe, ou dans quelle partie du plan (signes des coordonnées). */
export function position(x, y) {
  if (x === 0 && y === 0) return 'C’est l’origine O du repère.';
  if (y === 0) return 'Il est sur l’axe des abscisses (son ordonnée est 0).';
  if (x === 0) return 'Il est sur l’axe des ordonnées (son abscisse est 0).';
  const h = x > 0 ? 'à droite' : 'à gauche';
  const v = y > 0 ? 'au-dessus' : 'au-dessous';
  return `Il est ${h} de l’axe des ordonnées et ${v} de l’axe des abscisses.`;
}

/** Aide pour placer un point : compare la position (x, y) à la cible. */
export function aideCible(cible, x, y) {
  const bonX = arrondi(x - cible.x, 6) === 0;
  const bonY = arrondi(y - cible.y, 6) === 0;
  if (bonX && bonY) return { place: true, texte: `Bien placé ! ${ecrireCoordonnees(cible.nom, cible.x, cible.y)}.` };
  const morceaux = [];
  if (!bonX) morceaux.push(`son abscisse doit être ${ecrireFr(cible.x)} (elle est ${ecrireFr(x)} : lis-la sur l’axe horizontal)`);
  if (!bonY) morceaux.push(`son ordonnée doit être ${ecrireFr(cible.y)} (elle est ${ecrireFr(y)} : lis-la sur l’axe vertical)`);
  return { place: false, texte: `Pas encore : ${morceaux.join(' et ')}.` };
}

/** Distance entre deux points d'une droite graduée, d'abscisses a et b. */
export function distanceAbscisses(a, b) {
  return arrondi(Math.abs(b - a), 6);
}
