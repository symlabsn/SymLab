/**
 * Modèle « translations et vecteurs » (Maths 4e, G5). Terminal à conteneurs, en mètres : un
 * portique applique la translation de vecteur AB, un chariot enchaîne deux déplacements (Chasles),
 * une pirogue subit le courant (règle du parallélogramme).
 */
import { auPas, borner, dist, milieu, moins, plus, pt, type P } from '../commun/plan';

export const VERSION_MODELE_TRANSLATION = '1.0.0';
export type PosteT = 'grue' | 'retour' | 'image' | 'chasles' | 'egaux' | 'courant' | 'quatrieme';
export const POSTES_T: [PosteT, string][] = [
  ['grue', 'Le portique du port'],
  ['retour', 'Le conteneur revient'],
  ['image', 'Le marquage au sol'],
  ['chasles', 'Le chariot fait un détour'],
  ['egaux', 'Les flèches égales'],
  ['courant', 'La pirogue et le courant'],
  ['quatrieme', 'Le quatrième plot'],
];
export const CADRE_T = [-12, -8, 12, 8.4];
export const ZONE_T = [-11, -7.5, 11, 7.5];
/** Conteneur de 20 pieds : 6,06 m sur 2,44 m. */
export const CONTENEUR = [6.06, 2.44];
export const DEPARTS = { grue: pt(-6, -3.5), retour: pt(2, 2.5) } as const;
export const CIBLES = { grue: pt(2, 2.5), retour: pt(-6, -3.5) } as const;
const A: Record<PosteT, P> = { grue: pt(1, -6.5), retour: pt(9, 6), image: pt(-9, 4.5), chasles: pt(-8, -3), egaux: pt(-9.5, 5), courant: pt(-3, -5), quatrieme: pt(-6, -3) };
const B: Record<PosteT, P> = { grue: pt(6, -5.5), retour: pt(6, 5), image: pt(-2, 7), chasles: pt(1, 6), egaux: pt(-5.5, 7), courant: pt(1, 1), quatrieme: pt(1, -4.5) };
export const ARRIVEE = pt(7, 4);
/** Déplacement dû au courant et quai visé, pour la pirogue. */
export const COURANT = pt(-4, 1.5);
export const QUAI = pt(3, 4.5);
export type Coin = 'E' | 'F' | 'G';
export const TRIANGLE: Record<Coin, P> = { E: pt(-7, -5.5), F: pt(-1.5, -4.5), G: pt(-5, -1) };
/** Flèches peintes : [origine, vecteur, égale à AB ?]. */
export const FLECHES: [P, P, boolean][] = [
  [pt(-9.5, -1), pt(4, 2), true],
  [pt(0.5, 6), pt(-4, -2), false],
  [pt(-3, -5.5), pt(4, 2), true],
  [pt(4, 4), pt(2, 1), false],
  [pt(9, -3), pt(-2, 4), false],
  [pt(3, -4), pt(4, -2), false],
];
export interface Translation {
  poste: PosteT;
  b: P;
  /** Le portique ou la pirogue a exécuté le déplacement. */
  fait: boolean;
  images: Record<Coin, P>;
  d: P;
  choix: number[];
  releves: P[];
  verdict: { juste: boolean; choix: string } | null;
  resolues: string[];
}
const IMAGES = { E: pt(1, -4), F: pt(6, -5), G: pt(3, 0) };
export const translationDepart = (poste: PosteT = 'grue', p: Partial<Translation> = {}): Translation => ({ poste, b: B[poste], fait: false, images: IMAGES, d: pt(-3, 1), choix: [], releves: [], verdict: null, resolues: [], ...p });
export const changer = (m: Translation, poste: PosteT): Translation => translationDepart(poste, { resolues: m.resolues });
export const origine = (m: Pick<Translation, 'poste'>) => A[m.poste];
export const vecteur = (m: Translation): P => moins(m.b, A[m.poste]);
export const translater = (p: P, v: P) => plus(p, v);
export const pareil = (a: P, b: P) => dist(a, b) < 1e-6;
/** Déplacement total : somme de AB et du second déplacement. */
export const second = (m: Translation): P => (m.poste === 'courant' ? COURANT : moins(ARRIVEE, m.b));
export const total = (m: Translation): P => plus(vecteur(m), second(m));
export const arrivee = (m: Translation): P => (m.poste === 'courant' ? plus(A.courant, total(m)) : plus(DEPARTS[m.poste as 'grue'] ?? A[m.poste], vecteur(m)));
export const reussi = (m: Translation) => m.fait && (m.poste === 'courant' ? pareil(arrivee(m), QUAI) : m.poste === 'grue' || m.poste === 'retour' ? pareil(arrivee(m), CIBLES[m.poste]) : false);
export const imagesJustes = (m: Translation) => (Object.keys(TRIANGLE) as Coin[]).filter((k) => pareil(m.images[k], plus(TRIANGLE[k], vecteur(m))));
/** Sommet D tel que ABCD soit un parallélogramme (vecteurs AB et DC égaux). */
export const C4 = pt(6, 2);
export const quatrieme = plus(A.quatrieme, moins(C4, B.quatrieme));
export function deplacer(m: Translation, id: string, x: number, y: number): Translation {
  const p = borner(pt(auPas(x, 0.5), auPas(y, 0.5)), ZONE_T);
  if (id === 'B' && ['grue', 'retour', 'chasles', 'courant'].includes(m.poste)) return { ...m, b: pareil(p, A[m.poste]) ? m.b : p, fait: false, verdict: null };
  if (m.poste === 'image' && id[1] === '′') return { ...m, images: { ...m.images, [id[0]]: p }, verdict: null };
  if (m.poste === 'quatrieme' && id === 'D') return { ...m, d: p, verdict: null };
  return m;
}
const avec = (l: string[], k: string) => (l.includes(k) ? l : [...l, k]);
export function lancer(m: Translation): Translation {
  if (!['grue', 'retour', 'courant'].includes(m.poste)) return m;
  const s = { ...m, fait: true };
  return reussi(s) ? { ...s, resolues: avec(s.resolues, m.poste) } : s;
}
export const choisir = (m: Translation, i: number): Translation => ({ ...m, verdict: null, choix: m.choix.includes(i) ? m.choix.filter((k) => k !== i) : [...m.choix, i].sort() });
export function verifier(m: Translation): Translation {
  if (m.poste === 'image') return imagesJustes(m).length === 3 ? { ...m, resolues: avec(m.resolues, 'image') } : m;
  if (m.poste === 'chasles') {
    const releves = m.releves.some((p) => dist(p, m.b) < 1.5) ? m.releves : [...m.releves, m.b];
    let { resolues } = m;
    if (releves.length >= 2) resolues = avec(resolues, 'chasles');
    if (pareil(m.b, milieu(A.chasles, ARRIVEE))) resolues = avec(resolues, 'relais');
    return { ...m, releves, resolues };
  }
  if (m.poste === 'egaux') {
    const juste = FLECHES.every(([, , e], i) => e === m.choix.includes(i));
    return { ...m, verdict: { juste, choix: m.choix.map((i) => i + 1).join(', ') }, resolues: juste ? avec(m.resolues, 'egaux') : m.resolues };
  }
  if (m.poste === 'quatrieme') {
    const juste = pareil(m.d, quatrieme);
    return { ...m, verdict: { juste, choix: 'D' }, resolues: juste ? avec(m.resolues, 'quatrieme') : m.resolues };
  }
  return m;
}
export const coins = (c: P): P[] => {
  const [l, w] = CONTENEUR.map((v) => v / 2);
  return [pt(c.x - l, c.y - w), pt(c.x + l, c.y - w), pt(c.x + l, c.y + w), pt(c.x - l, c.y + w)];
};
/** Direction d'un vecteur, en mots simples. */
export function sens(v: P): string {
  const h = Math.abs(v.x) < 1e-9 ? '' : v.x > 0 ? 'droite' : 'gauche';
  const w = Math.abs(v.y) < 1e-9 ? '' : v.y > 0 ? 'le fond' : 'l’avant';
  return h && w ? `vers la ${h} et vers ${w}` : h ? `vers la ${h}` : w ? `vers ${w}` : 'aucun';
}
