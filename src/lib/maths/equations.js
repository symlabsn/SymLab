// Équations du premier degré à une inconnue (4e) : la balance à plateaux et la résolution
// de ax + b = cx + d. Fonctions pures, testées dans tests/unit/maths-4e.test.js.
import { pgcd } from './arithmetique';
import { arrondi, ecrireFr } from './nombres';

/**
 * Quotient n ÷ d de deux entiers, écrit exactement : en décimal s'il tombe juste (« −1,5 »),
 * sinon en fraction irréductible (« 7/3 »).
 */
export function ecrireQuotient(n, d) {
  if (!d) return '—';
  const g = pgcd(Math.abs(n), Math.abs(d)) || 1;
  let [p, q] = [n / g, d / g];
  if (q < 0) [p, q] = [-p, -q];
  let r = q;
  while (r % 2 === 0) r /= 2;
  while (r % 5 === 0) r /= 5;
  if (r === 1) return ecrireFr(p / q);
  return `${p < 0 ? '−' : ''}${Math.abs(p)}/${q}`;
}

/** Écriture de ax + b (coefficients entiers ou décimaux) : « 2x + 1 », « −x − 4 », « 5 », « 0 ». */
export function ecrireAffine(a, b, nom = 'x') {
  const ta = a === 0 ? '' : a === 1 ? nom : a === -1 ? `−${nom}` : `${ecrireFr(a)}${nom}`;
  if (!ta) return ecrireFr(b);
  if (!b) return ta;
  return `${ta} ${b < 0 ? '−' : '+'} ${ecrireFr(Math.abs(b))}`;
}

/**
 * Balance : chaque plateau porte des boîtes de masse inconnue x et des masses de 1.
 * État : { g: { x, u }, d: { x, u } } avec des entiers positifs ou nuls.
 */
export const balance = (gx, gu, dx, du) => ({ g: { x: gx, u: gu }, d: { x: dx, u: du } });

const membre = ({ x, u }) => {
  const boites = x === 0 ? '' : x === 1 ? 'x' : `${x}x`;
  if (!boites) return String(u);
  return u ? `${boites} + ${u}` : boites;
};

/** Écriture de l'équation de la balance : « 3x + 4 = x + 10 ». */
export const ecrireBalance = (e) => `${membre(e.g)} = ${membre(e.d)}`;

/** Solution de l'équation de la balance (nombre), ou null si x a disparu des deux côtés. */
export function solutionBalance(e) {
  if (e.g.x === e.d.x) return null;
  return arrondi((e.d.u - e.g.u) / (e.g.x - e.d.x), 9);
}

/** L'équation est-elle résolue (« x = 3 » ou « 3 = x ») ? */
export const balanceResolue = (e) => (e.g.x === 1 && e.g.u === 0 && e.d.x === 0) || (e.d.x === 1 && e.d.u === 0 && e.g.x === 0);

/** Opérations proposées : chacune est faite sur les deux plateaux à la fois. */
export function operationsBalance(e) {
  const ops = [];
  if (e.g.x >= 1 && e.d.x >= 1) ops.push({ type: 'retirerX', n: 1, libelle: 'Enlever une boîte x de chaque plateau' });
  if (e.g.u >= 1 && e.d.u >= 1) {
    const n = Math.min(e.g.u, e.d.u);
    ops.push({ type: 'retirerU', n: 1, libelle: 'Enlever 1 de chaque plateau' });
    if (n > 1) ops.push({ type: 'retirerU', n, libelle: `Enlever ${n} de chaque plateau` });
  }
  // Partager : un plateau ne porte que k boîtes, l'autre que des masses de 1, en nombre divisible par k.
  const [boites, unites] = e.g.u === 0 && e.d.x === 0 ? [e.g.x, e.d.u] : e.d.u === 0 && e.g.x === 0 ? [e.d.x, e.g.u] : [0, 0];
  if (boites > 1 && unites % boites === 0) ops.push({ type: 'partager', n: boites, libelle: `Partager chaque plateau en ${boites} parts égales` });
  return ops;
}

/** Applique une opération aux deux plateaux ; null si elle est impossible. */
export function appliquerBalance(e, op) {
  const n = op.n;
  if (op.type === 'retirerX') {
    if (e.g.x < n || e.d.x < n) return null;
    return balance(e.g.x - n, e.g.u, e.d.x - n, e.d.u);
  }
  if (op.type === 'retirerU') {
    if (e.g.u < n || e.d.u < n) return null;
    return balance(e.g.x, e.g.u - n, e.d.x, e.d.u - n);
  }
  if (op.type === 'partager') {
    if (n < 2 || [e.g.x, e.g.u, e.d.x, e.d.u].some((k) => k % n !== 0)) return null;
    return balance(e.g.x / n, e.g.u / n, e.d.x / n, e.d.u / n);
  }
  return null;
}

/** Masse d'un plateau quand x vaut `valeur`. */
export const massePlateau = ({ x, u }, valeur) => x * valeur + u;

/**
 * Résout ax + b = cx + d (nombres quelconques) : { type: 'unique', x } ; { type: 'aucune' }
 * (pas de solution) ; { type: 'tous' } (tout nombre est solution).
 */
export function resoudreLineaire(a, b, c, d) {
  const coef = arrondi(a - c, 9);
  const reste = arrondi(d - b, 9);
  if (coef === 0) return reste === 0 ? { type: 'tous' } : { type: 'aucune' };
  return { type: 'unique', x: arrondi(reste / coef, 9) };
}

/** Phrase de conclusion d'une résolution. */
export function conclusionLineaire(r) {
  if (r.type === 'tous') return 'Tout nombre est solution.';
  if (r.type === 'aucune') return 'L’équation n’a pas de solution.';
  return `La solution est ${ecrireFr(r.x)}.`;
}
