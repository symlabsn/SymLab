/**
 * Modèle « la circulation du sang » (SVT 4e, L4).
 *
 * Révolution cardiaque en trois temps, trajet d'une goutte de sang en dix stations (double
 * circulation), échanges entre le sang et les organes, débits au repos et à l'effort. Valeurs
 * arrondies d'un adulte, limites dans la fiche.
 */
export const VERSION_MODELE_CIRCULATION = '1.0.0';
export type Poste = 'coeur' | 'circuit' | 'echanges' | 'effort';

// ——— Cœur ———————————————————————————————————————————————————————————————————————————————————————
export type Phase = 'libre' | 'oreillettes' | 'ventricules' | 'repos';
export const PHASES: Record<Phase, { nom: string; duree: number; texte: string }> = {
  libre: { nom: 'le cœur bat', duree: 0, texte: 'Le cœur bat, au ralenti pour bien voir.' },
  oreillettes: { nom: 'contraction des oreillettes', duree: 0.1, texte: 'Les oreillettes se contractent et finissent de remplir les ventricules. Les valvules entre oreillettes et ventricules sont ouvertes.' },
  ventricules: { nom: 'contraction des ventricules', duree: 0.3, texte: 'Les ventricules se contractent : le sang part dans les artères. Les valvules du haut se ferment, il ne revient pas en arrière.' },
  repos: { nom: 'repos général', duree: 0.4, texte: 'Tout le cœur est relâché : le sang arrive par les veines et remplit les cavités. Les valvules des artères sont fermées.' },
};
/** Moment du battement (0 à 1, 0 = début de la contraction des ventricules) où l'on fige la phase. */
export const FIGE: Record<Phase, number> = { libre: 0, oreillettes: 0.93, ventricules: 0.18, repos: 0.6 };
const bosse = (x: number, a: number, b: number, c: number, d: number) => { const s = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * (3 - 2 * v); }; return s((x - a) / (b - a)) * (1 - s((x - c) / (d - c))); };
/** Contraction (0 à 1) des ventricules et des oreillettes au moment p du battement. */
export const contractionV = (p: number) => bosse(p, 0, 0.12, 0.28, 0.42);
export const contractionO = (p: number) => bosse(p, 0.82, 0.92, 0.95, 1.02);
/** Ouverture (0 à 1) des valvules auriculo-ventriculaires et des valvules des artères. */
export const ouvertureAV = (p: number) => 1 - bosse(p, -0.01, 0.03, 0.38, 0.44);
export const ouvertureArt = (p: number) => bosse(p, 0.03, 0.08, 0.3, 0.36);

/** Parties du cœur à nommer. */
export const PARTIES: Record<string, { nom: string; texte: string }> = {
  od: { nom: 'oreillette droite', texte: 'elle reçoit le sang pauvre en dioxygène des veines caves' },
  vd: { nom: 'ventricule droit', texte: 'il envoie le sang vers les poumons ; sa paroi est mince' },
  og: { nom: 'oreillette gauche', texte: 'elle reçoit le sang riche en dioxygène des veines pulmonaires' },
  vg: { nom: 'ventricule gauche', texte: 'il envoie le sang vers tout le corps ; sa paroi est très épaisse' },
  cloison: { nom: 'cloison', texte: 'elle sépare les deux côtés : les deux sangs ne se mélangent pas' },
  aorte: { nom: 'artère aorte', texte: 'elle part du ventricule gauche vers tous les organes' },
  ap: { nom: 'artère pulmonaire', texte: 'elle part du ventricule droit vers les poumons' },
  vc: { nom: 'veine cave', texte: 'les deux veines caves ramènent le sang des organes à l’oreillette droite' },
  vp: { nom: 'veines pulmonaires', texte: 'elles ramènent le sang des poumons à l’oreillette gauche ; il y en a quatre' },
};

export type Effort = 'repos' | 'modere' | 'intense';
/** Battements par minute, sang envoyé dans l'aorte à chaque battement (mL). */
export const EFFORTS: Record<Effort, { nom: string; bpm: number; volume: number }> = {
  repos: { nom: 'au repos', bpm: 70, volume: 80 },
  modere: { nom: 'effort modéré', bpm: 120, volume: 110 },
  intense: { nom: 'effort intense', bpm: 180, volume: 120 },
};
/** Part du sang qui revient en arrière quand une valvule ferme mal. */
export const PART_FUITE = 0.3;
/** Débit (mL par minute). */
export const debit = (bpm: number, volume: number) => bpm * volume;

export type OrganeDebit = 'muscles' | 'cerveau' | 'coeur' | 'reins' | 'digestif' | 'peau' | 'autres';
export const NOM_ORGANE: Record<OrganeDebit, string> = { muscles: 'muscles', cerveau: 'cerveau', coeur: 'cœur', reins: 'reins', digestif: 'tube digestif', peau: 'peau', autres: 'os et autres' };
/** Répartition du débit entre les organes (mL par minute) : la somme est le débit total. */
export const REPARTITION: Record<Effort, Record<OrganeDebit, number>> = {
  repos: { muscles: 1000, cerveau: 750, coeur: 250, reins: 1100, digestif: 1400, peau: 400, autres: 700 },
  modere: { muscles: 8500, cerveau: 750, coeur: 750, reins: 600, digestif: 600, peau: 1600, autres: 400 },
  intense: { muscles: 17800, cerveau: 750, coeur: 1050, reins: 300, digestif: 300, peau: 1000, autres: 400 },
};
export const ORGANES = Object.keys(NOM_ORGANE) as OrganeDebit[];
/** Pouls compté pendant 15 secondes. */
export const pouls15 = (e: Effort) => Math.round(EFFORTS[e].bpm / 4);

// ——— Double circulation —————————————————————————————————————————————————————————————————————————
export type Organe = 'cerveau' | 'intestin' | 'muscle';
export const NOM_CIBLE: Record<Organe, string> = { cerveau: 'le cerveau', intestin: 'l’intestin', muscle: 'un muscle' };
export type Station = 'od' | 'vd' | 'ap' | 'poumons' | 'vp' | 'og' | 'vg' | 'aorte' | 'organe' | 'vc';
export const STATIONS: { id: Station; nom: string; riche: boolean; circuit: 'petite' | 'grande' }[] = [
  { id: 'od', nom: 'oreillette droite', riche: false, circuit: 'petite' },
  { id: 'vd', nom: 'ventricule droit', riche: false, circuit: 'petite' },
  { id: 'ap', nom: 'artère pulmonaire', riche: false, circuit: 'petite' },
  { id: 'poumons', nom: 'poumons', riche: true, circuit: 'petite' },
  { id: 'vp', nom: 'veine pulmonaire', riche: true, circuit: 'petite' },
  { id: 'og', nom: 'oreillette gauche', riche: true, circuit: 'grande' },
  { id: 'vg', nom: 'ventricule gauche', riche: true, circuit: 'grande' },
  { id: 'aorte', nom: 'artère aorte', riche: true, circuit: 'grande' },
  { id: 'organe', nom: 'organe', riche: false, circuit: 'grande' },
  { id: 'vc', nom: 'veine cave', riche: false, circuit: 'grande' },
];
export const rang = (s: Station) => STATIONS.findIndex((x) => x.id === s);

// ——— Échanges ———————————————————————————————————————————————————————————————————————————————————
export type Tissu = 'muscle-repos' | 'muscle-effort' | 'poumon' | 'intestin';
export type Teneur = { o2: number; co2: number; glucose: number };
/** Teneurs pour 100 mL de sang : O₂ et CO₂ en mL, glucose en mg, à l'entrée et à la sortie. */
export const TISSUS: Record<Tissu, { nom: string; entre: Teneur; sort: Teneur }> = {
  'muscle-repos': { nom: 'muscle au repos', entre: { o2: 20, co2: 48, glucose: 90 }, sort: { o2: 15, co2: 52, glucose: 85 } },
  'muscle-effort': { nom: 'muscle à l’effort', entre: { o2: 20, co2: 48, glucose: 90 }, sort: { o2: 5, co2: 62, glucose: 70 } },
  poumon: { nom: 'poumon', entre: { o2: 15, co2: 52, glucose: 85 }, sort: { o2: 20, co2: 48, glucose: 85 } },
  intestin: { nom: 'intestin après un repas', entre: { o2: 20, co2: 48, glucose: 90 }, sort: { o2: 16, co2: 51, glucose: 150 } },
};
export const TENEURS: Record<keyof Teneur, { nom: string; unite: string; couleur: string; max: number }> = {
  o2: { nom: 'dioxygène', unite: 'mL', couleur: '#ff5a4d', max: 25 },
  co2: { nom: 'dioxyde de carbone', unite: 'mL', couleur: '#9fb2cc', max: 75 },
  glucose: { nom: 'glucose', unite: 'mg', couleur: '#ffc23d', max: 160 },
};
/** Ce que le sang gagne (+) ou cède (−) à l'organe. */
export const echange = (t: Tissu): Teneur => { const x = TISSUS[t]; return { o2: x.sort.o2 - x.entre.o2, co2: x.sort.co2 - x.entre.co2, glucose: x.sort.glucose - x.entre.glucose }; };

export interface Circulation {
  poste: Poste;
  phase: Phase;
  phases: Phase[];
  /** Partie du cœur touchée, parties déjà nommées. */
  partie: string | null;
  parties: string[];
  fuite: boolean;
  etape: number;
  /** Stations franchies dans l'ordre depuis l'oreillette droite (10 = tour complet). */
  franchies: number;
  tours: number;
  organe: Organe;
  erreurs: number;
  tissu: Tissu;
  effort: Effort;
  comptes: Effort[];
}
export const circulationDepart = (p: Partial<Circulation> = {}): Circulation => ({
  poste: 'coeur', phase: 'libre', phases: [], partie: null, parties: [], fuite: false, etape: 0, franchies: 0, tours: 0, organe: 'cerveau', erreurs: 0, tissu: 'muscle-repos', effort: 'repos', comptes: [], ...p,
});
export const avancer = (m: Circulation): Circulation => ({ ...m, etape: (m.etape + 1) % 10, franchies: m.franchies + 1, tours: Math.floor((m.franchies + 1) / 10) });
/** Volume (mL) réellement envoyé dans l'aorte à chaque battement. */
export const volumeUtile = (m: Pick<Circulation, 'effort' | 'fuite'>) => EFFORTS[m.effort].volume * (m.fuite ? 1 - PART_FUITE : 1);
