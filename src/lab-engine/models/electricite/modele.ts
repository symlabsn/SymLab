/**
 * Circuit simple (PC 4e, P5) : fils posés un par un entre des bornes, conducteurs et isolants, sens
 * du courant, lampes en série et en dérivation, ampèremètre et voltmètre.
 * Résolution : méthode des nœuds. Chaque fil est une très petite résistance (1 mΩ), ce qui donne
 * l'intensité et le sens du courant dans chacun d'eux.
 */
export const VERSION_MODELE_ELECTRICITE = '1.0.0';
/** Pile plate 4,5 V ; lampe 4,5 V ; 0,3 A, de résistance constante (simplification). */
export const PILE = { E: 4.5, rCourt: 1 };
export const LAMPE = { R: 15, Inom: 0.3 };
export const LAMPE2 = { identique: 15, autre: 30, mystere: 22.5 } as const;
export const MOTEUR = { R: 20 };
export const DEL = { seuil: 1.9, R: 120 };
const R_FIL = 1e-3;
const OUVERT = 1e9;
/** Champ magnétique terrestre horizontal à Dakar (µT) et distance fil-aiguille (m). */
export const CHAMP_TERRE = 30;
export const DISTANCE_FIL = 0.004;

export type Banc = 'simple' | 'essai' | 'sens' | 'deux';
export type IdDipole = 'P' | 'K' | 'L1' | 'L2' | 'X' | 'M' | 'D';
export type Borne = string;
export interface Fil {
  id: string;
  a: Borne;
  b: Borne;
}
export const BANCS: { id: Banc; nom: string; dipoles: IdDipole[] }[] = [
  { id: 'simple', nom: 'Un circuit à câbler', dipoles: ['P', 'K', 'L1'] },
  { id: 'essai', nom: 'Conducteur ou isolant', dipoles: ['P', 'K', 'L1', 'X'] },
  { id: 'sens', nom: 'Sens et effets du courant', dipoles: ['P', 'K', 'M', 'D'] },
  { id: 'deux', nom: 'Deux lampes', dipoles: ['P', 'K', 'L1', 'L2'] },
];
export const bancDe = (id: Banc) => BANCS.find((b) => b.id === id) as (typeof BANCS)[number];
export const bornesDe = (d: IdDipole): [Borne, Borne] => (d === 'P' ? ['Pg', 'Pd'] : [`${d}a`, `${d}b`]);
export const dipoleDe = (b: Borne): IdDipole => b.slice(0, -1) as IdDipole;

export const OBJETS: { id: string; nom: string; R: number; conducteur: boolean; note?: string }[] = [
  { id: 'clou', nom: 'clou en fer', R: 0.01, conducteur: true },
  { id: 'cuivre', nom: 'lame de cuivre', R: 0.01, conducteur: true },
  { id: 'alu', nom: 'papier aluminium', R: 0.05, conducteur: true },
  { id: 'mine', nom: 'mine de crayon', R: 8, conducteur: true, note: 'La lampe brille moins : le graphite conduit moins bien que les métaux.' },
  { id: 'sel', nom: 'eau salée', R: 150, conducteur: true, note: 'La lampe reste sombre, mais l’ampèremètre indique un courant : l’eau salée conduit, moins bien qu’un métal.' },
  { id: 'regle', nom: 'règle en plastique', R: OUVERT, conducteur: false },
  { id: 'verre', nom: 'baguette de verre', R: OUVERT, conducteur: false },
  { id: 'bois', nom: 'bâtonnet de bois sec', R: OUVERT, conducteur: false },
  { id: 'gomme', nom: 'gomme', R: OUVERT, conducteur: false },
];
export const objetDe = (id: string | null) => OBJETS.find((o) => o.id === id) ?? null;

export const CALIBRES = [
  { id: '10A', nom: '10 A', max: 10, facteur: 1, dec: 2, unite: 'A' },
  { id: '2A', nom: '2 A', max: 2, facteur: 1, dec: 3, unite: 'A' },
  { id: '200mA', nom: '200 mA', max: 0.2, facteur: 1000, dec: 1, unite: 'mA' },
] as const;
export const calibreDe = (id: string) => CALIBRES.find((c) => c.id === id) ?? CALIBRES[0];

export type Nature = 'ouvert' | 'simple' | 'serie' | 'derivation' | 'court' | 'autre';
export const NOMS_NATURE: Record<Nature, string> = { ouvert: 'circuit ouvert', simple: 'une seule boucle', serie: 'série', derivation: 'dérivation', court: 'court-circuit', autre: 'autre montage' };
export interface Note {
  cle: string;
  type: 'I' | 'U';
  nature: Nature;
  /** 'principale', 'L1', 'L2' en dérivation ; nom du fil en série ; dipôle pour une tension */
  ou: string;
  nom: string;
  lampe2: string;
  v: number;
}
export interface Elec {
  banc: Banc;
  cables: Record<Banc, Fil[]>;
  ferme: boolean;
  inverse: boolean;
  devisse: IdDipole[];
  lampe2: keyof typeof LAMPE2;
  objet: string | null;
  classement: Record<string, 'conducteur' | 'isolant'>;
  amp: { fil: string | null; croise: boolean; calibre: string };
  volt: { dipole: IdDipole | null; croise: boolean };
  /** borne d'où part le fil en cours de pose */
  borne: Borne | null;
  fleches: boolean;
  carnet: Note[];
  /** sens dans lesquels le courant a traversé le banc « sens » */
  sens: ('normal' | 'inverse')[];
  /** bancs dont les fils ont été posés un par un par l'élève */
  main: Banc[];
  panne: IdDipole | null;
  diagnostic: { v: string; juste: boolean } | null;
  /** fils où l'ampèremètre ne peut pas être placé (défi) */
  verrou: boolean;
  branche2: { v: number; juste: boolean } | null;
  courts: number;
}

const F = (...l: [Borne, Borne][]): Fil[] => l.map(([a, b], i) => ({ id: `f${i + 1}`, a, b }));
export const CABLAGES = {
  simple: F(['Pg', 'Ka'], ['Kb', 'L1a'], ['L1b', 'Pd']),
  essai: F(['Pg', 'Ka'], ['Kb', 'L1a'], ['L1b', 'Xb'], ['Xa', 'Pd']),
  sens: F(['Pg', 'Ka'], ['Kb', 'Ma'], ['Ma', 'Da'], ['Mb', 'Db'], ['Db', 'Pd']),
  serie: F(['Pg', 'Ka'], ['Kb', 'L1a'], ['L1b', 'L2b'], ['L2a', 'Pd']),
  derivation: F(['Pg', 'Ka'], ['Kb', 'L1a'], ['L1a', 'L2a'], ['L1b', 'L2b'], ['L2b', 'Pd']),
};
export const elecDepart = (p: Partial<Elec> = {}): Elec => ({
  banc: 'simple',
  cables: { simple: [], essai: CABLAGES.essai, sens: CABLAGES.sens, deux: CABLAGES.serie },
  ferme: false,
  inverse: false,
  devisse: [],
  lampe2: 'identique',
  objet: null,
  classement: {},
  amp: { fil: null, croise: false, calibre: '10A' },
  volt: { dipole: null, croise: false },
  borne: null,
  fleches: true,
  carnet: [],
  sens: [],
  main: [],
  panne: null,
  diagnostic: null,
  verrou: false,
  branche2: null,
  courts: 0,
  ...p,
});

// ——— Résolution ————————————————————————————————————————————————————————————————————————————
interface Element {
  id: string;
  a: Borne;
  b: Borne;
  R: number;
  /** tension à vide, comptée de b vers a (pile, DEL passante) */
  E?: number;
}
/** Potentiels des bornes, par élimination de Gauss ; `masse` est au potentiel zéro. */
export function noeuds(elements: Element[], masse: Borne): Record<Borne, number> {
  const noms = [...new Set(elements.flatMap((e) => [e.a, e.b]))].filter((n) => n !== masse);
  const N = noms.length;
  const rang = Object.fromEntries(noms.map((n, i) => [n, i]));
  const A = Array.from({ length: N }, () => new Array(N + 1).fill(0));
  for (let i = 0; i < N; i++) A[i][i] = 1e-12;
  for (const { a, b, R, E = 0 } of elements) {
    const g = 1 / R;
    const [i, j] = [rang[a], rang[b]];
    if (i !== undefined) {
      A[i][i] += g;
      A[i][N] += g * E;
      if (j !== undefined) A[i][j] -= g;
    }
    if (j !== undefined) {
      A[j][j] += g;
      A[j][N] -= g * E;
      if (i !== undefined) A[j][i] -= g;
    }
  }
  for (let c = 0; c < N; c++) {
    let p = c;
    for (let l = c + 1; l < N; l++) if (Math.abs(A[l][c]) > Math.abs(A[p][c])) p = l;
    [A[c], A[p]] = [A[p], A[c]];
    for (let l = 0; l < N; l++) {
      if (l === c || !A[l][c]) continue;
      const k = A[l][c] / A[c][c];
      for (let x = c; x <= N; x++) A[l][x] -= k * A[c][x];
    }
  }
  return { [masse]: 0, ...Object.fromEntries(noms.map((n, i) => [n, A[i][N] / A[i][i]])) };
}

export interface Solution {
  /** intensité dans chaque fil, comptée de a vers b (A) */
  fils: Record<string, number>;
  /** intensité et tension de chaque dipôle, comptées de a vers b */
  I: Record<string, number>;
  U: Record<string, number>;
  /** intensité fournie par la pile (A), positive */
  Ipile: number;
  court: boolean;
}
const net = (x: number, s = 1e-6) => (Math.abs(x) < s ? 0 : x);
/** Résistance d'un dipôle dans son état actuel. */
function resistance(m: Elec, d: IdDipole): number {
  if (d === 'K') return m.ferme ? R_FIL : OUVERT;
  if (m.devisse.includes(d) || m.panne === d) return OUVERT;
  if (d === 'L1') return LAMPE.R;
  if (d === 'L2') return LAMPE2[m.lampe2];
  if (d === 'X') return objetDe(m.objet)?.R ?? OUVERT;
  if (d === 'M') return MOTEUR.R;
  return OUVERT;
}
export function resoudre(m: Elec): Solution {
  const { dipoles } = bancDe(m.banc);
  const fils = m.cables[m.banc];
  const lancer = (r: number, del: boolean) => {
    const el: Element[] = [];
    for (const d of dipoles) {
      const [a, b] = bornesDe(d);
      if (d === 'P') el.push(m.inverse ? { id: 'P', a: b, b: a, R: r, E: PILE.E } : { id: 'P', a, b, R: r, E: PILE.E });
      else if (d === 'D') el.push({ id: 'D', a, b, R: del ? DEL.R : OUVERT, E: del ? DEL.seuil : 0 });
      else el.push({ id: d, a, b, R: resistance(m, d) });
    }
    for (const f of fils) el.push({ ...f, R: R_FIL });
    const V = noeuds(el, m.inverse ? 'Pg' : 'Pd');
    return { V, el };
  };
  let r = 1e-4;
  let del = false;
  let s = lancer(r, del);
  if (dipoles.includes('D') && (s.V.Da ?? 0) - (s.V.Db ?? 0) > DEL.seuil) s = lancer(r, (del = true));
  const courant = (e: Element) => (s.V[e.a] - s.V[e.b] - (e.E ?? 0)) / e.R;
  let Ipile = -courant(s.el[0]);
  const court = Ipile > 3;
  if (court) {
    s = lancer((r = PILE.rCourt), del);
    Ipile = -courant(s.el[0]);
  }
  const I: Record<string, number> = {};
  const U: Record<string, number> = {};
  const Ifils: Record<string, number> = {};
  for (const e of s.el) {
    if (fils.some((f) => f.id === e.id)) Ifils[e.id] = net(courant(e));
    else if (e.id === 'P') {
      const [a, b] = bornesDe('P');
      U.P = net(s.V[a] - s.V[b], 1e-4);
      I.P = net(Ipile);
    } else {
      I[e.id] = net(courant(e));
      U[e.id] = net(s.V[e.a] - s.V[e.b], 1e-3);
    }
  }
  return { fils: Ifils, I, U, Ipile: net(Ipile), court };
}
const proche = (a: number, b: number) => Math.abs(a - b) < 0.01 * Math.max(Math.abs(a), Math.abs(b), 1e-3);
/** Nature du montage, trouvée en fermant K et en revissant les lampes. */
export function natureDe(m: Elec): Nature {
  const plein = { ...m, ferme: true, devisse: [], panne: null, objet: m.objet ?? 'cuivre' };
  const s = resoudre(plein);
  if (s.court) return 'court';
  if (!s.Ipile) return 'ouvert';
  if (resoudre({ ...plein, ferme: false }).Ipile > 1e-5) return 'autre';
  if (m.banc === 'sens') return s.I.M ? 'derivation' : 'autre';
  if (m.banc !== 'deux') return s.I.L1 ? 'simple' : 'autre';
  const [i1, i2] = [Math.abs(s.I.L1), Math.abs(s.I.L2)];
  if (!i1 || !i2) return 'autre';
  if (proche(i1, i2) && proche(i1, s.Ipile)) return 'serie';
  if (proche(Math.abs(s.U.L1), PILE.E) && proche(Math.abs(s.U.L2), PILE.E)) return 'derivation';
  return 'autre';
}
/** Partie du montage où se trouve un fil : branche principale, branche d'une lampe, ou série. */
export function placeDuFil(m: Elec, id: string): string {
  const plein = { ...m, ferme: true, devisse: [] as IdDipole[], panne: null };
  if (natureDe(m) !== 'derivation' || m.banc !== 'deux') return id;
  const reste = (d: IdDipole) => Math.abs(resoudre({ ...plein, devisse: [d] }).fils[id] ?? 0) > 1e-4;
  const [sans1, sans2] = [reste('L1'), reste('L2')];
  return sans1 && sans2 ? 'principale' : sans2 ? 'L1' : sans1 ? 'L2' : id;
}
export const nomBorne = (b: Borne, inverse = false): string => {
  const d = dipoleDe(b);
  if (d === 'P') return `borne ${(b === 'Pg') !== inverse ? '+' : '−'} de la pile`;
  const nom = { K: 'l’interrupteur', L1: 'la lampe L₁', L2: 'la lampe L₂', X: 'la pince', M: 'du moteur', D: 'la DEL' }[d as Exclude<IdDipole, 'P'>];
  if (d === 'X') return `pince ${b === 'Xa' ? 'gauche' : 'droite'}`;
  if (d === 'M') return `borne ${b === 'Ma' ? 'gauche' : 'droite'} du moteur`;
  if (d === 'D') return b === 'Da' ? 'patte longue de la DEL' : 'patte courte de la DEL';
  return `borne ${b.endsWith('a') ? 'gauche' : 'droite'} de ${nom}`;
};
export const NOMS_DIPOLES: Record<IdDipole, string> = { P: 'pile', K: 'interrupteur', L1: 'lampe L₁', L2: 'lampe L₂', X: 'objet testé', M: 'moteur', D: 'DEL' };
export const nomFil = (f: Fil): string => {
  const s = { P: 'pile', K: 'K', L1: 'L₁', L2: 'L₂', X: 'objet', M: 'moteur', D: 'DEL' };
  return `${s[dipoleDe(f.a)]} – ${s[dipoleDe(f.b)]}`;
};
export const PLACES: Record<string, string> = { principale: 'branche principale', L1: 'branche de L₁', L2: 'branche de L₂' };

/** Déviation de la boussole placée sous le fil de gauche (degrés, signée). */
export function deviation(I: number): number {
  const B = (0.2 * I) / DISTANCE_FIL;
  return (Math.atan(B / CHAMP_TERRE) * 180) / Math.PI;
}

// ——— Gestes ————————————————————————————————————————————————————————————————————————————————
const nettoyer = (m: Elec): Elec => {
  const fils = m.cables[m.banc];
  const { dipoles } = bancDe(m.banc);
  return {
    ...m,
    amp: fils.some((f) => f.id === m.amp.fil) ? m.amp : { ...m.amp, fil: null },
    volt: m.volt.dipole && dipoles.includes(m.volt.dipole) ? m.volt : { ...m.volt, dipole: null },
  };
};
export const memeFil = (f: Fil, a: Borne, b: Borne) => (f.a === a && f.b === b) || (f.a === b && f.b === a);
/** Pose un fil entre deux bornes ; renvoie le même état si le fil existe déjà. */
export function relier(m: Elec, a: Borne, b: Borne): Elec {
  const fils = m.cables[m.banc];
  if (a === b || fils.some((f) => memeFil(f, a, b))) return { ...m, borne: null };
  const n = fils.reduce((x, f) => Math.max(x, Number(f.id.slice(1))), 0) + 1;
  return suivre({ ...m, borne: null, cables: { ...m.cables, [m.banc]: [...fils, { id: `f${n}`, a, b }] }, main: m.main.includes(m.banc) ? m.main : [...m.main, m.banc] });
}
export const retirerFil = (m: Elec, id: string): Elec => nettoyer({ ...m, borne: null, cables: { ...m.cables, [m.banc]: m.cables[m.banc].filter((f) => f.id !== id) } });
export const cabler = (m: Elec, fils: Fil[]): Elec => suivre(nettoyer({ ...m, borne: null, main: m.main.filter((b) => b !== m.banc), cables: { ...m.cables, [m.banc]: fils } }));
/** Relève ce qui vient d'être vu : court-circuit, sens du courant. */
export function suivre(m: Elec): Elec {
  const s = resoudre(m);
  let n = m;
  if (s.court) n = { ...n, courts: n.courts + 1 };
  if (m.banc === 'sens' && s.I.M) {
    const sens = s.I.M > 0 ? 'normal' : 'inverse';
    if (!n.sens.includes(sens)) n = { ...n, sens: [...n.sens, sens] };
  }
  return n;
}
export const regler = (m: Elec, p: Partial<Elec>): Elec => suivre(nettoyer({ ...m, ...p }));

/** Affichage d'un appareil : texte de l'écran, unité, dépassement. */
export function lireAmpere(m: Elec, s: Solution): { v: number; texte: string; unite: string; depasse: boolean } | null {
  if (!m.amp.fil) return null;
  const c = calibreDe(m.amp.calibre);
  const v = (s.fils[m.amp.fil] ?? 0) * (m.amp.croise ? -1 : 1);
  if (Math.abs(v) > c.max) return { v, texte: '1 .', unite: c.unite, depasse: true };
  return { v, texte: affiche(v * c.facteur, c.dec), unite: c.unite, depasse: false };
}
export function lireVolt(m: Elec, s: Solution): { v: number; texte: string } | null {
  if (!m.volt.dipole) return null;
  const v = (s.U[m.volt.dipole] ?? 0) * (m.volt.croise ? -1 : 1);
  return { v, texte: affiche(v, 2) };
}
export const affiche = (v: number, dec: number): string => {
  const t = Math.abs(v).toFixed(dec);
  return `${v < 0 && Number(t) !== 0 ? '−' : ''}${t.replace('.', ',')}`;
};
/** Écrit dans le carnet ce que montrent les appareils branchés, circuit fermé. */
export function noter(m: Elec): Elec {
  const s = resoudre(m);
  const nature = natureDe(m);
  const neuf: Note[] = [];
  const A = lireAmpere(m, s);
  if (A && !A.depasse && m.amp.fil) {
    const ou = placeDuFil(m, m.amp.fil);
    const f = m.cables[m.banc].find((x) => x.id === m.amp.fil) as Fil;
    neuf.push({ cle: '', type: 'I', nature, ou, nom: PLACES[ou] ?? nomFil(f), lampe2: m.lampe2, v: Math.abs(Number(A.v.toFixed(4))) });
  }
  const V = lireVolt(m, s);
  if (V && m.volt.dipole) neuf.push({ cle: '', type: 'U', nature, ou: m.volt.dipole, nom: NOMS_DIPOLES[m.volt.dipole], lampe2: m.lampe2, v: Math.abs(Number(V.v.toFixed(3))) });
  const avec = neuf.map((n) => ({ ...n, cle: `${m.banc}|${n.type}|${n.nature}|${n.ou}|${n.lampe2}` }));
  return { ...m, carnet: [...m.carnet.filter((n) => !avec.some((x) => x.cle === n.cle)), ...avec] };
}
export const classer = (m: Elec, type: 'conducteur' | 'isolant'): Elec => (m.objet ? { ...m, classement: { ...m.classement, [m.objet]: type } } : m);
export const bienClasses = (c: Elec['classement']): string[] => OBJETS.filter((o) => c[o.id] && (c[o.id] === 'conducteur') === o.conducteur).map((o) => o.id);
/** Endroits différents où une grandeur a été notée, pour un type de montage. */
export const lieux = (c: Note[], type: 'I' | 'U', nature: Nature): string[] => [...new Set(c.filter((n) => n.type === type && n.nature === nature && n.v > 0).map((n) => n.ou))];
