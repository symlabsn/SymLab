/**
 * Modèle « pression artérielle et maladies du cœur et des vaisseaux » (SVT 4e, L5).
 *
 * Mesure au brassard : le bruit s'entend quand la pression du brassard est comprise entre la
 * minimale et la maximale. Rétrécissement d'une artère selon l'âge et les habitudes : loi
 * simplifiée, pour comparer, pas pour prédire. Pressions en centimètres de mercure (cmHg).
 */
export const VERSION_MODELE_TENSION = '1.0.0';
export type Poste = 'mesure' | 'vaisseaux' | 'habitudes' | 'dossiers';

// ——— Mesure —————————————————————————————————————————————————————————————————————————————————————
export type Personne = 'eleve' | 'adulte' | 'agee';
export const PERSONNES: Record<Personne, { nom: string; max: number; min: number; bpm: number }> = {
  eleve: { nom: 'élève de 14 ans', max: 11, min: 7, bpm: 78 },
  adulte: { nom: 'adulte de 35 ans', max: 12, min: 8, bpm: 70 },
  agee: { nom: 'personne de 62 ans', max: 17, min: 10, bpm: 74 },
};
export type Situation = 'repos' | 'couche' | 'emotion' | 'course';
/** Variations normales de la tension : elles disparaissent après quelques minutes de repos. */
export const SITUATIONS: Record<Situation, { nom: string; max: number; min: number; bpm: number }> = {
  repos: { nom: 'assis, au repos', max: 0, min: 0, bpm: 0 },
  couche: { nom: 'endormi', max: -1.5, min: -1, bpm: -12 },
  emotion: { nom: 'juste après une émotion', max: 2, min: 1, bpm: 25 },
  course: { nom: 'juste après une course', max: 4, min: 0.5, bpm: 60 },
};
export const PRESSION_MAX = 24;
export const vraie = (p: Personne, s: Situation) => ({ max: PERSONNES[p].max + SITUATIONS[s].max, min: PERSONNES[p].min + SITUATIONS[s].min, bpm: PERSONNES[p].bpm + SITUATIONS[s].bpm });
/** Pression dans l'artère au moment u (0 à 1) du battement. */
export const pressionArtere = (max: number, min: number, u: number) => { const f = u < 0.18 ? Math.sin((u / 0.18) * (Math.PI / 2)) : Math.exp(-(u - 0.18) * 3.4) * (1 + (u > 0.42 && u < 0.52 ? 0.08 * Math.sin(((u - 0.42) / 0.1) * Math.PI) : 0)); return min + (max - min) * f; };
export type Son = 'aucun' | 'bat';
export const TOLERANCE = 0.6;
export type Avis = 'basse' | 'normale' | 'élevée';
/** Repères d'un adulte au repos : 14/9 et plus, tension élevée ; moins de 10, tension basse. */
export const avisTension = (max: number, min: number): Avis => (max >= 14 || min >= 9 ? 'élevée' : max < 10 ? 'basse' : 'normale');

// ——— Habitudes ——————————————————————————————————————————————————————————————————————————————————
export type Habitude = 'sel' | 'graisses' | 'tabac' | 'sedentaire' | 'surpoids';
export const HABITUDES: Record<Habitude, { nom: string; bien: string; plaque: number; tension: number }> = {
  sel: { nom: 'trop de sel et de bouillon en cube', bien: 'peu de sel', plaque: 0.15, tension: 1.6 },
  graisses: { nom: 'beaucoup de graisses et de fritures', bien: 'peu de graisses, des légumes', plaque: 0.55, tension: 0.4 },
  tabac: { nom: 'tabac', bien: 'pas de tabac', plaque: 0.55, tension: 0.8 },
  sedentaire: { nom: 'pas d’activité physique', bien: 'marche et sport', plaque: 0.25, tension: 0.7 },
  surpoids: { nom: 'surpoids', bien: 'poids normal', plaque: 0.2, tension: 1 },
};
export const HABS = Object.keys(HABITUDES) as Habitude[];
export const AGE_MIN = 20;
export const AGE_MAX = 75;
/** Part de la section de l'artère bouchée (%), selon l'âge et les habitudes gardées depuis 20 ans. */
export const retrecissement = (age: number, h: Habitude[]) => Math.min(96, (0.25 + h.reduce((s, x) => s + HABITUDES[x].plaque, 0)) * Math.max(0, age - AGE_MIN));
/** Débit restant (%) : presque inchangé tant que la moitié de l'artère est libre. */
export const debitArtere = (s: number) => 100 * (1 - Math.pow(s / 100, 3));
export const tensionAge = (age: number, h: Habitude[]) => ({ max: 11.8 + 0.025 * (age - AGE_MIN) + h.reduce((t, x) => t + HABITUDES[x].tension, 0) * Math.min(1, 0.25 + (age - AGE_MIN) / 30), min: 7.6 + 0.01 * (age - AGE_MIN) + 0.45 * h.reduce((t, x) => t + HABITUDES[x].tension, 0) * Math.min(1, 0.25 + (age - AGE_MIN) / 30) });
/** À partir de ce rétrécissement, un caillot peut boucher l'artère. */
export const SEUIL_CAILLOT = 70;

// ——— Dossiers ———————————————————————————————————————————————————————————————————————————————————
export type Maladie = 'hypertension' | 'hypotension' | 'infarctus' | 'arteriosclerose' | 'thrombose';
export const MALADIES: Record<Maladie, { nom: string; definition: string }> = {
  hypertension: { nom: 'hypertension', definition: 'une tension toujours trop élevée, même au repos' },
  hypotension: { nom: 'hypotension', definition: 'une tension trop basse, avec des vertiges' },
  infarctus: { nom: 'infarctus du myocarde', definition: 'une partie du muscle du cœur meurt, faute de sang' },
  arteriosclerose: { nom: 'artériosclérose', definition: 'des artères épaissies et durcies par des dépôts' },
  thrombose: { nom: 'thrombose', definition: 'un caillot qui bouche un vaisseau' },
};
export const DOSSIERS: { id: string; qui: string; signes: string; max: number; min: number; loupe: string; maladie: Maladie }[] = [
  { id: 'p1', qui: 'Patient 1, 55 ans', signes: 'maux de tête, bourdonnements d’oreilles', max: 17.5, min: 10.5, loupe: 'artère très tendue à chaque battement', maladie: 'hypertension' },
  { id: 'p2', qui: 'Patient 2, 28 ans', signes: 'vertiges et voile noir en se levant', max: 8.5, min: 5, loupe: 'artère peu gonflée', maladie: 'hypotension' },
  { id: 'p3', qui: 'Patient 3, 60 ans', signes: 'douleur forte dans la poitrine et le bras gauche', max: 13, min: 8, loupe: 'artère du cœur bouchée, muscle abîmé', maladie: 'infarctus' },
  { id: 'p4', qui: 'Patient 4, 66 ans', signes: 'douleurs aux jambes en marchant', max: 13.5, min: 8, loupe: 'paroi épaisse et dure, dépôts jaunes', maladie: 'arteriosclerose' },
  { id: 'p5', qui: 'Patient 5, 45 ans', signes: 'jambe gonflée et chaude après un long voyage assis', max: 12.5, min: 8, loupe: 'caillot dans une veine de la jambe', maladie: 'thrombose' },
];

export interface Tension {
  poste: Poste;
  personne: Personne;
  situation: Situation;
  pression: number;
  marche: boolean;
  gonfle: boolean;
  noteMax: number | null;
  noteMin: number | null;
  reussies: string[];
  muscle: boolean;
  valvules: boolean;
  vus: string[];
  habitudes: Habitude[];
  age: number;
  caillot: boolean;
  dossier: number;
  reponses: Record<string, Maladie>;
}
export const tensionDepart = (p: Partial<Tension> = {}): Tension => ({
  poste: 'mesure', personne: 'adulte', situation: 'repos', pression: 0, marche: false, gonfle: false, noteMax: null, noteMin: null, reussies: [], muscle: false, valvules: true, vus: [], habitudes: [], age: 20, caillot: false, dossier: 0, reponses: {}, ...p,
});
export const son = (m: Pick<Tension, 'pression' | 'personne' | 'situation'>): Son => { const v = vraie(m.personne, m.situation); return m.pression <= v.max && m.pression >= v.min ? 'bat' : 'aucun'; };
export const mesureJuste = (m: Tension) => { const v = vraie(m.personne, m.situation); return m.noteMax !== null && m.noteMin !== null && Math.abs(m.noteMax - v.max) <= TOLERANCE && Math.abs(m.noteMin - v.min) <= TOLERANCE; };
/** Le brassard se dégonfle doucement : 0,4 cmHg par seconde. */
export const passer = (m: Tension, dt: number): Tension => { const pression = Math.max(0, m.pression - 0.4 * dt); return { ...m, pression, marche: pression > 0 && m.marche }; };
export const nbDossiers = (m: Tension) => DOSSIERS.filter((d) => m.reponses[d.id] === d.maladie).length;
