/**
 * Modèle « anatomie animale » (SVT 6e, L6 ; complément qualité 3D du 23/12/2026).
 *
 * Cinq vertébrés (cheval, poule, pigeon, tilapia, grenouille). L'élève choisit une couche (corps,
 * transparent, squelette, muscles, organes), touche les parties (fiche : nom, rôle, explication),
 * compte les battements du cœur pendant une durée choisie, au repos puis en mouvement, et passe un
 * quiz d'identification. Le nombre de battements compté vient de la fréquence cardiaque publiée ;
 * l'élève en déduit la fréquence par minute (sources : validation-log, « Atelier d'anatomie »).
 */
import { PARTIES, type Couche, type CoucheFiche, type IdAnimal, type Partie } from './fiches';

export * from './fiches';
export const VERSION_MODELE_ANATOMIE = '1.0.0';

export const ANIMAUX_IDS: IdAnimal[] = ['cheval', 'poule', 'pigeon', 'tilapia', 'grenouille'];
export const COUCHES: Couche[] = ['entier', 'transparent', 'squelette', 'muscles', 'organes'];
export const NOM_COUCHE: Record<Couche, string> = { entier: 'Corps', transparent: 'Transparent', squelette: 'Squelette', muscles: 'Muscles', organes: 'Organes' };
export const DUREES = [15, 30, 60];
export type Etat = 'repos' | 'mouvement';

export interface Animal {
  id: IdAnimal;
  nom: string;
  article: string;
  espece: string;
  groupe: string;
  milieu: string;
  masse: string;
  taille: string;
  deplacement: string;
  vie: string;
  temperature: string;
  /** Agrandissement du modèle sur le podium. */
  echelle: number;
  /** Fréquence cardiaque (battements par minute) ; `mouvement` : null si aucune valeur publiée sûre. */
  coeur: { repos: number; mouvement: number | null; plage: string; quand: string | null };
  /** Mouvements respiratoires par minute au repos (null : pas de valeur retenue). */
  souffle: number | null;
  respire: string;
}

export const ANIMAUX: Animal[] = [
  { id: 'cheval', nom: 'Cheval', article: 'le cheval', espece: 'Equus caballus', groupe: 'Mammifère', milieu: 'savane, milieu terrestre', masse: '450 kg', taille: '1,55 m au garrot', deplacement: 'galop : 44 km/h environ', vie: '25 à 30 ans', temperature: 'environ 38 °C, toujours la même', echelle: 1, coeur: { repos: 36, mouvement: 184, plage: '28 à 40 au repos', quand: 'au galop' }, souffle: 12, respire: 'par deux poumons' },
  { id: 'poule', nom: 'Poule', article: 'la poule', espece: 'Gallus gallus domesticus', groupe: 'Oiseau', milieu: 'cour, milieu terrestre', masse: '1,5 à 2 kg', taille: '40 cm', deplacement: 'marche, court et vole très peu', vie: '8 à 10 ans', temperature: 'environ 41 °C, toujours la même', echelle: 5, coeur: { repos: 275, mouvement: null, plage: '250 à 300 au repos', quand: null }, souffle: 22, respire: 'par deux poumons et des sacs aériens' },
  { id: 'pigeon', nom: 'Pigeon', article: 'le pigeon', espece: 'Columba livia', groupe: 'Oiseau', milieu: 'ciel et rochers, milieu aérien', masse: '350 g', taille: '32 cm, 65 cm ailes ouvertes', deplacement: 'vol battu : 61 km/h environ', vie: 'quelques années dans la nature, 15 ans et plus en élevage', temperature: 'environ 41 °C, toujours la même', echelle: 6.5, coeur: { repos: 112, mouvement: 670, plage: 'environ 110 au repos', quand: 'en vol' }, souffle: 20, respire: 'par deux poumons et des sacs aériens' },
  { id: 'tilapia', nom: 'Tilapia du Nil', article: 'le tilapia', espece: 'Oreochromis niloticus', groupe: 'Poisson', milieu: 'fleuve et lac, milieu aquatique', masse: '500 g', taille: '30 cm', deplacement: 'nage rapide : 4 km/h environ', vie: 'jusqu’à 9 ans', temperature: 'celle de l’eau', echelle: 7, coeur: { repos: 33, mouvement: null, plage: 'environ 33 dans une eau à 25 °C', quand: null }, souffle: null, respire: 'par des branchies' },
  { id: 'grenouille', nom: 'Grenouille', article: 'la grenouille', espece: 'Hoplobatrachus occipitalis', groupe: 'Amphibien', milieu: 'mare, milieu terrestre et aquatique', masse: '20 à 130 g', taille: '7 à 10 cm', deplacement: 'saute et nage', vie: 'plusieurs années', temperature: 'celle de son milieu', echelle: 25, coeur: { repos: 40, mouvement: null, plage: '35 à 48 à 25 °C', quand: null }, souffle: null, respire: 'par deux poumons et par la peau' },
];
export const animal = (id: string): Animal => ANIMAUX.find((a) => a.id === id) ?? ANIMAUX[0];

/** Couche dont viennent les fiches : la couche transparente montre os et organes ensemble. */
export const coucheFiche = (c: Couche): CoucheFiche => (c === 'transparent' ? 'organes' : c);
/** Fiche d'une partie dans la couche affichée (null si la partie n'y figure pas). */
export function partie(id: IdAnimal, couche: Couche, p: string | null): Partie | null {
  if (!p) return null;
  const t = PARTIES[id];
  const dans = (c: CoucheFiche) => t[c].find((x) => x.id === p) ?? null;
  return couche === 'transparent' ? (dans('organes') ?? dans('squelette')) : dans(couche as CoucheFiche);
}
export const partiesDe = (id: IdAnimal, couche: Couche): Partie[] => (couche === 'transparent' ? [...PARTIES[id].organes, ...PARTIES[id].squelette] : PARTIES[id][couche as CoucheFiche]);

// ——— Atelier ——————————————————————————————————————————————————————————————————————————————

export interface QuestionQuiz {
  animal: IdAnimal;
  couche: CoucheFiche;
  /** Partie à reconnaître et propositions (identifiants). */
  partie: string;
  options: string[];
  reponse: string | null;
}
export interface Comptage {
  animal: IdAnimal;
  etat: Etat;
  duree: number;
  battements: number;
}
export interface Atelier {
  animal: IdAnimal;
  couche: Couche;
  selection: string | null;
  etat: Etat;
  duree: number;
  comptage: Comptage | null;
  /** Parties déjà touchées : « animal|couche|partie ». */
  vues: string[];
  /** Couches déjà affichées : « animal|couche ». */
  couches: string[];
  quiz: { graine: number; question: QuestionQuiz | null; justes: string[]; essais: number };
}
export const atelierDepart = (graine = 1): Atelier => ({ animal: 'cheval', couche: 'entier', selection: null, etat: 'repos', duree: 15, comptage: null, vues: [], couches: [], quiz: { graine: Math.abs(Math.floor(graine)) % 2147483647, question: null, justes: [], essais: 0 } });

const ajouter = (l: string[], x: string) => (l.includes(x) ? l : [...l, x]);
const noter = (s: Atelier): Atelier => (s.couche === 'entier' ? s : { ...s, couches: ajouter(s.couches, `${s.animal}|${s.couche}`) });
const sansQuestion = (s: Atelier): Atelier => (s.quiz.question ? { ...s, quiz: { ...s.quiz, question: null } } : s);

export const choisirAnimal = (s: Atelier, id: IdAnimal): Atelier => (ANIMAUX_IDS.includes(id) && id !== s.animal ? noter(sansQuestion({ ...s, animal: id, selection: null, etat: 'repos', comptage: null })) : s);
export const choisirCouche = (s: Atelier, c: Couche): Atelier => (COUCHES.includes(c) ? noter(sansQuestion({ ...s, couche: c, selection: partie(s.animal, c, s.selection) ? s.selection : null })) : s);
export function choisirPartie(s: Atelier, id: string | null): Atelier {
  if (!id || id === s.selection) return { ...s, selection: null };
  const p = partie(s.animal, s.couche, id);
  if (!p) return s;
  const c = s.couche === 'transparent' ? (PARTIES[s.animal].organes.some((x) => x.id === id) ? 'organes' : 'squelette') : s.couche;
  return { ...s, selection: id, vues: ajouter(s.vues, `${s.animal}|${c}|${id}`) };
}
export const choisirEtat = (s: Atelier, e: Etat): Atelier => ({ ...s, etat: e, comptage: null });
export const choisirDuree = (s: Atelier, d: number): Atelier => (DUREES.includes(d) ? { ...s, duree: d, comptage: null } : s);
export const vu = (s: Atelier, id: IdAnimal, c: CoucheFiche, p: string) => s.vues.includes(`${id}|${c}|${p}`);

// ——— Cœur —————————————————————————————————————————————————————————————————————————————————

/** Fréquence cardiaque (battements par minute) ; null si elle n'est pas connue pour cet état. */
export const frequence = (a: Animal, e: Etat) => (e === 'repos' ? a.coeur.repos : a.coeur.mouvement);
/** Nombre entier de battements entendus pendant `duree` secondes. */
export const battements = (bpm: number, duree: number) => Math.round((bpm * duree) / 60);
export function compter(s: Atelier): Atelier {
  const f = frequence(animal(s.animal), s.etat);
  return f == null ? s : { ...s, comptage: { animal: s.animal, etat: s.etat, duree: s.duree, battements: battements(f, s.duree) } };
}
/** Fréquence par minute déduite d'un comptage. */
export const parMinute = (c: Comptage) => Math.round((c.battements * 60) / c.duree);

// ——— Quiz —————————————————————————————————————————————————————————————————————————————————

function hasard(graine: number) {
  let a = graine | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Question suivante : une partie de la couche affichée, quatre noms possibles. */
export function questionSuivante(s: Atelier): Atelier {
  const c = coucheFiche(s.couche);
  const liste = PARTIES[s.animal][c];
  // Les parties d'abord proposées sont celles des légendes principales, pas encore réussies.
  const reste = liste.slice(0, 12).filter((p) => !s.quiz.justes.includes(`${s.animal}|${c}|${p.id}`) && p.id !== s.quiz.question?.partie);
  const choix = reste.length ? reste : liste.slice(0, 12);
  const r = hasard(s.quiz.graine + s.quiz.essais * 7919 + 17);
  const p = choix[Math.floor(r() * choix.length)];
  const autres = liste.filter((x) => x.nom !== p.nom).map((x) => ({ x, k: r() })).sort((a, b) => a.k - b.k).slice(0, 3).map(({ x }) => x.id);
  const options = [p.id, ...autres].map((x) => ({ x, k: r() })).sort((a, b) => a.k - b.k).map(({ x }) => x);
  return { ...s, selection: null, quiz: { ...s.quiz, question: { animal: s.animal, couche: c, partie: p.id, options, reponse: null } } };
}
export function repondreQuiz(s: Atelier, id: string): Atelier {
  const q = s.quiz.question;
  if (!q || q.reponse) return s;
  const juste = id === q.partie;
  const cle = `${q.animal}|${q.couche}|${q.partie}`;
  return { ...s, quiz: { ...s.quiz, essais: s.quiz.essais + 1, justes: juste ? ajouter(s.quiz.justes, cle) : s.quiz.justes, question: { ...q, reponse: id } } };
}
export const arreterQuiz = (s: Atelier): Atelier => sansQuestion(s);

const nf = (n: number, d = 0) => n.toLocaleString('fr-FR', { maximumFractionDigits: d }).replace(/\u202f|\u00a0/g, ' ');
export const texteNombre = nf;
