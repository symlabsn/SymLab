/**
 * Modèle « hydrocarbures » : construction de molécules, combustion d'un gaz et fuite dans une cuisine.
 * Longueurs de liaison en dixièmes de nanomètre, volumes de gaz en L (24 L/mol), masses en g, durées en min.
 */
export const VERSION_MODELE_HYDROCARBURES = '1.0.0';
export type Poste = 'molecule' | 'combustion' | 'cuisine';
const arr = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
export const VM = 24;
export const M_C = 12;
export const M_H = 1;

/* ---------- Molécules ---------- */
export type Liaison = 1 | 2 | 3;
export type Famille = 'alcane' | 'alcène' | 'alcyne';
export const FAMILLES: Record<Liaison, { nom: Famille; formule: string; suffixe: string }> = {
  1: { nom: 'alcane', formule: 'CₙH₂ₙ₊₂', suffixe: 'ane' },
  2: { nom: 'alcène', formule: 'CₙH₂ₙ', suffixe: 'ène' },
  3: { nom: 'alcyne', formule: 'CₙH₂ₙ₋₂', suffixe: 'yne' },
};
export const N_MAX = 6;
/** Nombre d'atomes d'hydrogène qui remplit les quatre liaisons de chaque carbone. */
export const hydrogenes = (n: number, l: Liaison) => 2 * n + 4 - 2 * l;
const INDICES = '₀₁₂₃₄₅₆₇₈₉';
export const indice = (n: number) => (n === 1 ? '' : [...String(n)].map((c) => INDICES[Number(c)]).join(''));
export const brute = (n: number, h: number) => `C${indice(n)}${h ? `H${indice(h)}` : ''}`;
const RACINES = ['', 'méth', 'éth', 'prop', 'but', 'pent', 'hex'];
/** Une ramification demande au moins quatre carbones ; un alcyne n'en porte pas sur le carbone 2. */
export const peutRamifier = (n: number, l: Liaison) => n >= 4 && l < 3;
export function nommer(n: number, l: Liaison, ramifie: boolean): { nom: string; usuel: string } {
  const c = ramifie ? n - 1 : n;
  const place = l === 1 || c < 4 ? '' : '-1-';
  const nom = `${ramifie ? '2-méthyl' : ''}${RACINES[c]}${place}${FAMILLES[l].suffixe}`;
  const usuel = l === 2 && n === 2 ? 'éthylène' : l === 3 && n === 2 ? 'acétylène' : l === 1 && n === 4 && ramifie ? 'isobutane' : '';
  return { nom, usuel };
}
/** Morceaux de la formule semi-développée : [groupe, liaison qui suit, ramification]. */
export function groupes(n: number, l: Liaison, ramifie: boolean): { t: string; suite: Liaison | 0; branche: boolean }[] {
  const c = ramifie ? n - 1 : n;
  return Array.from({ length: c }, (_, i) => {
    const suite = (i === c - 1 ? 0 : i === 0 ? l : 1) as Liaison | 0;
    const prises = (i > 0 ? (i === 1 ? l : 1) : 0) + suite + (ramifie && i === 1 ? 1 : 0);
    const h = 4 - prises;
    return { t: `C${h ? `H${indice(h)}` : ''}`, suite, branche: ramifie && i === 1 };
  });
}
const TRAIT = { 0: '', 1: '–', 2: '=', 3: '≡' } as const;
export const semiDeveloppee = (n: number, l: Liaison, ramifie: boolean) => groupes(n, l, ramifie).map((g) => `${g.t}${g.branche ? '(CH₃)' : ''}${TRAIT[g.suite]}`).join('');
/** Dernier corps gazeux de chaque famille à 25 °C sous la pression de l'air : C4. */
export const etat = (n: number): 'gaz' | 'liquide' => (n <= 4 ? 'gaz' : 'liquide');
export const USAGES: Record<string, string> = {
  méthane: 'gaz naturel, biogaz', éthane: 'gaz naturel', propane: 'bouteilles et citernes de gaz', butane: 'gaz des cuisines, briquets', isobutane: 'réfrigérateurs, aérosols',
  éthylène: 'matière plastique, mûrissement des fruits', propène: 'matière plastique', acétylène: 'chalumeau des soudeurs', pentane: 'solvant, essence légère', hexane: 'essence, solvant',
};
type V3 = [number, number, number];
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => { const n = Math.hypot(...a) || 1; return [a[0] / n, a[1] / n, a[2] / n]; };
const RAD = Math.PI / 180;
/** Longueurs des liaisons C–C, C=C, C≡C et C–H (0,1 nm). */
export const LONGUEURS = { 1: 1.54, 2: 1.34, 3: 1.2, H: 1.09 } as const;
export interface Structure {
  carbones: V3[];
  /** Position de chaque hydrogène et carbone qui le porte. */
  hydrogenes: { p: V3; c: number }[];
  liaisons: { a: number; b: number; ordre: Liaison }[];
}
/** Place les atomes dans l'espace : 109,5° (quatre voisins), 120° (trois) ou 180° (deux). */
export function structure(n: number, l: Liaison, ramifie: boolean): Structure {
  const c = ramifie ? n - 1 : n;
  const hybride = (i: number) => (i < 2 && c > 1 ? l : 1);
  const angle = (i: number) => ({ 1: 111, 2: 123, 3: 180 })[hybride(i)];
  const carbones: V3[] = [[0, 0, 0]];
  const liaisons: Structure['liaisons'] = [];
  let a = 0;
  let s = 1;
  for (let i = 1; i < c; i++) {
    const ordre = (i === 1 ? l : 1) as Liaison;
    if (i > 1) {
      const plie = 180 - angle(i - 1);
      a += s * plie;
      if (plie) s = -s;
    }
    carbones.push(add(carbones[i - 1], [Math.cos(a * RAD), Math.sin(a * RAD), 0], LONGUEURS[ordre]));
    liaisons.push({ a: i - 1, b: i, ordre });
  }
  const voisins = (i: number): V3[] => liaisons.filter((x) => x.a === i || x.b === i).map((x) => unit(add(carbones[x.a === i ? x.b : x.a], carbones[i], -1)));
  /** Directions libres autour du carbone i. */
  const libres = (i: number): V3[] => {
    const v = voisins(i);
    const h = i < c ? hybride(i) : 1;
    if (h === 3) return v.length === 1 ? [[-v[0][0], -v[0][1], -v[0][2]]] : [];
    if (h === 2) {
      if (v.length >= 2) return v.length === 2 ? [unit(add([0, 0, 0], add(v[0], v[1]), -1))] : [];
      const q = unit(cross(v[0], [0, 0, 1]));
      return [1, -1].map((k) => add([v[0][0] * Math.cos(120 * RAD), v[0][1] * Math.cos(120 * RAD), v[0][2] * Math.cos(120 * RAD)], q, k * Math.sin(120 * RAD)));
    }
    if (v.length === 0) return [[0, 1, 0], ...[0, 120, 240].map((t): V3 => [Math.sin(109.5 * RAD) * Math.cos(t * RAD), Math.cos(109.5 * RAD), Math.sin(109.5 * RAD) * Math.sin(t * RAD)])];
    if (v.length === 1) {
      // Position décalée : un hydrogène dans le prolongement du zigzag.
      const j = liaisons.find((x) => x.a === i || x.b === i)!;
      const k = j.a === i ? j.b : j.a;
      const autre = liaisons.find((x) => x !== j && (x.a === k || x.b === k));
      const u: V3 = autre ? unit(add(carbones[autre.a === k ? autre.b : autre.a], carbones[k], -1)) : [0, 1, 0];
      let p = add(u, v[0], -dot(u, v[0]));
      p = Math.hypot(...p) < 1e-3 ? unit(cross(v[0], [0, 0, 1])) : unit([-p[0], -p[1], -p[2]]);
      const q = cross(v[0], p);
      return [0, 120, 240].map((t) => { const e = add([0, 0, 0], p, Math.cos(t * RAD)); return unit(add(add([0, 0, 0], v[0], Math.cos(110 * RAD)), add(e, q, Math.sin(t * RAD)), Math.sin(110 * RAD))); });
    }
    if (v.length === 2) {
      const b = unit(add([0, 0, 0], add(v[0], v[1]), -1));
      const w = unit(cross(v[0], v[1]));
      return [1, -1].map((k) => add(add([0, 0, 0], b, Math.cos(54 * RAD)), w, k * Math.sin(54 * RAD)));
    }
    return [unit(add([0, 0, 0], add(add(v[0], v[1]), v[2]), -1))];
  };
  if (ramifie) {
    const d = libres(1)[0];
    carbones.push(add(carbones[1], d, LONGUEURS[1]));
    liaisons.push({ a: 1, b: c, ordre: 1 });
  }
  const hyd = carbones.flatMap((p, i) => libres(i).map((d) => ({ p: add(p, d, LONGUEURS.H), c: i })));
  const tous = [...carbones, ...hyd.map((h) => h.p)];
  const g: V3 = [0, 1, 2].map((k) => tous.reduce((x, p) => x + p[k], 0) / tous.length) as V3;
  // La chaîne est couchée à l'horizontale.
  const bout = carbones[c - 1];
  const t = -Math.atan2(bout[1], bout[0]);
  const tourne = (p: V3): V3 => { const [x, y, z] = add(p, g, -1); return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t), z]; };
  return { carbones: carbones.map(tourne), hydrogenes: hyd.map((h) => ({ ...h, p: tourne(h.p) })), liaisons };
}
/** Formule développée à plat : places des carbones et des hydrogènes (même ordre que `structure`), en unités de liaison. */
export function planche(n: number, l: Liaison, ramifie: boolean) {
  const c = ramifie ? n - 1 : n;
  const { liaisons } = structure(n, l, ramifie);
  const carbones: [number, number][] = Array.from({ length: n }, (_, i) => (i < c ? [i, 0] : [1, 1.35]));
  const hyd: { p: [number, number]; c: number }[] = [];
  const D = { g: [-0.72, 0], d: [0.72, 0], h: [0, 0.72], b: [0, -0.72], gh: [-0.5, 0.52], gb: [-0.5, -0.52], dh: [0.5, 0.52], db: [0.5, -0.52] } as const;
  carbones.forEach(([x, y], i) => {
    const h = 4 - liaisons.filter((q) => q.a === i || q.b === i).reduce((t, q) => t + q.ordre, 0);
    const bout = i === 0 ? 'g' : 'd';
    let v: (keyof typeof D)[];
    if (i >= c) v = ['g', 'h', 'd'];
    else if (n === 1) v = ['g', 'h', 'd', 'b'];
    else if (i === 0 || i === c - 1) v = h === 3 ? ['h', bout, 'b'] : h === 2 ? (bout === 'g' ? ['gh', 'gb'] : ['dh', 'db']) : [bout];
    else v = h === 2 ? ['h', 'b'] : ['b'];
    v.slice(0, h).forEach((k) => hyd.push({ p: [x + D[k][0], y + D[k][1]], c: i }));
  });
  return { carbones, hydrogenes: hyd, liaisons };
}
/** Équation de la combustion complète : coefficients entiers. */
export function equationCombustion(n: number, h: number) {
  const k = h % 4 ? 2 : 1;
  const [a, o, c, e] = [k, k * (n + h / 4), k * n, (k * h) / 2];
  const t = (x: number) => (x === 1 ? '' : `${x} `);
  return { a, o, c, e, texte: `${t(a)}${brute(n, h)} + ${t(o)}O₂ → ${t(c)}CO₂ + ${t(e)}H₂O` };
}
export function molecule(m: Hydrocarbures) {
  const ramifie = m.ramifie && peutRamifier(m.nC, m.liaison);
  const max = hydrogenes(m.nC, m.liaison);
  const nH = m.poses.length;
  const complete = nH === max;
  const { nom, usuel } = nommer(m.nC, m.liaison, ramifie);
  const masse = m.nC * M_C + nH * M_H;
  return {
    ramifie, nH, max, complete, libres: max - nH, famille: FAMILLES[m.liaison].nom, nom, usuel, formule: brute(m.nC, nH), semi: semiDeveloppee(m.nC, m.liaison, ramifie),
    masse, densite: arr(masse / 29, 2), etat: etat(m.nC), usage: USAGES[usuel || nom] ?? '', equation: equationCombustion(m.nC, max).texte,
  };
}

/* ---------- Combustion ---------- */
export type Gaz = 'methane' | 'propane' | 'butane' | 'acetylene';
export const GAZ: Record<Gaz, { nom: string; n: number; h: number }> = {
  methane: { nom: 'Méthane', n: 1, h: 4 }, propane: { nom: 'Propane', n: 3, h: 8 }, butane: { nom: 'Butane', n: 4, h: 10 }, acetylene: { nom: 'Acétylène', n: 2, h: 2 },
};
/** Le bec débite 0,01 mol de gaz par minute, soit 0,24 L/min. */
export const DEBIT = 0.01;
export const AIR = { min: 1, max: 10 };
export const DUREE_BEC = 20;
/** Air nécessaire à la combustion complète (L/min) : l'air contient un cinquième de dioxygène. */
export const airNecessaire = (g: Gaz) => arr((GAZ[g].n + GAZ[g].h / 4) * DEBIT * VM * 5, 2);
/** Le dioxygène forme d'abord l'eau, puis le monoxyde de carbone, enfin le dioxyde de carbone. */
export function combustion(g: Gaz, air: number, t: number) {
  const { n, h } = GAZ[g];
  const o = air / 5 / VM / DEBIT;
  const brule = Math.min(1, o / (h / 4));
  const eau = (brule * h) / 2;
  const reste = Math.max(0, o - h / 4);
  const o1 = Math.min(reste, n / 2);
  const o2 = Math.min(reste - o1, n / 2);
  const co2 = arr(2 * o2, 6);
  const co = arr(2 * o1 - 2 * o2, 6);
  const suie = arr(brule * n - co2 - co, 6);
  const besoin = airNecessaire(g);
  const complete = air >= besoin - 1e-9;
  const k = DEBIT * t;
  return {
    besoin, complete, rapport: air / besoin, brule: arr(brule, 3), parMole: { co2, co, suie, eau: arr(eau, 6) },
    gaz: arr(k * VM, 2), airTotal: arr(air * t, 1), o2: arr(k * (eau / 2 + co2 + co / 2) * VM, 2), co2: arr(k * co2 * VM, 2), co: arr(k * co * VM, 2), eau: arr(k * eau * 18, 2), suie: arr(k * suie * 12, 2), imbrule: arr(k * (1 - brule) * VM, 2),
    /** Air de la salle sous la hotte : le détecteur lit des parties par million. */
    ppm: Math.round(((DEBIT * co * VM) / 1200) * 1e6),
    sulfateBleu: k * eau * 18 > 0.15, trouble: arr(Math.min(1, (k * co2 * VM) / 0.4), 2), noirci: arr(Math.min(1, (k * suie * 12) / 0.5), 2),
  };
}

/* ---------- Cuisine ---------- */
export type GazCuisine = 'butane' | 'methane';
/** Limites d'inflammabilité dans l'air (% en volume), densité, zone où le gaz s'amasse. */
export const INFLAMMABLE: Record<GazCuisine, { nom: string; bas: number; haut: number; d: number; zone: 'sol' | 'plafond'; M: number }> = {
  butane: { nom: 'Butane', bas: 1.8, haut: 8.4, d: 2, zone: 'sol', M: 58 },
  methane: { nom: 'Méthane', bas: 5, haut: 15, d: 0.55, zone: 'plafond', M: 16 },
};
/** Pièce de 3 m × 3 m × 2,5 m ; le gaz s'amasse dans une couche de 30 cm. */
export const PIECE = { volume: 22.5, couche: 2.7 };
/** Tuyau fendu : 300 g de gaz par heure. */
export const FUITE = 5;
export const debitFuite = (g: GazCuisine) => (FUITE / INFLAMMABLE[g].M) * VM;
/** Vidange de la couche de gaz (fraction par minute) selon les ouvertures. */
export function aeration(g: GazCuisine, porte: boolean, fenetre: boolean) {
  const [bas, haut] = [porte ? 1 / 6 : 0, fenetre ? (g === 'butane' ? 1 / 40 : 1 / 6) : 0];
  return 1 / 240 + (g === 'butane' ? bas : porte ? 1 / 15 : 0) + haut + (porte && fenetre ? 1 / 12 : 0);
}
export const DUREE_CUISINE = 240;
export const fuit = (m: Pick<Hydrocarbures, 'robinet' | 'tuyau'>) => m.robinet && m.tuyau === 'use';
/** Volume de gaz (L) dans la couche après `t` minutes. */
export function evoluer(m: Hydrocarbures, t: number) {
  const k = aeration(m.gazK, m.porte, m.fenetre);
  const eq = fuit(m) ? debitFuite(m.gazK) / k : 0;
  return eq + (m.volume - eq) * Math.exp(-k * t);
}
export function cuisine(m: Hydrocarbures) {
  const f = INFLAMMABLE[m.gazK];
  const couche = (m.volume / (PIECE.couche * 1000)) * 100;
  const ailleurs = couche * 0.12;
  const dangereux = couche >= f.bas && couche <= f.haut;
  return {
    couche: arr(couche, 2), sol: arr(f.zone === 'sol' ? couche : ailleurs, 2), plafond: arr(f.zone === 'plafond' ? couche : ailleurs, 2), fuite: fuit(m), dangereux, riche: couche > f.haut,
    alarme: couche >= f.bas / 5, sur: !fuit(m) && couche < f.bas / 10 && m.tuyau === 'neuf', volume: arr(m.volume, 1),
  };
}

/* ---------- État et gestes ---------- */
export interface Hydrocarbures {
  poste: Poste;
  nC: number;
  liaison: Liaison;
  ramifie: boolean;
  /** Places d'hydrogène déjà occupées (rangs dans `structure`). */
  poses: number[];
  compact: boolean;
  gaz: Gaz;
  air: number;
  allume: boolean;
  tB: number;
  gazK: GazCuisine;
  robinet: boolean;
  tuyau: 'use' | 'neuf';
  savon: boolean;
  porte: boolean;
  fenetre: boolean;
  volume: number;
  tK: number;
  explose: boolean;
  geste: string;
  n: number;
  resolues: string[];
}
export function hydrocarburesDepart(poste: Poste = 'molecule', patch: Partial<Hydrocarbures> = {}): Hydrocarbures {
  return {
    poste, nC: 1, liaison: 1, ramifie: false, poses: [], compact: false, gaz: 'butane', air: 10, allume: false, tB: 0,
    gazK: 'butane', robinet: true, tuyau: 'use', savon: false, porte: false, fenetre: false, volume: 0, tK: 0, explose: false, geste: '', n: 0, resolues: [], ...patch,
  };
}
const geste = (m: Hydrocarbures, g: string, p: Partial<Hydrocarbures>): Hydrocarbures => ({ ...m, ...p, geste: g, n: m.n + 1 });
export const changerPoste = (m: Hydrocarbures, poste: Poste): Hydrocarbures => ({ ...m, poste, geste: '' });
export function squelette(m: Hydrocarbures, p: Partial<Pick<Hydrocarbures, 'nC' | 'liaison' | 'ramifie'>>): Hydrocarbures {
  const n = { ...m, ...p };
  if (n.nC < 2) n.liaison = 1;
  if (!peutRamifier(n.nC, n.liaison)) n.ramifie = false;
  if (n.nC === m.nC && n.liaison === m.liaison && n.ramifie === m.ramifie) return m;
  return geste(n, 'squelette', { poses: [] });
}
/** Pose un hydrogène à la place `i`, ou `k` hydrogènes sur les premières places libres. */
export function poserH(m: Hydrocarbures, k = 1, i?: number): Hydrocarbures {
  const libres = Array.from({ length: hydrogenes(m.nC, m.liaison) }, (_, j) => j).filter((j) => !m.poses.includes(j));
  const pris = i === undefined ? libres.slice(0, k) : libres.filter((j) => j === i);
  return pris.length ? geste(m, 'poser', { poses: [...m.poses, ...pris] }) : m;
}
export const oterH = (m: Hydrocarbures, i?: number): Hydrocarbures => (m.poses.length ? geste(m, 'oter', { poses: i === undefined ? m.poses.slice(0, -1) : m.poses.filter((j) => j !== i) }) : m);
export const bulle = (m: Hydrocarbures): Hydrocarbures => geste(m, 'bulle', {});
export function regler(m: Hydrocarbures, r: Partial<Hydrocarbures>): Hydrocarbures {
  const n: Hydrocarbures = { ...m, ...r, geste: '' };
  if ('gaz' in r || 'air' in r) n.tB = 0;
  if ('gazK' in r) Object.assign(n, { robinet: true, tuyau: 'use', savon: false, porte: false, fenetre: false, volume: 0, tK: 0, explose: false });
  return n;
}
export const allumer = (m: Hydrocarbures): Hydrocarbures => geste(m, m.allume ? 'eteindre' : 'allumer', { allume: !m.allume });
export const bruler = (m: Hydrocarbures, dt: number): Hydrocarbures => (m.allume && m.tB < DUREE_BEC ? geste(m, 'bruler', { tB: Math.min(DUREE_BEC, m.tB + dt) }) : m);
export const attendre = (m: Hydrocarbures, dt: number): Hydrocarbures => (m.explose || m.tK >= DUREE_CUISINE ? m : geste(m, 'attendre', { volume: evoluer(m, dt), tK: m.tK + dt, savon: false }));
/** Chaque geste dans la cuisine prend une minute. */
const agir = (m: Hydrocarbures, g: string, p: Partial<Hydrocarbures>): Hydrocarbures => (m.explose ? m : geste({ ...m, volume: evoluer(m, 1), tK: m.tK + 1 }, g, p));
export const robinet = (m: Hydrocarbures): Hydrocarbures => agir(m, 'robinet', { robinet: !m.robinet, savon: false });
export const ouvrir = (m: Hydrocarbures, q: 'porte' | 'fenetre'): Hydrocarbures => agir(m, q, { [q]: !m[q] });
export const savonner = (m: Hydrocarbures): Hydrocarbures => agir(m, 'savon', { savon: true });
export const changerTuyau = (m: Hydrocarbures): Hydrocarbures => agir(m, 'tuyau', { tuyau: 'neuf', savon: false });
export function interrupteur(m: Hydrocarbures): Hydrocarbures {
  const n = agir(m, 'interrupteur', {});
  return n === m ? m : { ...n, explose: cuisine(m).dangereux };
}
export const recommencer = (m: Hydrocarbures): Hydrocarbures =>
  geste(m, 'rincer', { molecule: { poses: [] as number[] }, combustion: { tB: 0, allume: false }, cuisine: { robinet: true, tuyau: 'use' as const, savon: false, porte: false, fenetre: false, volume: 0, tK: 0, explose: false } }[m.poste]);
