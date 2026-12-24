/**
 * De la fécondation à la naissance (SVT 4e, L7) : rencontre des gamètes, voyage de l'embryon, croissance,
 * échanges dans le placenta, étapes de la naissance. Fonctions pures, sans affichage.
 */
export const VERSION_MODELE_GROSSESSE = '1.0.0';

// ——— Rencontre des gamètes, en boîtes
export type Boite = 'ovules' | 'spermatozoides' | 'ensemble';
export const BOITES: Record<Boite, { nom: string; contenu: string }> = {
  ovules: { nom: 'boîte A', contenu: 'ovules seuls' },
  spermatozoides: { nom: 'boîte B', contenu: 'spermatozoïdes seuls' },
  ensemble: { nom: 'boîte C', contenu: 'ovules et spermatozoïdes' },
};
export const HEURES = 36;
/** Cellules visibles après n heures : 0 sans œuf ; un œuf se divise vers 30 h. */
export const cellulesBoite = (b: Boite, h: number) => (b !== 'ensemble' || h < 12 ? 0 : h < 30 ? 1 : 2);

// ——— Voyage de l'embryon
export const JOUR_FIN = 8;
export type Etat = 'oeuf' | 'deux' | 'quatre' | 'huit' | 'boule' | 'nide';
export const ETATS: Record<Etat, { nom: string; lieu: string; cellules: number }> = {
  oeuf: { nom: 'cellule-œuf', lieu: 'trompe', cellules: 1 },
  deux: { nom: 'embryon de 2 cellules', lieu: 'trompe', cellules: 2 },
  quatre: { nom: 'embryon de 4 cellules', lieu: 'trompe', cellules: 4 },
  huit: { nom: 'embryon de 8 cellules', lieu: 'trompe', cellules: 8 },
  boule: { nom: 'embryon en boule creuse', lieu: 'utérus', cellules: 100 },
  nide: { nom: 'embryon fixé dans la muqueuse', lieu: 'utérus', cellules: 200 },
};
export const etatEmbryon = (j: number): Etat => (j < 1 ? 'oeuf' : j < 2 ? 'deux' : j < 3 ? 'quatre' : j < 4 ? 'huit' : j < 7 ? 'boule' : 'nide');
/** Avancée dans la trompe : 0 au pavillon, 1 dans l'utérus. */
export const avanceeTrompe = (j: number) => Math.min(1, 0.32 + (0.68 * j) / 4.3);

// ——— Croissance
export const MOIS = 9;
/** Longueur totale (cm) et masse (g) à la fin de chaque mois, valeurs arrondies. */
export const LONGUEURS = [0, 0.5, 3, 10, 17, 25, 31, 38, 43, 50];
export const MASSES = [0, 0.1, 3, 45, 200, 450, 900, 1500, 2300, 3300];
const lire = (l: number[], m: number) => { const u = Math.min(MOIS, Math.max(0, m)); const i = Math.min(MOIS - 1, Math.floor(u)); return l[i] + (l[i + 1] - l[i]) * (u - i); };
export const longueur = (m: number) => lire(LONGUEURS, m);
export const masse = (m: number) => lire(MASSES, m);
export const stade = (m: number) => (m <= 2 ? 'embryon' : 'fœtus');
export const REPERES = ['La cellule-œuf vient de se former.', 'Le cœur commence à battre.', 'Les membres et les principaux organes sont en place.', 'Il a une forme humaine : on dit maintenant fœtus.', 'La mère va bientôt le sentir bouger.', 'Il bouge et entend des sons.', 'Ses poumons ne sont pas encore prêts.', 'Né maintenant, il aurait besoin de soins spéciaux.', 'Le plus souvent, il a la tête en bas.', 'Il est prêt à naître.'];

// ——— Échanges dans le placenta
export type Sens = 'bebe' | 'mere' | 'non';
export const SENS: Record<Sens, string> = { bebe: 'de la mère vers le bébé', mere: 'du bébé vers la mère', non: 'ne passe pas' };
export interface Substance { id: string; nom: string; sens: Sens; danger: boolean; note: string; couleur: string }
export const SUBSTANCES: Substance[] = [
  { id: 'dioxygene', nom: 'dioxygène', sens: 'bebe', danger: false, note: 'le bébé ne respire pas : son dioxygène vient de la mère', couleur: '#3fa7ff' },
  { id: 'glucose', nom: 'glucose', sens: 'bebe', danger: false, note: 'comme les autres nutriments, il nourrit le bébé', couleur: '#ffd43b' },
  { id: 'dioxyde', nom: 'dioxyde de carbone', sens: 'mere', danger: false, note: 'la mère le rejette par ses poumons', couleur: '#9aa5b1' },
  { id: 'uree', nom: 'urée', sens: 'mere', danger: false, note: 'les reins de la mère l’éliminent', couleur: '#e8e08a' },
  { id: 'globules', nom: 'globules rouges', sens: 'non', danger: false, note: 'les deux sangs ne se mélangent pas', couleur: '#d62a24' },
  { id: 'alcool', nom: 'alcool', sens: 'bebe', danger: true, note: 'il traverse et abîme le cerveau du bébé', couleur: '#ff7b2e' },
  { id: 'tabac', nom: 'nicotine du tabac', sens: 'bebe', danger: true, note: 'elle traverse et freine la croissance du bébé', couleur: '#7d5a3c' },
  { id: 'bacteries', nom: 'la plupart des bactéries', sens: 'non', danger: false, note: 'le placenta les arrête, mais certains microbes passent, comme le VIH', couleur: '#4fbf67' },
];

// ——— Naissance
export const ETAPES = [
  { id: 'contractions', nom: 'contractions et ouverture du col', texte: 'l’utérus se contracte, le col s’ouvre et la poche des eaux se rompt' },
  { id: 'tete', nom: 'sortie de la tête', texte: 'le col est ouvert à 10 cm, le bébé avance la tête la première' },
  { id: 'corps', nom: 'sortie du corps et premier cri', texte: 'le corps suit, l’air entre dans les poumons, on coupe le cordon' },
  { id: 'placenta', nom: 'sortie du placenta', texte: 'l’utérus se contracte encore et rejette le placenta : c’est la délivrance' },
] as const;
export type IdEtape = (typeof ETAPES)[number]['id'];
/** Ouverture du col (cm) selon l'avancée de la naissance (0 à 4). */
export const ouvertureCol = (n: number) => 10 * Math.min(1, Math.max(0, n));

// ——— État de l'atelier
export type Poste = 'rencontre' | 'voyage' | 'croissance' | 'echanges' | 'naissance';
export interface Grossesse {
  poste: Poste;
  boite: Boite;
  heure: number;
  testees: Boite[];
  jour: number;
  mois: number;
  substance: string;
  reponses: Record<string, Sens>;
  faites: number;
  naissance: number;
  marche: boolean;
}
export const grossesseDepart = (p: Partial<Grossesse> = {}): Grossesse => ({ poste: 'rencontre', boite: 'ovules', heure: 0, testees: [], jour: 0, mois: 1, substance: 'dioxygene', reponses: {}, faites: 0, naissance: 0, marche: false, ...p });
export const nbJustes = (m: Grossesse) => SUBSTANCES.filter((s) => m.reponses[s.id] === s.sens).length;
export function passer(m: Grossesse, dt: number): Grossesse {
  const vers = (v: number, fin: number, pas: number) => { const n = Math.min(fin, v + dt * pas); return [n, n < fin] as const; };
  if (m.poste === 'rencontre') { const [heure, marche] = vers(m.heure, HEURES, 6); return { ...m, heure, marche, testees: marche || m.testees.includes(m.boite) ? m.testees : [...m.testees, m.boite] }; }
  if (m.poste === 'voyage') { const [jour, marche] = vers(m.jour, JOUR_FIN, 0.7); return { ...m, jour, marche }; }
  if (m.poste === 'croissance') { const [mois, marche] = vers(m.mois, MOIS, 0.6); return { ...m, mois, marche }; }
  if (m.poste === 'naissance') { const [naissance, marche] = vers(m.naissance, m.faites, 0.35); return { ...m, naissance, marche }; }
  return { ...m, marche: false };
}
