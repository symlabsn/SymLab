/** Moteur « route des solutions ». */
import { definirMoteur, fr } from '../../core/atelier';
import { VERSION_MODELE_SIGNES, bornesJustes, compare, enonceDe, estInequation, facteur, membreGauche, racines, toutEssaye, toutPlante, type Enonce, type Signes } from './modele';

/** « 2x + 3 », « −x + 4 ». */
export const ecrireFacteur = ([a, b]: [number, number]) => (a < 0 && b > 0 ? `${fr(b)} − ${a === -1 ? '' : fr(-a)}x` : `${a === 1 ? '' : a === -1 ? '−' : fr(a)}x${b ? ` ${b < 0 ? '−' : '+'} ${fr(Math.abs(b))}` : ''}`);
export const ecrireGauche = (e: Enonce) => (e.genre === 'abs' ? `|${ecrireFacteur(e.f[0])}|` : e.genre === 'carre' ? 'x²' : e.f.map((f) => `(${ecrireFacteur(f)})`).join(''));
export const ecrireEnonce = (e: Enonce) => `${ecrireGauche(e)} ${e.rel} ${fr(e.c)}`;
const par = (x: number) => (x < 0 ? `(${fr(x)})` : fr(x));
/** Calcul écrit pour la valeur x : « |−2 − 3| = 5 ». */
export function ecrireCalcul(e: Enonce, x: number): string {
  const v = membreGauche(e, x);
  if (e.genre === 'carre') return `${par(x)}² = ${fr(v)}`;
  if (e.genre === 'abs') return `|${fr(facteur(e.f[0], x))}| = ${fr(v)}`;
  return `${par(facteur(e.f[0], x))} × ${par(facteur(e.f[1], x))} = ${fr(v)}`;
}
/** Ensemble des solutions, en intervalles. */
export function ecrireSolutions(e: Enonce): string {
  const r = racines(e);
  if (!estInequation(e)) return r.length ? `{${r.map((v) => fr(v)).join(' ; ')}}` : '∅';
  const large = e.rel === '≤' || e.rel === '≥';
  const essais = [r[0] - 1, (r[0] + r[r.length - 1]) / 2, r[r.length - 1] + 1].map((x) => compare(membreGauche(e, x), e.rel, e.c));
  const [o, f] = large ? ['[', ']'] : [']', '['];
  const parts = [];
  if (essais[0]) parts.push(`]−∞ ; ${fr(r[0])}${f}`);
  if (essais[1]) parts.push(`${o}${fr(r[0])} ; ${fr(r[r.length - 1])}${f}`);
  if (essais[2]) parts.push(`${o}${fr(r[r.length - 1])} ; +∞[`);
  return parts.join(' ∪ ');
}
export interface ResultatSignes {
  gauche: number;
  droite: number;
  vrai: boolean;
  facteurs: number[];
  /** distance à l'antenne (valeur absolue) : point fixe et multiplicateur */
  antenne: { x: number; k: number } | null;
  solution: string | null;
  complet: boolean;
}
export interface MesureSignes {
  enonce: string;
  texteEnonce: string;
  x: number;
  gauche: number;
  vrai: boolean;
  solution: string;
  texte: string;
}
export const moteurSignes = definirMoteur<Signes, ResultatSignes, MesureSignes>({
  id: 'route-solutions',
  version: VERSION_MODELE_SIGNES,
  calculer(m) {
    const e = enonceDe(m.enonce);
    const gauche = membreGauche(e, m.x);
    const complet = estInequation(e) ? toutPlante(m) && toutEssaye(m) && bornesJustes(m) : m.vide || toutPlante(m);
    const [a, b] = e.f[0];
    return { gauche, droite: e.c, vrai: compare(gauche, e.rel, e.c), facteurs: e.f.map((f) => facteur(f, m.x)), antenne: e.genre === 'abs' ? { x: -b / a, k: Math.abs(a) } : null, solution: complet ? ecrireSolutions(e) : null, complet };
  },
  mesurer(m, r) {
    const e = enonceDe(m.enonce);
    const t = ecrireEnonce(e);
    return { enonce: e.id, texteEnonce: t, x: m.x, gauche: r.gauche, vrai: r.vrai, solution: r.solution ?? '', texte: r.solution ? `${t} : S = ${r.solution}` : `${t}, pour x = ${fr(m.x)} : ${ecrireCalcul(e, m.x)}, ${r.vrai ? 'vrai' : 'faux'}` };
  },
});
