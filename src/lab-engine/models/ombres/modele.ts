/**
 * Propagation rectiligne de la lumière : plaques à classer, trois cartons percés, ombre et pénombre
 * d'un disque, éclipses. Tailles d'ombre par les triangles semblables ; éclipses par les cônes
 * d'ombre d'une maquette qui n'est pas à l'échelle.
 */
export const VERSION_MODELE_OMBRES = '1.0.0';
export type Poste = 'milieux' | 'trous' | 'ombre' | 'eclipse';
export type Milieu = 'transparent' | 'translucide' | 'opaque';
export const MILIEUX: [Milieu, string][] = [
  ['transparent', 'transparent'],
  ['translucide', 'translucide'],
  ['opaque', 'opaque'],
];
/** T : part de la lumière de la torche qui traverse la plaque (valeurs choisies). */
export const PLAQUES: { id: string; nom: string; type: Milieu; T: number; dit: string }[] = [
  { id: 'vitre', nom: 'vitre propre', type: 'transparent', T: 0.9, dit: 'On lit nettement la lettre à travers.' },
  { id: 'calque', nom: 'papier calque', type: 'translucide', T: 0.6, dit: 'La lumière passe, mais la lettre est floue.' },
  { id: 'bois', nom: 'planche de bois', type: 'opaque', T: 0, dit: 'Aucune lumière ne passe.' },
  { id: 'eau', nom: 'eau claire dans une cuve', type: 'transparent', T: 0.87, dit: 'On lit nettement la lettre à travers.' },
  { id: 'depoli', nom: 'verre dépoli', type: 'translucide', T: 0.7, dit: 'La lumière passe, mais elle part dans tous les sens : on ne distingue plus la lettre.' },
  { id: 'carton', nom: 'carton épais', type: 'opaque', T: 0, dit: 'Aucune lumière ne passe.' },
  { id: 'papier', nom: 'feuille de papier blanc', type: 'translucide', T: 0.2, dit: 'Un peu de lumière passe : la feuille s’éclaire, mais la lettre reste invisible ou très floue.' },
  { id: 'alu', nom: 'feuille d’aluminium', type: 'opaque', T: 0, dit: 'Même très mince, elle ne laisse passer aucune lumière.' },
];
export const plaqueDe = (id: string | null) => PLAQUES.find((p) => p.id === id) ?? null;
export const E_TORCHE = 1000;

/** Banc des cartons percés : lampe à 0 cm, cartons à 10, 20 et 30 cm, écran à 40 cm. */
export const CARTONS_CM = [10, 20, 30];
export const ECRAN_CM = 40;
export const TROU_MAX = 4;
/** Banc des ombres (cm). */
export const D1_MIN = 20;
export const D2_MIN = 50;
export const D2_MAX = 90;
export const ECART_MIN = 10;
export const DISQUES = [4, 6, 8];
export const SOURCES: [Banc['source'], string, number][] = [
  ['ponctuelle', 'petite source ponctuelle', 0],
  ['etendue', 'source étendue de 6 cm', 6],
];

/** Maquette Soleil, Terre, Lune (unités de la scène), Terre à l'origine, Soleil du côté des x négatifs. */
export const ASTRES = { DS: 7, RS: 0.58, RT: 0.5, RL: 0.14, DL: 1.85, incl: (36 * Math.PI) / 180 };

export interface Banc {
  source: 'ponctuelle' | 'etendue';
  d: number;
  D1: number;
  D2: number;
}
export interface NoteTrous {
  trous: number[];
  atteint: number;
}
export interface NoteOmbre extends Banc {
  ombre: number;
  penombre: number;
}
export type Eclipse = 'soleil' | 'lune' | 'aucune';
export interface NoteEclipse {
  phase: number;
  orbite: 'noeud' | 'hors';
  type: Eclipse;
  juste: boolean;
}
export interface Ombres extends Banc {
  poste: Poste;
  plaque: string | null;
  testes: string[];
  classement: Record<string, Milieu>;
  erreurs: number;
  /** hauteur de chaque trou (cm), par rapport à la lampe */
  trous: number[];
  carton: number;
  fil: boolean;
  notesTrous: NoteTrous[];
  trajet: 'droite' | 'detour' | null;
  rayons: boolean;
  notes: NoteOmbre[];
  /** 0° : nouvelle lune ; 180° : pleine lune */
  phase: number;
  orbite: 'noeud' | 'hors';
  verdicts: NoteEclipse[];
}
export const ombresDepart = (p: Partial<Ombres> = {}): Ombres => ({
  poste: 'milieux',
  plaque: null,
  testes: [],
  classement: {},
  erreurs: 0,
  trous: [0, 2, -1],
  carton: 1,
  fil: false,
  notesTrous: [],
  trajet: null,
  rayons: true,
  source: 'ponctuelle',
  d: 8,
  D1: 40,
  D2: 80,
  notes: [],
  phase: 90,
  orbite: 'noeud',
  verdicts: [],
  ...p,
});

/**
 * Trajet de la lumière à travers les trous : hauteur du faisceau sur chaque carton puis sur l'écran, et
 * nombre d'obstacles atteints (1 à 3 : arrêtée par ce carton ; 4 : elle arrive sur l'écran).
 */
export function faisceau(trous: number[]): { atteint: number; hauteurs: number[] } {
  const pente = trous[0] / CARTONS_CM[0];
  const h = [...CARTONS_CM, ECRAN_CM].map((x) => pente * x);
  const bloque = [1, 2].find((i) => Math.abs(h[i] - trous[i]) > 0.3);
  return { atteint: bloque === undefined ? 4 : bloque + 1, hauteurs: h };
}
export function reglerTrou(m: Ombres, i: number, v: number): Ombres {
  const b = Math.max(-TROU_MAX, Math.min(TROU_MAX, Math.round(v)));
  return { ...m, carton: i, trous: m.trous.map((t, k) => (k === i ? b : t)) };
}
export function noterTrous(m: Ombres): Ombres {
  const cle = m.trous.join();
  return { ...m, notesTrous: [...m.notesTrous.filter((n) => n.trous.join() !== cle), { trous: m.trous, atteint: faisceau(m.trous).atteint }] };
}

export const tailleSource = (s: Banc['source']) => SOURCES.find((x) => x[0] === s)![2];
/** Diamètres (cm) de l'ombre et de la pénombre sur l'écran. */
export function ombrePortee({ source, d, D1, D2 }: Banc): { ombre: number; penombre: number } {
  const etale = (tailleSource(source) * (D2 - D1)) / D1;
  const centre = (d * D2) / D1;
  return { ombre: Math.max(0, centre - etale), penombre: centre + etale };
}
export function reglerBanc(m: Ombres, p: Partial<Banc>): Ombres {
  const n = { ...m, ...p };
  const D2 = Math.max(D2_MIN, Math.min(D2_MAX, n.D2));
  return { ...n, D2, D1: Math.max(D1_MIN, Math.min(D2 - ECART_MIN, n.D1)) };
}
export function noterOmbre(m: Ombres): Ombres {
  const { source, d, D1, D2 } = m;
  const n: NoteOmbre = { source, d, D1, D2, ...ombrePortee(m) };
  const meme = (x: Banc) => x.source === source && x.d === d && x.D1 === D1 && x.D2 === D2;
  return { ...m, notes: [...m.notes.filter((x) => !meme(x)), n] };
}

/** Position de la Lune (la Terre est à l'origine). L'orbite est inclinée ; `noeud` : elle coupe la ligne Soleil-Terre. */
export function lunePosition(phase: number, orbite: Ombres['orbite']): [number, number, number] {
  const { DL, incl } = ASTRES;
  const a = (phase * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  return orbite === 'noeud' ? [-DL * c, DL * s * Math.sin(incl), DL * s * Math.cos(incl)] : [-DL * c * Math.cos(incl), DL * c * Math.sin(incl), DL * s];
}
export function eclipse(phase: number, orbite: Ombres['orbite']): { type: Eclipse; totale: boolean } {
  const { DS, RS, RT, RL } = ASTRES;
  const [x, y, z] = lunePosition(phase, orbite);
  if (x < 0) {
    // Cône d'ombre de la Lune, prolongé jusqu'à la Terre.
    const D = Math.hypot(x + DS, y, z);
    const t = (DS * (x + DS)) / D;
    const e = Math.sqrt(Math.max(0, DS * DS - t * t));
    const loin = t - D - Math.sqrt(Math.max(0, RT * RT - Math.min(e, RT) ** 2));
    const ombre = RL - (loin * (RS - RL)) / D;
    const penombre = RL + (loin * (RS + RL)) / D;
    if (loin > 0 && e < RT + penombre) return { type: 'soleil', totale: e < RT && ombre > 0 };
    return { type: 'aucune', totale: false };
  }
  // Cône d'ombre de la Terre, à la distance de la Lune.
  const e = Math.hypot(y, z);
  const U = RT - (x * (RS - RT)) / DS;
  if (e < U + RL) return { type: 'lune', totale: e + RL <= U };
  return { type: 'aucune', totale: false };
}
export function nomPhase(phase: number): string {
  const p = ((phase % 360) + 360) % 360;
  if (p <= 10 || p >= 350) return 'nouvelle lune';
  if (Math.abs(p - 180) <= 10) return 'pleine lune';
  if (Math.abs(p - 90) <= 10) return 'premier quartier';
  if (Math.abs(p - 270) <= 10) return 'dernier quartier';
  return p < 90 || p > 270 ? 'croissant' : 'lune gibbeuse';
}
export function nommer(m: Ombres, dit: Eclipse): Ombres {
  const type = eclipse(m.phase, m.orbite).type;
  const v: NoteEclipse = { phase: m.phase, orbite: m.orbite, type, juste: dit === type };
  return { ...m, verdicts: [...m.verdicts.filter((x) => x.phase !== v.phase || x.orbite !== v.orbite), v] };
}

export const poser = (m: Ombres, id: string | null): Ombres => ({ ...m, poste: 'milieux', plaque: id, testes: id && !m.testes.includes(id) ? [...m.testes, id] : m.testes });
export function classer(m: Ombres, id: string, c: Milieu): Ombres {
  return { ...m, classement: { ...m.classement, [id]: c }, erreurs: m.erreurs + (plaqueDe(id)?.type === c ? 0 : 1) };
}
export const bienClasses = (c: Ombres['classement']) => PLAQUES.filter((p) => c[p.id] === p.type).map((p) => p.id);
