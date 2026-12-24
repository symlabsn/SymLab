/**
 * Éviter une grossesse (SVT 4e, L8) : où agit chaque méthode, période de fécondité, efficacité
 * réelle, choix d'une méthode selon la situation. Fonctions pures, sans affichage.
 */
import { jourOvulation } from '../puberte/modele';

export const VERSION_MODELE_CONTRACEPTION = '1.0.0';

// ——— Méthodes
export type Site = 'entree' | 'vagin' | 'uterus' | 'trompe' | 'ovaire';
export const SITES: Record<Site, string> = { entree: 'aucun n’entre', vagin: 'dans le vagin', uterus: 'dans l’utérus', trompe: 'dans les trompes', ovaire: 'sur l’ovaire' };
export interface Methode {
  id: string;
  nom: string;
  court: string;
  site: Site;
  action: string;
  /** Protège des infections sexuellement transmissibles. */
  ist: boolean;
  /** Grossesses pour 100 couples en un an, en usage courant. */
  echecs: number;
  note: string;
}
export const METHODES: Methode[] = [
  { id: 'abstinence', nom: 'abstinence', court: 'abstinence', site: 'entree', action: 'pas de rapport sexuel, donc pas de rencontre', ist: true, echecs: 0, note: 'la seule méthode sans aucun risque' },
  { id: 'preservatif', nom: 'préservatif', court: 'préservatif', site: 'entree', action: 'il retient les spermatozoïdes', ist: true, echecs: 13, note: 'il protège aussi des infections ; un nouveau à chaque rapport' },
  { id: 'pilule', nom: 'pilule', court: 'pilule', site: 'ovaire', action: 'ses hormones bloquent l’ovulation', ist: false, echecs: 7, note: 'un comprimé chaque jour, sans oubli' },
  { id: 'implant', nom: 'implant', court: 'implant', site: 'ovaire', action: 'il libère une hormone qui bloque l’ovulation', ist: false, echecs: 0.1, note: 'sous la peau du bras, pendant plusieurs années' },
  { id: 'sterilet', nom: 'stérilet au cuivre', court: 'stérilet', site: 'uterus', action: 'il gêne les spermatozoïdes et empêche la nidation', ist: false, echecs: 0.8, note: 'posé par un soignant, pour plusieurs années' },
  { id: 'diaphragme', nom: 'diaphragme', court: 'diaphragme', site: 'vagin', action: 'il ferme l’entrée de l’utérus', ist: false, echecs: 17, note: 'à placer avant le rapport, avec un spermicide' },
  { id: 'spermicide', nom: 'spermicide', court: 'spermicide', site: 'vagin', action: 'il détruit les spermatozoïdes', ist: false, echecs: 21, note: 'peu sûr quand il est seul' },
  { id: 'sterilisation', nom: 'stérilisation', court: 'stérilisation', site: 'trompe', action: 'les trompes fermées ne laissent plus passer', ist: false, echecs: 0.5, note: 'opération presque toujours définitive' },
];
export const methode = (id: string) => METHODES.find((m) => m.id === id) as Methode;
/** Sans aucune méthode : grossesses pour 100 couples en un an. */
export const SANS = 85;
export const echecsDe = (id: string) => (id === 'aucune' ? SANS : methode(id).echecs);
/** Grossesses parmi 100 couples après n mois : même risque chaque mois, arrondi à l'unité. */
export const grossesses = (id: string, mois: number) => Math.round(100 * (1 - Math.pow(1 - echecsDe(id) / 100, Math.min(12, Math.max(0, mois)) / 12)));
export const bilan = (id: string) => (echecsDe(id) === 0 ? 'aucune' : echecsDe(id) < 1 ? 'moins de 1' : `environ ${echecsDe(id)}`);

// ——— Période de fécondité
export const VIE_SPERMATOZOIDES = 3;
export const VIE_OVULE = 2;
export type Femme = 'a' | 'b' | 'c';
/** Durée du cycle observé, puis du cycle suivant (jours). */
export const FEMMES: Record<Femme, { nom: string; cycle: number; suivant: number }> = {
  a: { nom: 'Madame A', cycle: 28, suivant: 33 },
  b: { nom: 'Madame B', cycle: 25, suivant: 28 },
  c: { nom: 'Madame C', cycle: 32, suivant: 27 },
};
/** Jours où un rapport peut donner une grossesse, pour une ovulation le jour o. */
export const joursFeconds = (o: number) => Array.from({ length: VIE_SPERMATOZOIDES + VIE_OVULE + 1 }, (_, i) => o - VIE_SPERMATOZOIDES + i);

// ——— Conseils
export interface Cas { id: string; nom: string; qui: ('femme' | 'homme' | 'enfant')[]; dit: string; bonnes: string[]; pourquoi: string }
export const CAS: Cas[] = [
  { id: 'eleve', nom: 'Modou, 14 ans, élève', qui: ['enfant'], dit: 'Quelle est la seule façon d’être sûr à 100 % ?', bonnes: ['abstinence'], pourquoi: 'sans rapport, ni grossesse ni infection sexuelle' },
  { id: 'couple', nom: 'Awa et Moussa, mariés', qui: ['femme', 'homme'], dit: 'Nous voulons attendre trois ans avant le prochain bébé.', bonnes: ['implant', 'sterilet', 'pilule'], pourquoi: 'ces méthodes sont sûres et le couple pourra avoir un enfant après' },
  { id: 'oubli', nom: 'Khady, mariée', qui: ['femme'], dit: 'J’oublie souvent mes comprimés.', bonnes: ['implant', 'sterilet'], pourquoi: 'une fois posés, il n’y a rien à penser chaque jour' },
  { id: 'infection', nom: 'Ibrahima, adulte', qui: ['homme'], dit: 'Je veux aussi me protéger des infections sexuelles.', bonnes: ['preservatif', 'abstinence'], pourquoi: 'les autres méthodes n’arrêtent pas les microbes' },
  { id: 'famille', nom: 'Mariama, 42 ans, six enfants', qui: ['femme'], dit: 'Je suis certaine de ne plus vouloir d’enfant.', bonnes: ['sterilisation'], pourquoi: 'elle est définitive : on la choisit après réflexion, avec un médecin' },
];

// ——— État de l'atelier
export type Poste = 'methodes' | 'fecondite' | 'efficacite' | 'conseils';
export interface Contraception {
  poste: Poste;
  methode: string;
  reponses: Partial<Record<string, Site>>;
  femme: Femme;
  jour: number;
  marque: number | null;
  feconds: number[];
  suivant: boolean;
  essai: string;
  mois: number;
  comparees: string[];
  cas: number;
  conseils: Partial<Record<string, string>>;
  marche: boolean;
}
export const contraceptionDepart = (p: Partial<Contraception> = {}): Contraception => ({
  poste: 'methodes', methode: 'preservatif', reponses: {}, femme: 'a', jour: 1, marque: null, feconds: [], suivant: false,
  essai: 'aucune', mois: 0, comparees: [], cas: 0, conseils: {}, marche: false, ...p,
});
export const nbPlaces = (m: Contraception) => METHODES.filter((x) => m.reponses[x.id] === x.site).length;
export const nbConseils = (m: Contraception) => CAS.filter((c) => c.bonnes.includes(m.conseils[c.id] ?? '')).length;
export const duree = (m: Contraception) => (m.suivant ? FEMMES[m.femme].suivant : FEMMES[m.femme].cycle);
export const ovulation = (m: Contraception) => jourOvulation(duree(m));
/** Jours féconds du cycle affiché qui ne sont pas coloriés. */
export const oublies = (m: Contraception) => joursFeconds(ovulation(m)).filter((j) => !m.feconds.includes(j));
export const enTrop = (m: Contraception) => m.feconds.filter((j) => !joursFeconds(ovulation(m)).includes(j));
/** Le temps du poste « efficacité » : douze mois en douze secondes. */
export function passer(m: Contraception, dt: number): Contraception {
  if (m.poste !== 'efficacite' || !m.marche) return { ...m, marche: false };
  const mois = Math.min(12, m.mois + dt * 1.5);
  const fini = mois >= 12;
  return { ...m, mois, marche: !fini, comparees: fini && !m.comparees.includes(m.essai) ? [...m.comparees, m.essai] : m.comparees };
}
