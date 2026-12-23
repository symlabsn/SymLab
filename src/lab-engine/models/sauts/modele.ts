/**
 * Modèle « sauts sur la droite des relatifs » (Maths 5e, A5 : nombres décimaux relatifs).
 * Trois scènes pour les mêmes calculs : une grenouille sur une droite graduée (`droite`), une cabine
 * entre la falaise et le fond de la mer (`altitude`, en m), un thermomètre de chambre froide
 * (`temperature`, en °C).
 * Un mobile part d'une abscisse a et enchaîne des sauts :
 * - « ajouter b » : le pion se déplace de b (vers la droite si b > 0, vers la gauche si b < 0) ;
 * - « soustraire b » : le pion se déplace de l'opposé de b (demi-tour puis saut de b) ;
 * - « k fois le saut b » (k entier relatif) : k sauts de b, en sens contraire si k < 0.
 * La position finale est la valeur de l'expression écrite. Calculs en dixièmes entiers.
 */
export const VERSION_MODELE_SAUTS = '2.0.0';

export type Geste = '+' | '−' | '×';
export interface Saut {
  op: Geste;
  b: number;
  /** pour '×' : nombre de sauts (entier relatif) */
  k?: number;
}
export type Scene = 'droite' | 'altitude' | 'temperature';
/** Unité lue et mots du déplacement dans chaque scène. */
export const SCENES: Record<Scene, { unite: string; mobile: string; plus: string; moins: string }> = {
  droite: { unite: '', mobile: 'la grenouille', plus: 'avance vers la droite', moins: 'avance vers la gauche' },
  altitude: { unite: 'm', mobile: 'la cabine', plus: 'monte', moins: 'descend' },
  temperature: { unite: '°C', mobile: 'la température', plus: 'monte', moins: 'baisse' },
};
export interface Sauts {
  scene: Scene;
  depart: number;
  sauts: Saut[];
}

export const BORNE = 20;
export const K_MAX = 5;
export const SAUTS_MAX = 6;

const dix = (x: number) => Math.round(x * 10);
const borne = (x: number) => Math.max(-BORNE, Math.min(BORNE, Math.round(x * 10) / 10));
export const saisir = (t: string | number) => {
  const n = typeof t === 'number' ? t : Number(String(t).replace(',', '.').replace('−', '-').replace(/\s/g, ''));
  return Number.isFinite(n) ? n : null;
};

export const sautsDepart = (depart = 0, scene: Scene = 'droite'): Sauts => ({ scene, depart: borne(depart), sauts: [] });
export const allerScene = (x: Sauts, scene: Scene): Sauts => (x.scene === scene ? x : { ...x, scene });
export const deplacement = (s: Saut) => (s.op === '+' ? dix(s.b) : s.op === '−' ? -dix(s.b) : (s.k ?? 1) * dix(s.b));
/** Positions successives du pion (départ compris). */
export const positions = (x: Sauts) => x.sauts.reduce((p, s) => [...p, p[p.length - 1] + deplacement(s)], [dix(x.depart)]).map((v) => v / 10);
export const arrivee = (x: Sauts) => positions(x)[x.sauts.length];

export const texteNb = (x: number) => String(Math.round(x * 10) / 10).replace('.', ',').replace('-', '−');
export const signe = (x: number) => (x > 0 ? `(+${texteNb(x)})` : x < 0 ? `(${texteNb(x)})` : '0');
export const texteSaut = (s: Saut) => (s.op === '×' ? `+ ${signe(s.k ?? 1)} × ${signe(s.b)}` : `${s.op} ${signe(s.b)}`);
export const expression = (x: Sauts) => [signe(x.depart), ...x.sauts.map(texteSaut)].join(' ');
/** Somme algébrique simplifiée : chaque saut écrit comme un terme. */
export const sommeAlgebrique = (x: Sauts) => {
  const termes = [dix(x.depart), ...x.sauts.map(deplacement)].map((v) => v / 10);
  return termes.map((v, i) => (i === 0 ? texteNb(v) : v < 0 ? `− ${texteNb(-v)}` : `+ ${texteNb(v)}`)).join(' ');
};

export type Refus = string | null;
export function sauter(x: Sauts, s: Saut): { x: Sauts; refus: Refus } {
  if (x.sauts.length >= SAUTS_MAX) return { x, refus: `Au plus ${SAUTS_MAX} sauts : « Recommencer » efface les sauts.` };
  const b = Math.round(s.b * 10) / 10;
  if (!Number.isFinite(b) || b === 0 || Math.abs(b) > 2 * BORNE) return { x, refus: `Choisis un saut non nul entre −${2 * BORNE} et ${2 * BORNE}.` };
  const k = s.op === '×' ? Math.round(s.k ?? 1) : undefined;
  if (k !== undefined && (k === 0 || Math.abs(k) > K_MAX)) return { x, refus: `Le nombre de sauts doit être un entier non nul entre −${K_MAX} et ${K_MAX}.` };
  const y = { ...x, sauts: [...x.sauts, { op: s.op, b, ...(k !== undefined ? { k } : {}) }] };
  if (Math.abs(arrivee(y)) > BORNE) return { x, refus: `${SCENES[x.scene].mobile[0].toUpperCase()}${SCENES[x.scene].mobile.slice(1)} sortirait de la graduation (de −${BORNE} à ${BORNE}).` };
  return { x: y, refus: null };
}
export const recommencer = (x: Sauts): Sauts => ({ ...x, sauts: [] });
export const placerDepart = (x: Sauts, a: number): Sauts => sautsDepart(a, x.scene);
/** Trajet animé d'un saut : un segment, ou k segments égaux pour « k fois le saut b » ; `regard` : −1 si l'on a fait demi-tour. */
export function segments(depart: number, s: Saut) {
  const n = s.op === '×' ? Math.abs(s.k ?? 1) : 1;
  const d = deplacement(s) / 10;
  const regard: 1 | -1 = s.op === '−' || (s.op === '×' && (s.k ?? 1) < 0) ? -1 : 1;
  return Array.from({ length: n }, (_, i) => ({ de: Math.round((depart + (d * i) / n) * 10) / 10, a: Math.round((depart + (d * (i + 1)) / n) * 10) / 10, regard }));
}
/** Intervalle à montrer : toutes les positions et le zéro, avec une marge, sur au moins `mini` unités. */
export function fenetre(x: Sauts, mini = 14): [number, number] {
  const p = [...positions(x), 0];
  let [a, b] = [Math.floor(Math.min(...p)) - 2, Math.ceil(Math.max(...p)) + 2];
  while (b - a < mini) {
    if (b < BORNE + 1) b++;
    if (b - a < mini && a > -BORNE - 1) a--;
  }
  return [Math.max(-BORNE - 1, a), Math.min(BORNE + 1, b)];
}
