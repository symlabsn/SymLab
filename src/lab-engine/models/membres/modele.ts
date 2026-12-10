/**
 * Modèle « membres et déplacement » (SVT 6e, L6 : déplacement chez les animaux).
 * Quatre modèles articulés (cheval, chien, Homme, grenouille). L'élève choisit un animal, mesure
 * ses membres segment par segment avec un mètre ruban, observe la partie du membre qui touche le
 * sol et lève une patte pour voir les articulations.
 * Les longueurs sont celles de modèles schématiques d'un adulte de taille moyenne : des ordres de
 * grandeur supposés, à vérifier ; seules les comparaisons (sauteur : membres postérieurs bien plus
 * longs que les antérieurs) sont visées.
 */
export const VERSION_MODELE_MEMBRES = '1.0.0';

export type Appui = 'plantigrade' | 'digitigrade' | 'onguligrade';
export const APPUIS: Appui[] = ['plantigrade', 'digitigrade', 'onguligrade'];
export const NOM_APPUI: Record<Appui, string> = {
  plantigrade: 'plantigrade (toute la plante du pied)',
  digitigrade: 'digitigrade (sur les doigts)',
  onguligrade: 'onguligrade (sur un sabot)',
};
export type Membre = 'anterieur' | 'posterieur';
export const SEGMENTS: Record<Membre, [string, string, string]> = {
  anterieur: ['bras', 'avant-bras', 'main'],
  posterieur: ['cuisse', 'jambe', 'pied'],
};

export interface Animal {
  id: string;
  nom: string;
  deplacement: string;
  /** null : mode d'appui non étudié ici (amphibien). */
  appui: Appui | null;
  bipede: boolean;
  /** Longueur des trois segments, en cm (modèle schématique). */
  anterieur: [number, number, number];
  posterieur: [number, number, number];
  /** Angles des segments debout (degrés depuis la verticale, positif vers l'avant). */
  posture: { anterieur: [number, number, number]; posterieur: [number, number, number] };
  corps: { longueur: number; epaisseur: number };
}

export const ANIMAUX: Animal[] = [
  { id: 'cheval', nom: 'Cheval', deplacement: 'course', appui: 'onguligrade', bipede: false, anterieur: [32, 36, 42], posterieur: [40, 38, 52], posture: { anterieur: [-25, 0, 2], posterieur: [35, -25, 8] }, corps: { longueur: 140, epaisseur: 60 } },
  { id: 'chien', nom: 'Chien', deplacement: 'course', appui: 'digitigrade', bipede: false, anterieur: [17, 18, 11], posterieur: [20, 21, 15], posture: { anterieur: [-25, 0, 35], posterieur: [35, -30, 30] }, corps: { longueur: 70, epaisseur: 26 } },
  { id: 'homme', nom: 'Homme', deplacement: 'marche', appui: 'plantigrade', bipede: true, anterieur: [33, 26, 19], posterieur: [45, 40, 26], posture: { anterieur: [12, 25, 15], posterieur: [0, 0, 90] }, corps: { longueur: 55, epaisseur: 30 } },
  { id: 'grenouille', nom: 'Grenouille', deplacement: 'saut', appui: null, bipede: false, anterieur: [1.2, 1, 1.4], posterieur: [3.2, 3.4, 5], posture: { anterieur: [-10, 25, 90], posterieur: [120, -160, 90] }, corps: { longueur: 8, epaisseur: 3 } },
];
export const animal = (id: string) => ANIMAUX.find((a) => a.id === id) ?? ANIMAUX[0];

export interface Releve {
  anterieur: boolean;
  posterieur: boolean;
  appui: Appui | null;
}
export interface Atelier {
  animal: string;
  releves: Record<string, Releve>;
  patteLevee: boolean;
  /** L'élève a déjà levé une patte (pour l'étape « articulations »). */
  articulationVue: boolean;
}

export const atelierDepart = (): Atelier => ({
  animal: 'cheval',
  releves: Object.fromEntries(ANIMAUX.map((a) => [a.id, { anterieur: false, posterieur: false, appui: null }])),
  patteLevee: false,
  articulationVue: false,
});

const arrondi = (x: number) => Math.round(x * 10) / 10;
export const longueur = (a: Animal, m: Membre) => arrondi(a[m].reduce((s, x) => s + x, 0));
export const rapport = (a: Animal) => Math.round((longueur(a, 'posterieur') / longueur(a, 'anterieur')) * 100) / 100;
export const texteCm = (x: number) => `${String(arrondi(x)).replace('.', ',')} cm`;

export const choisir = (s: Atelier, id: string): Atelier => (ANIMAUX.some((a) => a.id === id) ? { ...s, animal: id, patteLevee: false } : s);
export const mesurer = (s: Atelier, m: Membre): Atelier => ({ ...s, releves: { ...s.releves, [s.animal]: { ...s.releves[s.animal], [m]: true } } });
export const noterAppui = (s: Atelier, appui: Appui | null): Atelier => ({ ...s, releves: { ...s.releves, [s.animal]: { ...s.releves[s.animal], appui } } });
export const leverPatte = (s: Atelier): Atelier => ({ ...s, patteLevee: !s.patteLevee, articulationVue: true });
