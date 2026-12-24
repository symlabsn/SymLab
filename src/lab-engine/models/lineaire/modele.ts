/**
 * Modèle « application linéaire » (Maths 4e, A5) : x ↦ a·x. Deux appareils donnent des couples
 * (x ; a·x) : une pompe (prix selon le volume) et un treuil de puits (altitude du seau selon le
 * nombre de tours, coefficient négatif). L'élève note des points, trouve a et trace la droite.
 */
import { comparer, produit, quotient, reduire, somme, valeur, type Q } from '../rationnels/fraction';

export const VERSION_MODELE_LINEAIRE = '1.0.0';
export interface Axe {
  min: number;
  max: number;
  pas: number;
}
export interface Poste {
  id: string;
  appareil: 'pompe' | 'puits';
  nom: string;
  a: Q;
  xMax: number;
  xPas: number;
  ux: string;
  uy: string;
  nomX: string;
  nomY: string;
  axeX: Axe;
  axeY: Axe;
  /** abscisse de la poignée de la droite et pas de réglage du coefficient */
  poignee: number;
  pasA: number;
  image: number;
  antecedent: Q;
  questionImage: string;
  questionAntecedent: string;
}
const q = (n: number, d = 1): Q => reduire({ n, d });
const pompe = { appareil: 'pompe', xMax: 10, xPas: 0.5, ux: 'L', uy: 'F', nomX: 'volume', nomY: 'prix', axeX: { min: 0, max: 16, pas: 2 }, axeY: { min: 0, max: 16000, pas: 2000 }, poignee: 10, pasA: 50 } as const;
const puits = { appareil: 'puits', xMax: 12, xPas: 1, ux: 'tours', uy: 'm', nomX: 'tours de manivelle', nomY: 'altitude du seau', axeX: { min: 0, max: 24, pas: 4 }, axeY: { min: -18, max: 0, pas: 3 }, poignee: 16, pasA: 0.125 } as const;
export const POSTES: Poste[] = [
  { id: 'pompe', nom: 'La pompe à essence', a: q(900), image: 15, antecedent: q(5400), questionImage: 'Quel prix pour 15 L ?', questionAntecedent: 'Quel volume pour 5 400 F ?', ...pompe },
  { id: 'puits', nom: 'Le treuil du puits', a: q(-1, 2), image: 20, antecedent: q(-4), questionImage: 'Quelle altitude après 20 tours ?', questionAntecedent: 'Combien de tours pour −4 m ?', ...puits },
  { id: 'gazole', nom: 'La pompe à gazole', a: q(700), image: 13, antecedent: q(2800), questionImage: 'Quel prix pour 13 L ?', questionAntecedent: 'Quel volume pour 2 800 F ?', ...pompe },
  { id: 'treuil', nom: 'Le grand treuil', a: q(-3, 4), image: 20, antecedent: q(-6), questionImage: 'Quelle altitude après 20 tours ?', questionAntecedent: 'Combien de tours pour −6 m ?', ...puits },
];
export const posteDe = (id: string) => POSTES.find((p) => p.id === id) ?? POSTES[0];
export interface Point {
  x: Q;
  y: Q;
  /** lu sur l'appareil, ou obtenu en additionnant deux points */
  source: 'lu' | 'somme';
}
export interface Reponse {
  v: Q;
  juste: boolean;
}
export interface Lineaire {
  poste: string;
  x: number;
  points: Point[];
  coef: Reponse | null;
  image: Reponse | null;
  antecedent: Reponse | null;
  /** coefficient de la droite posée par l'élève, en nombre décimal */
  trace: number | null;
  traceJuste: boolean | null;
  resolues: string[];
}
export const versQ = (x: number): Q => reduire({ n: Math.round(x * 1000), d: 1000 });
export const f = (p: Poste, x: Q): Q => produit(p.a, x);
export const imageDe = (p: Poste) => f(p, q(p.image));
export const antecedentDe = (p: Poste) => quotient(p.antecedent, p.a)!;
export const lineaireDepart = (poste = 'pompe', s: Partial<Lineaire> = {}): Lineaire => ({ poste, x: 0, points: [], coef: null, image: null, antecedent: null, trace: null, traceJuste: null, resolues: [], ...s });
export const changerPoste = (m: Lineaire, poste: string): Lineaire => lineaireDepart(poste, { resolues: m.resolues });
export function regler(m: Lineaire, v: number): Lineaire {
  const p = posteDe(m.poste);
  return { ...m, x: Math.min(p.xMax, Math.max(0, Math.round(v / p.xPas) * p.xPas)) };
}
const ajouter = (m: Lineaire, pt: Point): Lineaire | null => (m.points.some((o) => comparer(o.x, pt.x) === 0) ? null : { ...m, points: [...m.points, pt].slice(-7) });
export const noter = (m: Lineaire) => ajouter(m, { x: versQ(m.x), y: f(posteDe(m.poste), versQ(m.x)), source: 'lu' });
/** f(x₁ + x₂) = f(x₁) + f(x₂) : additionne les deux derniers points notés. */
export function additionner(m: Lineaire): Lineaire | null {
  const [u, v] = m.points.slice(-2);
  if (!v) return null;
  const x = somme(u.x, v.x);
  if (valeur(x) > posteDe(m.poste).axeX.max) return null;
  return ajouter(m, { x, y: somme(u.y, v.y), source: 'somme' });
}
const cle = (m: Lineaire, k: string) => (m.resolues.includes(`${m.poste}:${k}`) ? m.resolues : [...m.resolues, `${m.poste}:${k}`]);
export function repondre(m: Lineaire, quoi: 'coef' | 'image' | 'antecedent', v: Q): Lineaire {
  const p = posteDe(m.poste);
  const juste = comparer(v, { coef: p.a, image: imageDe(p), antecedent: antecedentDe(p) }[quoi]) === 0;
  return { ...m, [quoi]: { v, juste }, resolues: juste ? cle(m, quoi) : m.resolues };
}
/** Droite passant par O et par le point (poignée ; y). */
export function tracer(m: Lineaire, y: number): Lineaire {
  const p = posteDe(m.poste);
  const b = [p.axeY.min / p.poignee, p.axeY.max / p.poignee];
  return { ...m, trace: Math.min(b[1], Math.max(b[0], Math.round(y / p.poignee / p.pasA) * p.pasA)), traceJuste: null };
}
export function verifierTrace(m: Lineaire): Lineaire {
  if (m.trace === null) return m;
  const juste = Math.abs(m.trace - valeur(posteDe(m.poste).a)) < 1e-9;
  return { ...m, traceJuste: juste, resolues: juste ? cle(m, 'trace') : m.resolues };
}
