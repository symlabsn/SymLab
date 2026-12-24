/**
 * Modèle « lentilles minces » : banc d'optique et maquette d'œil. Distances en centimètres, vergences
 * en dioptries (δ). Relation de conjugaison de la lentille mince : 1/OA′ = 1/f′ − 1/OA (OA mesurée
 * vers l'objet) ; le grandissement est γ = −OA′/OA.
 */
export const VERSION_MODELE_LENTILLES = '1.0.0';
export type Poste = 'foyer' | 'image' | 'oeil';
export type IdLentille = 'l1' | 'l2' | 'l3' | 'x';
export type Patient = 'temoin' | 'awa' | 'lamine' | 'marie';
export type Vue = 'loin' | 'pres';

export const LENTILLES: Record<IdLentille, { nom: string; f: number }> = {
  l1: { nom: 'Lentille L₁', f: 20 },
  l2: { nom: 'Lentille L₂', f: 10 },
  l3: { nom: 'Lentille L₃', f: -20 },
  x: { nom: 'Lentille mystère', f: 12.5 },
};
/** Hauteur de la lettre lumineuse, diamètre de la lentille, diamètre du faisceau parallèle, côté de l'écran, longueur du rail. */
export const AB = 6;
export const DIAMETRE = 8;
export const FAISCEAU = 8;
export const ECRAN = 24;
export const RAIL = 120;
/** Plus grand flou (cm) encore perçu comme une image nette. */
export const FLOU_NET = 0.2;

export interface Lentilles {
  poste: Poste;
  lentille: IdLentille;
  objet: 'lettre' | 'bougie';
  xo: number;
  xl: number;
  xe: number;
  patient: Patient;
  vue: Vue;
  verre: number;
  resolues: string[];
}
export const lentillesDepart = (poste: Poste = 'foyer', patch: Partial<Lentilles> = {}): Lentilles => ({
  poste,
  lentille: 'l1',
  objet: 'lettre',
  xo: 10,
  xl: poste === 'image' ? 60 : 40,
  xe: poste === 'image' ? 110 : 90,
  patient: 'temoin',
  vue: 'loin',
  verre: 0,
  resolues: [],
  ...patch,
});
const borner = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const demi = (x: number) => Math.round(x * 2) / 2;

export const vergence = (f: number) => 100 / f;
export const focale = (m: Lentilles) => LENTILLES[m.lentille].f;
export const convergente = (m: Lentilles) => focale(m) > 0;

/** Distance OA′ (positive après la lentille, négative avant) ; null : image à l'infini. */
export function conjuguer(f: number, OA: number): number | null {
  return Math.abs(OA - f) < 1e-9 ? null : (f * OA) / (OA - f);
}
export interface Image {
  OA: number;
  /** Distance lentille-écran. */
  e: number;
  /** Position de l'image ; null à l'infini. */
  OAi: number | null;
  gamma: number | null;
  taille: number | null;
  reelle: boolean;
  /** Diamètre de la tache donnée par un point de l'objet sur l'écran. */
  flou: number;
  /** Hauteur de la figure reçue par l'écran. */
  surEcran: number;
  nette: boolean;
}
export function image(m: Lentilles): Image {
  const f = focale(m);
  const OA = m.xl - m.xo;
  const e = m.xe - m.xl;
  const OAi = conjuguer(f, OA);
  const gamma = OAi === null ? null : -OAi / OA;
  const flou = OAi === null ? DIAMETRE : DIAMETRE * Math.abs(1 - e / OAi);
  return { OA, e, OAi, gamma, taille: gamma === null ? null : AB * Math.abs(gamma), reelle: OAi !== null && OAi > 0, flou, surEcran: (AB * e) / OA, nette: OAi !== null && OAi > 0 && flou <= FLOU_NET };
}
/** Poste « Foyer » : diamètre de la tache donnée sur l'écran par le faisceau parallèle. */
export const tache = (m: Lentilles) => FAISCEAU * Math.abs(1 - (m.xe - m.xl) / focale(m));
export const auFoyer = (m: Lentilles) => tache(m) < 0.15;

/* ---------- Œil ---------- */
/**
 * `defaut` : excès (−) ou manque (+) de vergence de l'œil au repos, en δ ; `reserve` : accommodation
 * maximale, qui diminue avec l'âge.
 */
export const PATIENTS: Record<Patient, { nom: string; age: number; plainte: string; defaut: number; reserve: number; trouble: 'aucun' | 'myopie' | 'hypermetropie' | 'presbytie' }> = {
  temoin: { nom: 'Œil sans défaut', age: 14, plainte: 'Voit net de loin et de près.', defaut: 0, reserve: 10, trouble: 'aucun' },
  awa: { nom: 'Awa', age: 14, plainte: '« Du fond de la classe, je ne lis plus le tableau. »', defaut: -2, reserve: 10, trouble: 'myopie' },
  lamine: { nom: 'Lamine', age: 35, plainte: '« Lire me fatigue et me donne mal à la tête. »', defaut: 3, reserve: 5, trouble: 'hypermetropie' },
  marie: { nom: 'Tante Marie', age: 56, plainte: '« Je dois éloigner mon livre, mes bras sont trop courts ! »', defaut: 0, reserve: 1, trouble: 'presbytie' },
};
export const TROUBLES = { aucun: 'Aucun défaut', myopie: 'Myopie', hypermetropie: 'Hypermétropie', presbytie: 'Presbytie' } as const;
export type Trouble = keyof typeof TROUBLES;
/** Distance du tableau et du livre, en mètres, et vergence demandée en plus par un objet proche. */
export const DISTANCES = { loin: { nom: 'le tableau, à 5 m', demande: 0 }, pres: { nom: 'un livre, à 33 cm', demande: 3 } } as const;
export interface Vision {
  /** Effort d'accommodation demandé et fourni, en δ. */
  demande: number;
  effort: number;
  /** Défaut restant : négatif si l'image se forme avant la rétine, positif si elle se formerait après. */
  ecart: number;
  nette: boolean;
}
export function vision(patient: Patient, vue: Vue, verre: number): Vision {
  const p = PATIENTS[patient];
  const demande = DISTANCES[vue].demande + p.defaut - verre;
  const effort = borner(demande, 0, p.reserve);
  const ecart = demande - effort;
  return { demande, effort, ecart, nette: ecart === 0 };
}
/**
 * Verre à prescrire : pour voir net de loin sans effort (myopie, hypermétropie) ; pour un œil
 * presbyte, le verre le plus faible qui rend le livre net.
 */
export function prescription(patient: Patient): number {
  const p = PATIENTS[patient];
  if (p.trouble !== 'presbytie') return p.defaut;
  let v = 0;
  while (!vision(patient, 'pres', v).nette) v += 1;
  return v;
}

/* ---------- Gestes ---------- */
const ajouter = (m: Lentilles, ...c: string[]): Lentilles => ({ ...m, resolues: [...new Set([...m.resolues, ...c])] });
export const changerPoste = (m: Lentilles, poste: Poste): Lentilles => ({ ...lentillesDepart(poste), resolues: m.resolues });
export const changerLentille = (m: Lentilles, lentille: IdLentille): Lentilles => ({ ...m, lentille });
export const changerObjet = (m: Lentilles, objet: Lentilles['objet']): Lentilles => ({ ...m, objet });
/** Déplace un élément sur le rail ; l'ordre objet, lentille, écran est conservé. */
export function placer(m: Lentilles, quoi: 'xo' | 'xl' | 'xe', x: number): Lentilles {
  const v = demi(x);
  if (quoi === 'xo') return { ...m, xo: borner(v, 0, m.xl - 4) };
  if (quoi === 'xl') return { ...m, xl: borner(v, (m.poste === 'foyer' ? 20 : m.xo + 4), m.xe - 4) };
  return { ...m, xe: borner(v, m.xl + 4, RAIL) };
}
/** Regarder à travers la lentille : utile seulement quand l'objet est entre le foyer et la lentille. */
export const regarderDedans = (m: Lentilles): Lentilles => (convergente(m) && !image(m).reelle && image(m).OAi !== null ? ajouter(m, 'loupe') : m);
export const choisirPatient = (m: Lentilles, patient: Patient): Lentilles => ({ ...m, patient, verre: 0, vue: 'loin' });
export const regarder = (m: Lentilles, vue: Vue): Lentilles => ({ ...m, vue });
export const essayer = (m: Lentilles, verre: number): Lentilles => ({ ...m, verre: borner(Math.round(verre), -4, 4) });
export function prescrire(m: Lentilles, trouble: Trouble): Lentilles {
  const juste = trouble === PATIENTS[m.patient].trouble && m.verre === prescription(m.patient);
  return juste ? ajouter(m, m.patient) : m;
}
/** Vergence proposée pour la lentille mystère. */
export const proposer = (m: Lentilles, v: number): Lentilles => (Math.abs(v - vergence(LENTILLES.x.f)) <= 0.1 ? ajouter(m, 'mystere') : m);
