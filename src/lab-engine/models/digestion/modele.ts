/**
 * Digestion et absorption : trajet d'un repas et découpage des grosses molécules, digestion en tubes
 * (enzymes, température, acidité, bile), paroi de l'intestin grêle et passage des nutriments.
 */
export const VERSION_MODELE_DIGESTION = '1.0.0';
export type Poste = 'voyage' | 'tubes' | 'paroi';
const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ——— Voyage —————————————————————————————————————————————————————————————————————————————————————
export interface Etape { id: string; nom: string; duree: string; suc: string; action: string }
export const ETAPES: Etape[] = [
  { id: 'assiette', nom: 'Assiette', duree: 'avant le repas', suc: 'aucun', action: 'Le riz apporte de l’amidon, le poisson des protides, l’huile des lipides, les légumes des fibres et des vitamines.' },
  { id: 'bouche', nom: 'Bouche', duree: 'environ 1 min', suc: 'salive', action: 'Les dents broient. L’amylase de la salive coupe une partie de l’amidon cuit en maltose.' },
  { id: 'oesophage', nom: 'Œsophage', duree: 'environ 10 s', suc: 'aucun', action: 'La paroi se contracte et pousse le bol alimentaire vers l’estomac.' },
  { id: 'estomac', nom: 'Estomac', duree: '2 à 4 h', suc: 'suc gastrique', action: 'Brassage dans un suc acide. La pepsine coupe les protides en polypeptides.' },
  { id: 'grele', nom: 'Intestin grêle', duree: '3 à 5 h', suc: 'bile, suc pancréatique, suc intestinal', action: 'La bile disperse les graisses. Les enzymes finissent le travail : glucose, acides aminés, acides gras et glycérol passent dans le sang et la lymphe.' },
  { id: 'gros', nom: 'Gros intestin', duree: '12 à 24 h', suc: 'aucun', action: 'Il reste surtout les fibres. L’eau est récupérée.' },
  { id: 'rectum', nom: 'Rectum', duree: '', suc: 'aucun', action: 'Les restes non digérés sont rejetés par l’anus.' },
];
export type Famille = 'amidon' | 'protides' | 'lipides' | 'fibres' | 'vitamines';
export const FAMILLES: Record<Famille, { nom: string; petit: string }> = {
  amidon: { nom: 'amidon', petit: 'glucose' },
  protides: { nom: 'protides', petit: 'acides aminés' },
  lipides: { nom: 'lipides', petit: 'acides gras et glycérol' },
  fibres: { nom: 'fibres', petit: 'pas de changement' },
  vitamines: { nom: 'vitamines, eau et sels', petit: 'pas de changement' },
};
/** Part des liaisons coupées à la sortie de chaque étape (repas bien mâché). */
const COUPES: Record<'amidon' | 'protides' | 'lipides', number[]> = {
  amidon: [0, 0.4, 0.4, 0.4, 1, 1, 1],
  protides: [0, 0, 0, 0.4, 1, 1, 1],
  lipides: [0, 0, 0, 0, 1, 1, 1],
};
/** Avalé sans mâcher : les gros morceaux sont attaqués seulement en surface. */
export const SANS_MACHER = 0.6;
export const coupe = (f: Famille, etape: number, mache: boolean) => (f === 'fibres' || f === 'vitamines' ? 0 : COUPES[f][etape] * (mache ? 1 : SANS_MACHER));
/** Part de la famille encore dans le tube digestif : les petites molécules passent dans le sang à l'intestin grêle. */
export const presente = (f: Famille, etape: number, mache: boolean) => (etape < 5 || f === 'fibres' ? 1 : f === 'vitamines' ? 0.12 : 1 - coupe(f, etape, mache));

// ——— Tubes ——————————————————————————————————————————————————————————————————————————————————————
export type Aliment = 'amidon' | 'albumine' | 'huile';
export type Enzyme = 'aucune' | 'amylase' | 'pepsine' | 'lipase';
export type EtatEnzyme = 'fraiche' | 'bouillie' | 'congelee';
export type Temperature = 0 | 37 | 100;
export interface Tube { aliment: Aliment; enzyme: Enzyme; etat: EtatEnzyme; T: Temperature; acide: boolean; bile: boolean; entier: boolean; x: number }
export const NOM_ALIMENT: Record<Aliment, string> = { amidon: 'empois d’amidon', albumine: 'blanc d’œuf cuit', huile: 'huile et eau' };
export const NOM_ENZYME: Record<Enzyme, string> = { aucune: 'sans enzyme', amylase: 'amylase', pepsine: 'pepsine', lipase: 'lipase' };
export const NOM_ETAT: Record<EtatEnzyme, string> = { fraiche: '', bouillie: 'bouillie', congelee: 'congelée puis décongelée' };
const tube = (p: Partial<Tube> = {}): Tube => ({ aliment: 'amidon', enzyme: 'amylase', etat: 'fraiche', T: 37, acide: false, bile: false, entier: false, x: 0, ...p });
export type Serie = 'temperature' | 'specificite' | 'morceaux' | 'bile';
export const SERIES: Record<Serie, { nom: string; question: string; tubes: Tube[] }> = {
  temperature: { nom: 'Température', question: 'À quelle température l’amylase travaille-t-elle ?', tubes: [tube(), tube({ T: 100 }), tube({ T: 0 }), tube({ etat: 'congelee' }), tube({ etat: 'bouillie' })] },
  specificite: { nom: 'Spécificité', question: 'Une enzyme agit-elle sur tous les aliments ?', tubes: [tube({ aliment: 'albumine', enzyme: 'aucune', acide: true }), tube({ aliment: 'albumine', enzyme: 'pepsine', acide: true }), tube({ aliment: 'albumine', enzyme: 'amylase' }), tube({ enzyme: 'pepsine', acide: true }), tube()] },
  morceaux: { nom: 'Mastication', question: 'Pourquoi faut-il bien mâcher ?', tubes: [tube({ entier: true }), tube(), tube({ aliment: 'albumine', enzyme: 'pepsine', acide: true, entier: true }), tube({ aliment: 'albumine', enzyme: 'pepsine', acide: true })] },
  bile: { nom: 'Rôle de la bile', question: 'À quoi sert la bile, qui ne contient pas d’enzyme ?', tubes: [tube({ aliment: 'huile', enzyme: 'aucune' }), tube({ aliment: 'huile', enzyme: 'aucune', bile: true }), tube({ aliment: 'huile', enzyme: 'lipase' }), tube({ aliment: 'huile', enzyme: 'lipase', bile: true })] },
};
const CIBLE: Record<Enzyme, Aliment | null> = { aucune: null, amylase: 'amidon', pepsine: 'albumine', lipase: 'huile' };
/** Vitesse de digestion (par minute) : l'enzyme adaptée, pas détruite, à la bonne température et au bon milieu. */
export function vitesse(t: Tube): number {
  if (CIBLE[t.enzyme] !== t.aliment || t.etat === 'bouillie') return 0;
  const fT = { 0: 0.01, 37: 1, 100: 0 }[t.T];
  const milieu = t.enzyme === 'pepsine' ? (t.acide ? 1 : 0.02) : t.acide ? 0.02 : 1;
  return 0.075 * fT * milieu * (t.entier ? 0.18 : 1) * (t.aliment === 'huile' && !t.bile ? 0.12 : 1);
}
export const digerer = (t: Tube, min: number): Tube => ({ ...t, x: 1 - (1 - t.x) * Math.exp(-vitesse(t) * min) });
/** L'eau iodée bleuit tant qu'il reste de l'amidon ; la liqueur de Fehling chaude rougit avec le maltose et le glucose. */
export const iode = (t: Tube) => t.aliment === 'amidon' && t.x < 0.95;
export const fehling = (t: Tube) => t.aliment === 'amidon' && t.x > 0.08;
export const aspect = (t: Tube) =>
  t.aliment === 'albumine' ? (t.x > 0.9 ? 'limpide' : t.x > 0.3 ? 'moins trouble' : 'trouble')
    : t.aliment === 'huile' ? (t.x > 0.9 ? 'huile digérée' : t.bile ? 'gouttelettes très fines' : 'huile en surface')
      : t.x > 0.95 ? 'limpide' : 'légèrement trouble';
export const contenu = (t: Tube) => [NOM_ALIMENT[t.aliment] + (t.entier ? ' en gros morceau' : ''), t.enzyme !== 'aucune' && `${NOM_ENZYME[t.enzyme]}${t.etat !== 'fraiche' ? ` ${NOM_ETAT[t.etat]}` : ''}`, t.acide && 'acide', t.bile && 'bile', `${t.T} °C`].filter(Boolean).join(' + ').replace(/ \+ (\d+ °C)$/, ', $1');

// ——— Paroi ——————————————————————————————————————————————————————————————————————————————————————
export const NIVEAUX = [
  { id: 'lisse', nom: 'tube lisse', facteur: 1 },
  { id: 'plis', nom: 'grands plis', facteur: 3 },
  { id: 'villosites', nom: 'villosités', facteur: 10 },
  { id: 'microvillosites', nom: 'microvillosités', facteur: 20 },
] as const;
/** Tube de 2,8 m de long et de 3,8 cm de diamètre : surface lisse d'environ 0,33 m². */
export const S0 = 0.33;
export const surfaceA = (niveau: number) => NIVEAUX.slice(0, niveau + 1).reduce((s, n) => s * n.facteur, S0);
export const REPAS_MAX = 300;
/** Villosités aplaties : surface divisée par dix. */
export const surfaceUtile = (aplaties: boolean) => surfaceA(3) / (aplaties ? 10 : 1);
export const partAbsorbee = (aplaties: boolean) => 1 - Math.exp(-surfaceUtile(aplaties) / 55);
export type Nutriment = 'glucose' | 'aa' | 'graisses';
export const NUTRIMENTS: Record<Nutriment, { nom: string; base: number; hausse: number; pic: number; voie: string; couleur: string }> = {
  glucose: { nom: 'glucose', base: 0.9, hausse: 0.7, pic: 45, voie: 'sang', couleur: '#58a6ff' },
  aa: { nom: 'acides aminés', base: 0.5, hausse: 0.9, pic: 80, voie: 'sang', couleur: '#ff7a6b' },
  graisses: { nom: 'graisses', base: 1, hausse: 1, pic: 180, voie: 'lymphe, puis sang', couleur: '#ffd23c' },
};
const bosse = (t: number, pic: number) => (t <= 0 ? 0 : (t / pic) ** 1.6 * Math.exp(1.6 * (1 - t / pic)));
/** Concentration dans le sang (g/L), t minutes après le repas. */
export const concentration = (n: Nutriment, t: number, aplaties: boolean) => NUTRIMENTS[n].base + NUTRIMENTS[n].hausse * partAbsorbee(aplaties) * bosse(t, NUTRIMENTS[n].pic);

export interface Digestion {
  poste: Poste;
  etape: number;
  mache: boolean;
  suivie: Famille | null;
  parcours: number;
  serie: Serie;
  tubes: Tube[];
  minutes: number;
  marche: boolean;
  choisi: number;
  iode: boolean;
  fehling: boolean;
  faites: Serie[];
  niveau: number;
  aplaties: boolean;
  apres: number;
}
export const digestionDepart = (p: Partial<Digestion> = {}): Digestion => ({
  poste: 'voyage', etape: 0, mache: true, suivie: null, parcours: 0, serie: 'temperature', tubes: SERIES.temperature.tubes, minutes: 0, marche: false, choisi: 0,
  iode: false, fehling: false, faites: [], niveau: 0, aplaties: false, apres: 0, ...p,
});
export const allerEtape = (m: Digestion, e: number): Digestion => {
  const etape = borne(Math.round(e), 0, ETAPES.length - 1);
  return { ...m, etape, parcours: Math.max(m.parcours, etape) };
};
export const choisirSerie = (m: Digestion, serie: Serie): Digestion => ({ ...m, serie, tubes: SERIES[serie].tubes, minutes: 0, marche: false, iode: false, fehling: false, choisi: 0 });
export const DUREE = 60;
export const passerTubes = (m: Digestion, min: number): Digestion => {
  const d = Math.min(min, DUREE - m.minutes);
  if (d <= 0) return { ...m, marche: false };
  const minutes = m.minutes + d;
  return { ...m, minutes, tubes: m.tubes.map((t) => digerer(t, d)), marche: m.marche && minutes < DUREE };
};
/** Modifie le tube choisi : le tube repart de zéro, tous les tubes aussi (même durée pour comparer). */
export const modifierTube = (m: Digestion, p: Partial<Tube>): Digestion => ({ ...m, tubes: m.tubes.map((t, i) => ({ ...t, ...(i === m.choisi ? p : {}), x: 0 })), minutes: 0, marche: false, iode: false, fehling: false });
