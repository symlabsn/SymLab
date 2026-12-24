/**
 * Ondes dans le globe : vitesses P et S selon la profondeur (modèle simplifié d'après PREM) et rayons
 * sismiques tracés par la loi de Descartes en couches sphériques (r sin i / v constant).
 */
export const RT = 6371;
/** [profondeur km, vitesse P, vitesse S] (km/s) ; deux lignes à la même profondeur = limite nette. */
export const VITESSES: [number, number, number][] = [
  [0, 5.8, 3.2], [15, 5.8, 3.2], [30, 6.8, 3.9], [30, 8.1, 4.5], [100, 8.1, 4.5], [160, 7.9, 4.4], [220, 8.2, 4.5], [400, 8.9, 4.8], [410, 9.1, 4.9], [660, 10.3, 5.6], [680, 10.8, 6.0], [1000, 11.5, 6.4],
  [1500, 12.2, 6.7], [2000, 12.8, 6.9], [2500, 13.4, 7.1], [2890, 13.7, 7.3], [2890, 8.1, 0], [3500, 8.9, 0], [4000, 9.5, 0], [4500, 9.9, 0], [5150, 10.4, 0], [5150, 11.0, 3.5], [6371, 11.3, 3.7],
];
export type Onde = 'P' | 'S';
export function vitesse(prof: number, o: Onde): number {
  const k = o === 'P' ? 1 : 2;
  const z = Math.min(RT, Math.max(0, prof));
  for (let i = VITESSES.length - 1; i > 0; i--) {
    const [a, b] = [VITESSES[i - 1], VITESSES[i]];
    if (z >= a[0] && b[0] > a[0]) return a[k] + ((b[k] - a[k]) * (z - a[0])) / (b[0] - a[0]);
  }
  return VITESSES[0][k];
}
export interface Couche { id: string; nom: string; de: number; a: number; etat: string; indice: string; couleur: string }
export const COUCHES: Couche[] = [
  { id: 'lithosphere', nom: 'lithosphère', de: 0, a: 100, etat: 'solide et cassante', indice: 'la couche rigide du dessus, faite de la croûte et du haut du manteau', couleur: '#6b4d36' },
  { id: 'asthenosphere', nom: 'asthénosphère', de: 100, a: 700, etat: 'solide mais déformable', indice: 'la partie déformable du manteau, sous la lithosphère', couleur: '#d9822b' },
  { id: 'manteau', nom: 'manteau inférieur', de: 700, a: 2890, etat: 'solide', indice: 'l’épaisse couche solide au-dessus du noyau', couleur: '#c8501e' },
  { id: 'noyau-externe', nom: 'noyau externe', de: 2890, a: 5150, etat: 'liquide', indice: 'la couche liquide que les ondes S ne traversent pas', couleur: '#f2a93b' },
  { id: 'noyau-interne', nom: 'noyau interne', de: 5150, a: 6371, etat: 'solide', indice: 'la boule solide au centre de la Terre', couleur: '#ffe28a' },
];
export const coucheA = (prof: number) => COUCHES.find((c) => prof < c.a) ?? COUCHES[COUCHES.length - 1];
export const LIMITES = [30, 2890, 5150];
/** Rayon parti de la surface : points (x, y) en rayons terrestres, foyer en (0, 1), et temps (min). */
export interface Rayon { onde: Onde; pts: number[]; t: number[]; sort: number | null }
export function tracer(onde: Onde, depart: number, cote: number): Rayon {
  let [r, a, t] = [RT - 1, 0, 0];
  let descend = true;
  const p = (r * Math.sin(depart)) / vitesse(RT - r, onde);
  const pts = [0, 1];
  const temps = [0];
  const pas = 20;
  for (let k = 0; k < 1600; k++) {
    const v = vitesse(RT - r, onde);
    const s = Math.min(1, (p * v) / r);
    const c = Math.sqrt(1 - s * s);
    let q = r + (descend ? -1 : 1) * c * pas;
    if (descend) {
      const w = vitesse(RT - Math.max(1, q), onde);
      if (w === 0) { pts.push((r / RT) * Math.sin(a) * cote, (r / RT) * Math.cos(a)); temps.push(t / 60); return { onde, pts, t: temps, sort: null }; }
      if (q <= 1 || (p * w) / q >= 1 || c < 0.004) { descend = false; q = r + 0.5; }
    }
    a += (s * pas) / r; t += pas / v; r = q;
    if (r >= RT) { pts.push(Math.sin(a) * cote, Math.cos(a)); temps.push(t / 60); return { onde, pts, t: temps, sort: (a * 180) / Math.PI }; }
    if (k % 4 === 0) { pts.push((r / RT) * Math.sin(a) * cote, (r / RT) * Math.cos(a)); temps.push(t / 60); }
  }
  return { onde, pts, t: temps, sort: null };
}
let memo: Rayon[] | null = null;
export function rayons(): Rayon[] {
  if (!memo) {
    memo = [];
    for (const cote of [-1, 1]) for (const [o, l] of [['P', [3, 4.5, 9, 11.5, 13.4, 14.2, 15.2, 17, 19.5, 22, 25, 29]], ['S', [5, 9, 13, 16, 18.5, 21, 24, 28, 33]]] as [Onde, number[]][]) for (const d of l) memo.push(tracer(o, (d * Math.PI) / 180, cote));
  }
  return memo;
}
/** Points du rayon atteints au temps `t` (min). */
export function jusqua(r: Rayon, t: number): number[] {
  let n = r.t.findIndex((x) => x > t);
  if (n < 0) n = r.t.length;
  return r.pts.slice(0, 2 * Math.max(1, n));
}
