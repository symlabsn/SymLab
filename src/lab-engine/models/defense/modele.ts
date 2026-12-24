/**
 * Système immunitaire (SVT 3e, L8). Quatre postes : les organes de défense dans un corps transparent et le voyage des
 * globules blancs, le comptage des globules blancs de quatre patients, les greffes chez la souris, un ganglion pendant une
 * angine. Hypothèses et sources : docs/lab/modeles/systeme-immunitaire.md. Contenu original SymLab.
 */
export const VERSION_DEFENSE = '1.0.0';
export type Poste = 'corps' | 'comptage' | 'greffe' | 'ganglion';
const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Organes
export type Organe = 'moelle' | 'thymus' | 'amygdales' | 'ganglions' | 'rate';
export type Famille = 'primaire' | 'secondaire';
export const ORGANES: Record<Organe, { nom: string; famille: Famille; dit: string }> = {
  moelle: { nom: 'Moelle rouge des os', famille: 'primaire', dit: 'elle fabrique tous les globules blancs, et les lymphocytes B y deviennent actifs' },
  thymus: { nom: 'Thymus', famille: 'primaire', dit: 'derrière l’os de la poitrine : les lymphocytes T y deviennent actifs' },
  amygdales: { nom: 'Amygdales', famille: 'secondaire', dit: 'au fond de la gorge, elles arrêtent les microbes de l’air et des aliments' },
  ganglions: { nom: 'Ganglions lymphatiques', famille: 'secondaire', dit: 'au cou, aux aisselles, à l’aine : ils filtrent la lymphe et retiennent les microbes' },
  rate: { nom: 'Rate', famille: 'secondaire', dit: 'à gauche, sous les côtes : elle filtre le sang' },
};
export const LISTE_ORGANES: Organe[] = ['rate', 'moelle', 'ganglions', 'thymus', 'amygdales'];
export type Voyageur = 'B' | 'T' | 'phagocyte';
export type Lieu = 'moelle' | 'sang' | 'thymus' | 'ganglion' | 'tissu';
/** Étapes du voyage de chaque globule blanc : lieu, début et fin (0 à 1). */
export const VOYAGES: Record<Voyageur, { nom: string; etapes: [Lieu, number, number][] }> = {
  B: { nom: 'lymphocyte B', etapes: [['moelle', 0, 0.4], ['sang', 0.4, 0.7], ['ganglion', 0.7, 1]] },
  T: { nom: 'lymphocyte T', etapes: [['moelle', 0, 0.18], ['sang', 0.18, 0.36], ['thymus', 0.36, 0.62], ['sang', 0.62, 0.8], ['ganglion', 0.8, 1]] },
  phagocyte: { nom: 'phagocyte', etapes: [['moelle', 0, 0.35], ['sang', 0.35, 0.72], ['tissu', 0.72, 1]] },
};
export const lieuDe = (v: Voyageur, u: number): Lieu => (VOYAGES[v].etapes.find(([, , b]) => u <= b + 1e-9) ?? VOYAGES[v].etapes.at(-1)!)[0];

// ——— Comptage : dix cases de 0,001 mm³ chacune, donc une cellule vue = 100 cellules par mm³
export type Patient = 'aida' | 'cheikh' | 'ndeye' | 'pape';
export type Bilan = 'normal' | 'bacterie' | 'virus' | 'moelle';
export const FACTEUR = 100;
export const NORMES = { lymphocytes: [1500, 4000], phagocytes: [2000, 7500], total: [4000, 10000] } as const;
/** Nombre de lymphocytes et de phagocytes vus dans chacune des dix cases. */
export const PATIENTS: Record<Patient, { nom: string; signes: string; bilan: Bilan; cases: [number, number][] }> = {
  aida: { nom: 'Aïda', signes: 'aucun signe, visite de contrôle', bilan: 'normal', cases: [[2, 5], [1, 6], [3, 4], [2, 5], [1, 5], [2, 6], [2, 4], [3, 5], [1, 6], [2, 5]] },
  cheikh: { nom: 'Cheikh', signes: 'angine, ganglions du cou gonflés', bilan: 'bacterie', cases: [[2, 12], [3, 14], [2, 13], [1, 15], [2, 12], [3, 13], [2, 14], [2, 12], [1, 13], [3, 14]] },
  ndeye: { nom: 'Ndèye', signes: 'fièvre, grande fatigue depuis dix jours', bilan: 'virus', cases: [[9, 4], [10, 4], [11, 5], [9, 3], [10, 4], [10, 5], [9, 4], [11, 4], [10, 5], [9, 4]] },
  pape: { nom: 'Pape', signes: 'infections qui reviennent sans cesse', bilan: 'moelle', cases: [[1, 1], [0, 1], [1, 0], [0, 2], [1, 1], [0, 0], [1, 1], [0, 1], [0, 1], [0, 0]] },
};
export const LISTE_PATIENTS: Patient[] = ['aida', 'cheikh', 'ndeye', 'pape'];
export const NOM_BILAN: Record<Bilan, string> = {
  normal: 'nombre normal de globules blancs',
  bacterie: 'trop de phagocytes : infection par une bactérie',
  virus: 'trop de lymphocytes : infection par un virus',
  moelle: 'trop peu de globules blancs : la moelle rouge n’en fabrique plus assez',
};
export function comptes(p: Patient) {
  const c = PATIENTS[p].cases;
  const [l, ph] = [c.reduce((s, x) => s + x[0], 0), c.reduce((s, x) => s + x[1], 0)];
  return { lymphocytes: l * FACTEUR, phagocytes: ph * FACTEUR, total: (l + ph) * FACTEUR };
}

// ——— Greffe chez la souris : valeurs en % d'une souris normale, temps en jours
export const DUREE_GREFFE = 40;
export interface Lot { rayons: boolean; moelle: boolean; thymus: boolean }
export interface Sang { phagocytes: number; B: number; T: number }
/** Reprise après une greffe : rien avant `debut`, puis montée douce jusqu'à 100 % au jour `fin`. */
const reprise = (j: number, debut: number, fin: number) => { const x = borne((j - debut) / (fin - debut), 0, 1); return x * x * (3 - 2 * x); };
export function sang(l: Lot, j: number): Sang {
  const t0 = l.thymus ? 1 : 0.04;
  if (!l.rayons) return { phagocytes: 100, B: 100, T: 100 * t0 };
  const chute = (demi: number) => 0.01 + 0.99 * Math.pow(0.5, j / demi);
  const [p, b, t] = [chute(1.5), chute(1), chute(1.2)];
  if (!l.moelle) return { phagocytes: 100 * p, B: 100 * b, T: 100 * t * t0 };
  return { phagocytes: 100 * Math.max(p, reprise(j, 7, 20)), B: 100 * Math.max(b, reprise(j, 10, 30)), T: 100 * t0 * Math.max(t, reprise(j, 14, 36)) };
}
/** Cellules vivantes dans la moelle rouge (0 à 1). */
export const moelleVive = (l: Lot, j: number) => (!l.rayons ? 1 : Math.max(Math.pow(0.5, j / 0.7), l.moelle ? 0.08 + 0.92 * reprise(j, 1, 18) : 0.02));
export type Defense = 'bonne' | 'partielle' | 'nulle';
/** Réponse à un microbe : phagocytes, et anticorps (lymphocytes B aidés par les lymphocytes T). */
export function reponse(s: Sang) {
  const phago = s.phagocytes >= 50;
  const anticorps = s.B >= 50 && s.T >= 50;
  return { phago, anticorps, defense: (phago && anticorps ? 'bonne' : phago || anticorps ? 'partielle' : 'nulle') as Defense };
}
export const cleLot = (l: Lot) => `${l.rayons ? 'R' : '-'}${l.moelle ? 'M' : '-'}${l.thymus ? 'T' : '-'}`;

// ——— Ganglion pendant une angine : temps en jours
export const DUREE_GANGLION = 14;
export const DIAMETRE_REPOS = 0.8;
const cloche = (t: number, a: number, m: number, b: number) => (t <= a || t >= b ? 0 : t < m ? 0.5 - 0.5 * Math.cos((Math.PI * (t - a)) / (m - a)) : 0.5 + 0.5 * Math.cos((Math.PI * (t - m)) / (b - m)));
export function ganglion(malade: boolean, t: number) {
  if (!malade) return { microbes: 0, macrophages: 0.15, lymphocytes: 0, anticorps: 0, diametre: DIAMETRE_REPOS };
  const microbes = cloche(t, 0, 3, 9);
  const macrophages = 0.15 + 0.85 * cloche(t, 0.3, 3.5, 11);
  const lymphocytes = cloche(t, 1.5, 7, 20);
  const anticorps = cloche(t, 4, 9, 26);
  // Le ganglion gonfle surtout parce que les lymphocytes s'y multiplient.
  return { microbes, macrophages, lymphocytes, anticorps, diametre: DIAMETRE_REPOS + 1.7 * lymphocytes + 0.15 * macrophages - 0.0225 };
}
export type Partie = 'arrivee' | 'capsule' | 'macrophages' | 'follicules' | 'zoneT' | 'sortie';
export const PARTIES: Record<Partie, { nom: string; dit: string }> = {
  arrivee: { nom: 'Vaisseaux qui arrivent', dit: 'ils apportent la lymphe venue de la gorge, avec des microbes' },
  capsule: { nom: 'Capsule', dit: 'l’enveloppe solide du ganglion' },
  macrophages: { nom: 'Macrophages', dit: 'ces gros phagocytes retiennent les microbes et préviennent les lymphocytes' },
  follicules: { nom: 'Zone des lymphocytes B', dit: 'ils s’y multiplient, puis fabriquent des anticorps' },
  zoneT: { nom: 'Zone des lymphocytes T', dit: 'ils aident les autres cellules et détruisent les cellules infectées' },
  sortie: { nom: 'Vaisseau qui sort', dit: 'il emporte la lymphe nettoyée, des lymphocytes et des anticorps vers le sang' },
};

export interface Systeme {
  poste: Poste;
  organe: Organe | '';
  /** Famille donnée à chaque organe par l'élève. */
  tri: Partial<Record<Organe, Famille>>;
  triVu: boolean;
  voyageur: Voyageur;
  u: number;
  voyages: Voyageur[];
  patient: Patient;
  /** Comptage de la première case par l'élève. */
  l: number;
  p: number;
  /** Cases comptées : 0, 1 (par l'élève), puis jusqu'à 10 (par l'automate). */
  cases: number;
  bilans: Partial<Record<Patient, Bilan>>;
  rates: number;
  lot: Lot;
  j: number;
  teste: boolean;
  malade: boolean;
  t: number;
  partie: Partie | '';
  mesuresG: number[];
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
export const systemeDepart = (poste: Poste = 'corps', x: Partial<Systeme> = {}): Systeme => ({
  poste, organe: '', tri: {}, triVu: false, voyageur: 'T', u: 0, voyages: [], patient: 'aida', l: 0, p: 0, cases: 0, bilans: {}, rates: 0,
  lot: { rayons: false, moelle: false, thymus: true }, j: 0, teste: false, malade: true, t: 0, partie: '', mesuresG: [], marche: false, geste: '', n: 0, refus: '', ...x,
});
const faire = (m: Systeme, geste: string, x: Partial<Systeme> = {}): Systeme => ({ ...m, refus: '', geste, n: m.n + 1, ...x });
const refuser = (m: Systeme, refus: string): Systeme => ({ ...m, refus, geste: 'refus', n: m.n + 1, marche: false });
export const changerPoste = (m: Systeme, poste: Poste): Systeme => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', n: m.n + 1 });

// Corps
export const montrer = (m: Systeme, organe: Organe): Systeme => faire(m, 'montrer', { organe });
export const trier = (m: Systeme, o: Organe, f: Famille): Systeme => faire(m, 'trier', { tri: { ...m.tri, [o]: f }, triVu: false, organe: o });
export const triJuste = (m: Systeme) => m.triVu && LISTE_ORGANES.every((o) => m.tri[o] === ORGANES[o].famille);
export function verifierTri(m: Systeme): Systeme {
  if (LISTE_ORGANES.some((o) => !m.tri[o])) return refuser(m, 'Donne d’abord un rôle aux cinq organes.');
  return faire(m, 'verifier', { triVu: true });
}
export const choisirVoyageur = (m: Systeme, voyageur: Voyageur): Systeme => faire(m, 'voyageur', { voyageur, u: 0, marche: false });
export const voyager = (m: Systeme): Systeme => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'voyager', { marche: true, u: m.u >= 1 ? 0 : m.u }));
const arrive = (m: Systeme, u: number): Partial<Systeme> => ({ u, ...(u >= 1 && !m.voyages.includes(m.voyageur) ? { voyages: [...m.voyages, m.voyageur] } : {}) });
export const placerVoyage = (m: Systeme, u: number): Systeme => faire(m, 'placer', { ...arrive(m, borne(u, 0, 1)), marche: false });

// Comptage
export const choisirPatient = (m: Systeme, patient: Patient): Systeme => faire(m, 'patient', { patient, l: 0, p: 0, cases: 0, marche: false });
export const reglerCompte = (m: Systeme, x: Partial<Pick<Systeme, 'l' | 'p'>>): Systeme => (m.cases > 0 ? refuser(m, 'La première case est déjà comptée.') : faire(m, 'compte', { l: borne(Math.round(x.l ?? m.l), 0, 20), p: borne(Math.round(x.p ?? m.p), 0, 20) }));
export function verifierCompte(m: Systeme): Systeme {
  if (m.cases > 0) return refuser(m, 'La première case est déjà comptée.');
  const [l, p] = PATIENTS[m.patient].cases[0];
  if (m.l === l && m.p === p) return faire(m, 'compter', { cases: 1, marche: true });
  if (m.l + m.p === l + p) return refuser(m, 'Le total est bon, mais tu confonds les deux sortes. Lymphocyte : un gros noyau rond. Phagocyte : un noyau en plusieurs morceaux ou en haricot.');
  return refuser(m, `Recompte la case encadrée : tu as noté ${m.l + m.p} globule${m.l + m.p > 1 ? 's' : ''} blanc${m.l + m.p > 1 ? 's' : ''}.`);
}
export function conclure(m: Systeme, b: Bilan): Systeme {
  if (m.cases < 10) return refuser(m, 'Attends que les dix cases soient comptées.');
  return faire(m, 'conclure', { bilans: { ...m.bilans, [m.patient]: b }, rates: m.rates + (b === PATIENTS[m.patient].bilan ? 0 : 1) });
}
export const bilansJustes = (m: Systeme) => LISTE_PATIENTS.filter((p) => m.bilans[p] === PATIENTS[p].bilan);

// Greffe
export const reglerLot = (m: Systeme, x: Partial<Lot>): Systeme => {
  const lot = { ...m.lot, ...x };
  if (!lot.rayons && x.moelle) return refuser(m, 'La greffe sert à remplacer une moelle détruite. Traite d’abord la souris par les rayons.');
  if (!lot.rayons) lot.moelle = false;
  return faire(m, x.moelle ? 'greffer' : 'lot', { lot, j: 0, teste: false, marche: false });
};
export const suivreLot = (m: Systeme): Systeme => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'suivre', { marche: true, ...(m.j >= DUREE_GREFFE ? { j: 0, teste: false } : {}) }));
export const placerJour = (m: Systeme, j: number): Systeme => faire(m, 'jour', { j: borne(Math.round(j), 0, DUREE_GREFFE), teste: false, marche: false });
export const tester = (m: Systeme): Systeme => (m.teste ? refuser(m, 'La souris a déjà reçu le microbe affaibli. Change de jour ou de lot.') : faire(m, 'tester', { teste: true, marche: false }));

// Ganglion
export const choisirGorge = (m: Systeme, malade: boolean): Systeme => faire(m, 'gorge', { malade, t: 0, mesuresG: [], marche: false });
export const suivreGanglion = (m: Systeme): Systeme => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'suivre', { marche: true, t: m.t >= DUREE_GANGLION ? 0 : m.t }));
export const placerTemps = (m: Systeme, t: number): Systeme => faire(m, 'temps', { t: borne(Math.round(t * 10) / 10, 0, DUREE_GANGLION), marche: false });
export const montrerPartie = (m: Systeme, partie: Partie): Systeme => faire(m, 'partie', { partie });
export function mesurerGanglion(m: Systeme): Systeme {
  const t = Math.round(m.t);
  if (m.mesuresG.includes(t)) return refuser(m, 'Ce jour est déjà mesuré. Avance le temps.');
  return faire(m, 'mesurer', { t, mesuresG: [...m.mesuresG, t].sort((a, b) => a - b), marche: false });
}

export function tic(m: Systeme, dt: number): Systeme {
  if (!m.marche) return m;
  if (m.poste === 'corps') { const u = Math.min(1, m.u + dt / 13); return { ...m, ...arrive(m, u), marche: u < 1, refus: '' }; }
  if (m.poste === 'comptage') { const c = Math.min(10, m.cases + dt * 2.4); return { ...m, cases: c, marche: c < 10, refus: '' }; }
  if (m.poste === 'greffe') { const j = Math.min(DUREE_GREFFE, m.j + dt * 3.2); return { ...m, j, marche: j < DUREE_GREFFE, refus: '' }; }
  const t = Math.min(DUREE_GANGLION, m.t + dt * 0.9);
  return { ...m, t, marche: t < DUREE_GANGLION, refus: '' };
}
