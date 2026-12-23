/**
 * Modèle « germination » (SVT 6e, L8 : comment obtenir une nouvelle plante).
 * Quatre boîtes de 10 graines de niébé sur du coton ; pour chacune l'élève choisit l'eau (coton sec,
 * humide, graines noyées : sans air), la température (pièce ou réfrigérateur), la lumière et l'état
 * des graines (vivantes ou bouillies), puis fait passer les jours. Il peut aussi ouvrir une graine
 * gonflée pour en voir les parties.
 * Règle qualitative du cours : une graine vivante germe avec eau + air + température convenable ;
 * la lumière n'est pas nécessaire (plantule étiolée à l'obscurité). Les nombres (taux de 90 %,
 * jour de sortie de la radicule, vitesses d'allongement) sont des hypothèses d'ordre de grandeur,
 * à vérifier. Le jardin (graine ou bouture, jusqu'au 70e jour) est dans jardin.ts.
 */
import { alea } from '../choix/modele';
import { jardinDepart, type Jardin } from './jardin';

export const VERSION_MODELE_GERMINATION = '2.0.0';
export const BOITES = ['A', 'B', 'C', 'D'] as const;
export type NomBoite = (typeof BOITES)[number];
export const GRAINES = 10;
export const JOURS_MAX = 8;

export type Eau = 'sec' | 'humide' | 'noye';
export type Temperature = 'piece' | 'frigo';
export type Lumiere = 'lumiere' | 'obscurite';
export type Etat = 'vivantes' | 'bouillies';
export const NOM_EAU: Record<Eau, string> = { sec: 'coton sec', humide: 'coton humide', noye: 'graines noyées (sans air)' };
export const NOM_TEMP: Record<Temperature, string> = { piece: 'pièce (environ 28 °C)', frigo: 'réfrigérateur (environ 5 °C)' };
export const NOM_LUMIERE: Record<Lumiere, string> = { lumiere: 'à la lumière', obscurite: 'à l’obscurité' };
export const NOM_ETAT: Record<Etat, string> = { vivantes: 'graines vivantes', bouillies: 'graines bouillies' };

export interface Boite {
  eau: Eau;
  temperature: Temperature;
  lumiere: Lumiere;
  etat: Etat;
}
export const PARTIES = ['tegument', 'cotyledons', 'radicule', 'tigelle', 'gemmule'] as const;
export type Partie = (typeof PARTIES)[number];
export const NOM_PARTIE: Record<Partie, string> = { tegument: 'tégument', cotyledons: 'cotylédons', radicule: 'radicule', tigelle: 'tigelle', gemmule: 'gemmule' };
export const ROLE_PARTIE: Record<Partie, string> = {
  tegument: 'enveloppe qui protège la graine',
  cotyledons: 'réserves de nourriture de la plantule',
  radicule: 'future racine',
  tigelle: 'future tige',
  gemmule: 'futures feuilles',
};

export interface Germoir {
  boites: Record<NomBoite, Boite>;
  jour: number;
  graine: number;
  grainOuverte: boolean;
  partiesVues: Partie[];
  jardin: Jardin;
}

const TEMOIN: Boite = { eau: 'humide', temperature: 'piece', lumiere: 'lumiere', etat: 'vivantes' };
export const germoirDepart = (): Germoir => ({ boites: { A: { ...TEMOIN }, B: { ...TEMOIN }, C: { ...TEMOIN }, D: { ...TEMOIN } }, jour: 0, graine: 1, grainOuverte: false, partiesVues: [], jardin: jardinDepart() });

export const conditionsReunies = (b: Boite) => b.eau === 'humide' && b.temperature === 'piece' && b.etat === 'vivantes';

export interface Graine {
  viable: boolean;
  /** Jour de sortie de la radicule. */
  depart: number;
  vitesse: number;
  gonflee: boolean;
  germee: boolean;
  /** Longueur de la plantule (radicule + tigelle), cm. */
  longueur: number;
  verte: boolean;
}

/** État des 10 graines d'une boîte au jour j (tirage reproductible). */
export function graines(g: Germoir, nom: NomBoite): Graine[] {
  const b = g.boites[nom];
  const r = alea(g.graine * 7_919 + BOITES.indexOf(nom) * 104_729);
  return Array.from({ length: GRAINES }, () => {
    const viable = r() < 0.9;
    const depart = 2 + Math.floor(r() * 3); // radicule visible le 2e, 3e ou 4e jour
    const vitesse = (b.lumiere === 'obscurite' ? 1.6 : 1.1) * (0.85 + r() * 0.3);
    const gonflee = g.jour >= 1 && b.eau !== 'sec';
    const germee = conditionsReunies(b) && viable && g.jour >= depart;
    const longueur = germee ? Math.round((g.jour - depart + 0.4) * vitesse * 10) / 10 : 0;
    return { viable, depart, vitesse, gonflee, germee, longueur, verte: germee && b.lumiere === 'lumiere' && g.jour - depart >= 3 };
  });
}
export const germees = (g: Germoir, nom: NomBoite) => graines(g, nom).filter((x) => x.germee).length;
export function longueurMoyenne(g: Germoir, nom: NomBoite) {
  const l = graines(g, nom).filter((x) => x.germee).map((x) => x.longueur);
  return l.length ? Math.round((l.reduce((s, x) => s + x, 0) / l.length) * 10) / 10 : 0;
}

export function regler(g: Germoir, nom: NomBoite, r: Partial<Boite>): Germoir {
  if (g.jour > 0) return g;
  return { ...g, boites: { ...g.boites, [nom]: { ...g.boites[nom], ...r } } };
}
export const avancer = (g: Germoir, n: number): Germoir => ({ ...g, jour: Math.min(JOURS_MAX, g.jour + n) });
export const recommencer = (g: Germoir): Germoir => ({ ...germoirDepart(), graine: g.graine + 1, grainOuverte: g.grainOuverte, partiesVues: g.partiesVues, jardin: g.jardin });
export const ouvrir = (g: Germoir): Germoir => ({ ...g, grainOuverte: !g.grainOuverte });
export const voirPartie = (g: Germoir, p: Partie): Germoir => (g.grainOuverte && !g.partiesVues.includes(p) ? { ...g, partiesVues: [...g.partiesVues, p] } : g);
export const texteBoite = (b: Boite) => [NOM_EAU[b.eau], b.temperature === 'frigo' ? 'au froid' : null, b.lumiere === 'obscurite' ? 'à l’obscurité' : null, b.etat === 'bouillies' ? 'graines bouillies' : null].filter(Boolean).join(', ');
