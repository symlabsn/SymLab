/**
 * Le rein (SVT 3e, L6). Quatre postes : appareil urinaire et traceur, voyage dans un néphron, analyses de plasma et d'urine,
 * équilibre de l'eau et rein artificiel. Hypothèses et sources : docs/lab/modeles/epuration-rein.md. Contenu original SymLab.
 */
export const VERSION_REIN = '1.0.0';
export type Poste = 'appareil' | 'nephron' | 'analyse' | 'equilibre';
export type Organe = 'rein' | 'uretere' | 'vessie' | 'uretre';
export type Profil = 'sain' | 'diabete' | 'filtre';
export type Patient = 'awa' | 'modou' | 'khady' | 'ibrahima' | 'fatou';
export type Avis = 'sain' | 'diabete' | 'filtre' | 'insuffisance';
export type Reins = 'sains' | 'panne' | 'dialyse';

const borne = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

// ——— Appareil urinaire
export const TRAJET: Organe[] = ['rein', 'uretere', 'vessie', 'uretre'];
export const ORGANES: Record<string, { nom: string; dit: string }> = {
  rein: { nom: 'Rein', dit: 'il filtre le sang et fabrique l’urine' },
  uretere: { nom: 'Uretère', dit: 'il conduit l’urine du rein à la vessie' },
  vessie: { nom: 'Vessie', dit: 'elle garde l’urine avant qu’on aille aux toilettes' },
  uretre: { nom: 'Urètre', dit: 'il conduit l’urine de la vessie vers l’extérieur' },
  artere: { nom: 'Artère rénale', dit: 'elle apporte au rein du sang à filtrer' },
  veine: { nom: 'Veine rénale', dit: 'elle remporte le sang épuré' },
  cortex: { nom: 'Cortex', dit: 'partie externe du rein : c’est là que le sang est filtré' },
  pyramides: { nom: 'Pyramides', dit: 'partie interne du rein : les tubes y concentrent l’urine' },
  bassinet: { nom: 'Bassinet', dit: 'entonnoir qui recueille l’urine et l’envoie dans l’uretère' },
};
/** Minutes après l'injection : entrée dans le rein, dans le bassinet, dans la vessie ; fin du suivi. */
export const ETAPES_TRACEUR = { rein: 1, bassinet: 4, vessie: 7, fin: 15 };
export function traceur(t: number, calcul: boolean) {
  const k = (a: number, b: number) => borne((t - a) / (b - a), 0, 1);
  return { sang: t > 0 ? Math.exp(-t / 5) : 0, rein: k(0.2, ETAPES_TRACEUR.rein) * (0.35 + 0.65 * Math.exp(-Math.max(0, t - 3) / 6)), bassinet: k(2, ETAPES_TRACEUR.bassinet), uretere: k(3.5, ETAPES_TRACEUR.vessie), vessie: k(ETAPES_TRACEUR.vessie - 1, ETAPES_TRACEUR.fin) * (calcul ? 0.5 : 1) };
}

// ——— Néphron : 180 L filtrés par jour par les deux reins
export const FILTRE_JOUR = 180;
export const SANG_JOUR = 1728;
export const PLASMA = { sels: 7, uree: 0.3, glucose: 1, proteines: 75 };
export const PROFILS: Record<Profil, { nom: string; glucose: number; proteines: number; V: number }> = {
  sain: { nom: 'Personne en bonne santé', glucose: 1, proteines: 0, V: 1.5 },
  diabete: { nom: 'Personne diabétique', glucose: 2.5, proteines: 0, V: 3.5 },
  filtre: { nom: 'Filtre abîmé', glucose: 1, proteines: 6, V: 1.5 },
};
/** Glucose que les tubes peuvent reprendre en un jour (g) : tout, jusqu'à 1,8 g/L dans le plasma. */
export const REPRISE_MAX = 324;
/** Fin du premier tube, de l'anse, du tube suivant, du canal collecteur. */
export const REPERES = { capsule: 0, tube: 0.35, anse: 0.65, distal: 0.8, fin: 1 };
const interpole = (pts: [number, number][], s: number) => { const x = borne(s, 0, 1); for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [[a, u], [b, v]] = [pts[i - 1], pts[i]]; return u + ((v - u) * (x - a)) / (b - a); } return pts[pts.length - 1][1]; };
/** Contenu du tube à la position s (0 : capsule, 1 : sortie), en litres et en grammes par jour. */
export function tube(profil: Profil, s: number) {
  const p = PROFILS[profil];
  const V = interpole([[0, FILTRE_JOUR], [0.35, 60], [0.65, 36], [0.8, 18], [1, p.V]], s);
  const glucose = Math.max(0, FILTRE_JOUR * p.glucose - REPRISE_MAX * borne(s / 0.35, 0, 1));
  const uree = interpole([[0, 54], [0.35, 30], [1, 30]], s);
  const sels = interpole([[0, 1260], [0.35, 420], [0.65, 150], [0.8, 63], [1, 15]], s);
  return { V, glucose, uree, sels, proteines: p.proteines, cGlucose: glucose / V, cUree: uree / V, cSels: sels / V, cProteines: p.proteines / V };
}
export const lieu = (s: number) => (s < 0.03 ? 'la capsule' : s < 0.35 ? 'le premier tube' : s < 0.65 ? 'l’anse en U' : s < 0.8 ? 'le deuxième tube' : 'le canal collecteur');

// ——— Analyses (g/L)
export const PATIENTS: Record<Patient, { nom: string; dit: string; avis: Avis; plasma: [number, number, number]; urine: [number, number, number]; V: number }> = {
  awa: { nom: 'Awa', dit: 'visite de rentrée, à jeun', avis: 'sain', plasma: [1, 75, 0.3], urine: [0, 0, 20], V: 1.5 },
  modou: { nom: 'Modou', dit: 'soif permanente, urine abondante', avis: 'diabete', plasma: [2.5, 75, 0.3], urine: [36, 0, 8.6], V: 3.5 },
  khady: { nom: 'Khady', dit: 'chevilles gonflées, urine mousseuse', avis: 'filtre', plasma: [0.9, 58, 0.3], urine: [0, 4, 20], V: 1.5 },
  ibrahima: { nom: 'Ibrahima', dit: 'grande fatigue, perte d’appétit', avis: 'insuffisance', plasma: [1, 72, 2], urine: [0, 0.2, 12], V: 2.5 },
  fatou: { nom: 'Fatou', dit: 'une heure après un repas très sucré', avis: 'sain', plasma: [1.5, 75, 0.3], urine: [0, 0, 20], V: 1.5 },
};
export const AVIS: Record<Avis, { nom: string; dit: string }> = {
  sain: { nom: 'Reins en bonne santé', dit: 'Pas de glucose ni de protéines dans l’urine, peu d’urée dans le plasma.' },
  diabete: { nom: 'Diabète', dit: 'Trop de glucose dans le plasma : les tubes ne peuvent pas tout reprendre, il en reste dans l’urine.' },
  filtre: { nom: 'Filtre du rein abîmé', dit: 'Des protéines sont dans l’urine : le filtre laisse passer de trop grosses molécules.' },
  insuffisance: { nom: 'Rein qui n’épure plus assez', dit: 'L’urée s’accumule dans le plasma : le rein ne l’élimine plus assez.' },
};

// ——— Équilibre de l'eau, adulte de 70 kg
export const EAU_CORPS = 42;
export const UREE_JOUR = 30;
export const EAU_ALIMENTS = 1.3;
export const AUTRES_PERTES = 0.9;
export const URINE_MIN = 0.7;
export const SEANCES = [2, 4, 6];
export function ureeSang(reins: Reins, j: number): number {
  if (reins === 'sains') return PLASMA.uree;
  let u = PLASMA.uree; let t = 0;
  if (reins === 'dialyse') for (const s of SEANCES) if (j >= s) { u = (u + ((s - t) * UREE_JOUR) / EAU_CORPS) * 0.35; t = s; }
  return u + ((j - t) * UREE_JOUR) / EAU_CORPS;
}
export function bilanEau(m: Pick<Reinal, 'boisson' | 'sueur' | 'reins' | 'jours'>) {
  const reste = m.boisson + EAU_ALIMENTS - AUTRES_PERTES - m.sueur;
  const urine = m.reins === 'sains' ? Math.max(URINE_MIN, reste) : 0;
  const parJour = reste - urine;
  const depuis = m.reins === 'dialyse' ? m.jours - (SEANCES.filter((s) => s <= m.jours).at(-1) ?? 0) : m.jours;
  const eau = EAU_CORPS + (m.reins === 'dialyse' && parJour > 0 ? parJour * depuis : parJour * m.jours);
  return { reste, urine, parJour, eau, uree: ureeSang(m.reins, m.jours), cUree: urine > 0 ? UREE_JOUR / urine : 0 };
}
/** Couleur de l'urine : de 0 (très claire) à 1 (très foncée) selon la concentration en urée. */
export const teinteUrine = (cUree: number) => borne((cUree - 5) / 38, 0, 1);

export interface Reinal {
  poste: Poste;
  /** Minutes depuis l'injection du traceur ; −1 : pas encore injecté. */
  t: number;
  calcul: boolean;
  organe: string;
  trajet: Organe[];
  trajetVu: boolean;
  profil: Profil;
  s: number;
  patient: Patient;
  bandelettes: Patient[];
  dosages: Patient[];
  avis: Partial<Record<Patient, Avis>>;
  propose: Avis;
  rates: number;
  boisson: number;
  sueur: number;
  reins: Reins;
  jours: number;
  marche: boolean;
  geste: string;
  n: number;
  refus: string;
}
export const reinDepart = (poste: Poste = 'appareil', p: Partial<Reinal> = {}): Reinal => ({ poste, t: -1, calcul: false, organe: '', trajet: [], trajetVu: false, profil: 'sain', s: 0, patient: 'awa', bandelettes: [], dosages: [], avis: {}, propose: 'sain', rates: 0, boisson: 1.5, sueur: 0.4, reins: 'sains', jours: 0, marche: false, geste: '', n: 0, refus: '', ...p });
const faire = (m: Reinal, geste: string, p: Partial<Reinal> = {}): Reinal => ({ ...m, refus: '', geste, n: m.n + 1, ...p });
const refuser = (m: Reinal, refus: string): Reinal => ({ ...m, refus, geste: 'refus', n: m.n + 1, marche: false });

export const changerPoste = (m: Reinal, poste: Poste): Reinal => (poste === m.poste ? m : { ...m, poste, marche: false, refus: '', geste: '', n: m.n + 1 });
export const montrer = (m: Reinal, organe: string): Reinal => (ORGANES[organe] ? faire(m, 'montrer', { organe }) : m);
export const injecter = (m: Reinal): Reinal => (m.t >= 0 && m.t < ETAPES_TRACEUR.fin ? faire(m, m.marche ? 'pause' : 'suivre', { marche: !m.marche }) : faire(m, 'injecter', { t: 0, marche: true, organe: '' }));
export const placerMinute = (m: Reinal, t: number): Reinal => faire(m, 'placer', { t: borne(t, 0, ETAPES_TRACEUR.fin), marche: false, organe: '' });
export const bloquer = (m: Reinal): Reinal => faire(m, m.calcul ? 'debloquer' : 'bloquer', { calcul: !m.calcul, t: -1, marche: false, organe: '' });
export const trajetJuste = (m: Reinal) => m.trajetVu && TRAJET.every((o, i) => m.trajet[i] === o);
export function ajouter(m: Reinal, o: Organe): Reinal {
  if (m.trajet.includes(o)) return faire(m, 'retirer', { trajet: m.trajet.filter((x) => x !== o), trajetVu: false });
  return faire(m, 'ajouter', { trajet: [...m.trajet, o], trajetVu: false, organe: '' });
}
export function verifierTrajet(m: Reinal): Reinal {
  if (m.trajet.length < TRAJET.length) return refuser(m, 'Range d’abord les quatre organes, dans l’ordre où passe l’urine.');
  return faire(m, 'verifier', { trajetVu: true, organe: '' });
}
export const choisirProfil = (m: Reinal, profil: Profil): Reinal => faire(m, 'profil', { profil });
export const avancerSonde = (m: Reinal, s: number): Reinal => faire(m, 'sonde', { s: borne(s, 0, 1), marche: false });
export const suivreSonde = (m: Reinal): Reinal => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'voyage', { marche: true, s: m.s >= 1 ? 0 : m.s }));
export const choisirPatient = (m: Reinal, patient: Patient): Reinal => faire(m, 'patient', { patient, propose: m.avis[patient] ?? 'sain' });
export const tremper = (m: Reinal): Reinal => (m.bandelettes.includes(m.patient) ? refuser(m, 'La bandelette de ce patient est déjà lue.') : faire(m, 'tremper', { bandelettes: [...m.bandelettes, m.patient] }));
export const doser = (m: Reinal): Reinal => (m.dosages.includes(m.patient) ? refuser(m, 'Les dosages de ce patient sont déjà affichés.') : faire(m, 'doser', { dosages: [...m.dosages, m.patient] }));
export const proposer = (m: Reinal, propose: Avis): Reinal => faire(m, 'proposer', { propose });
export const avisJuste = (m: Reinal, p: Patient) => m.avis[p] === PATIENTS[p].avis;
export function conclure(m: Reinal): Reinal {
  if (!m.dosages.includes(m.patient)) return refuser(m, 'Fais d’abord les dosages : on ne conclut pas sans mesure.');
  const juste = m.propose === PATIENTS[m.patient].avis;
  return faire(m, 'conclure', { avis: { ...m.avis, [m.patient]: m.propose }, rates: m.rates + (juste ? 0 : 1) });
}
export const reglerEau = (m: Reinal, p: Partial<Pick<Reinal, 'boisson' | 'sueur'>>): Reinal => faire(m, 'eau', { boisson: borne(p.boisson ?? m.boisson, 0.5, 6), sueur: borne(p.sueur ?? m.sueur, 0.2, 4) });
export const changerReins = (m: Reinal, reins: Reins): Reinal => faire(m, 'reins', { reins, jours: 0, marche: false });
export const placerJour = (m: Reinal, j: number): Reinal => faire(m, 'jour', { jours: borne(j, 0, 7), marche: false });
export const passerJours = (m: Reinal): Reinal => (m.marche ? faire(m, 'pause', { marche: false }) : faire(m, 'jours', { marche: true, jours: m.jours >= 7 ? 0 : m.jours }));
export function tic(m: Reinal, dt: number): Reinal {
  if (!m.marche) return m;
  if (m.poste === 'appareil') { const t = Math.min(ETAPES_TRACEUR.fin, Math.max(0, m.t) + dt * 1.1); return { ...m, t, marche: t < ETAPES_TRACEUR.fin, refus: '' }; }
  if (m.poste === 'nephron') { const s = Math.min(1, m.s + dt / 16); return { ...m, s, marche: s < 1, refus: '' }; }
  if (m.poste === 'equilibre') { const jours = Math.min(7, m.jours + dt * 0.6); return { ...m, jours, marche: jours < 7, refus: '' }; }
  return { ...m, marche: false };
}
