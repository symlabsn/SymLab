/**
 * Mathématiques 6e, chapitre G6 « Polygones » (référentiel `maths-6e`, fascicule ADEM 6e v10.17).
 * Atelier : construire un triangle connaissant ses trois côtés (règle et compas), calculer son
 * périmètre, reconnaître sa nature au rapporteur ; défis du triangle équilatéral et du triangle
 * impossible. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import type { Droite, Figure, Point } from '../models/geometrie/modele';
import { norme } from '../models/geometrie/modele';
import type { MesureGeometrie, ResultatGeometrie } from '../models/geometrie/moteur';
import { nombreFr } from '../core/unites';

type Etat = EtatSession<Figure, ResultatGeometrie, MesureGeometrie>;

const pt = (id: string, x: number, y: number): Point => ({ id, nom: id, x, y, fixe: true });
const A0 = { x: 6, y: 8.5 };
const B0 = { x: 11, y: 8.5 };
const AB: Droite = { id: 'ab', nom: '[AB]', x: A0.x, y: A0.y, dx: 1, dy: 0, outil: 'enonce', appuis: [], fixe: true, demi: true, jusqua: B0 };
const montage = (): Figure => ({ points: [pt('A', A0.x, A0.y), pt('B', B0.x, B0.y)], droites: [AB], cercles: [], instrument: null, outilsUtilises: [], compteur: 0 });

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => norme(a.x - b.x, a.y - b.y);
const P = (s: Etat, nom: string) => s.montage.points.find((p) => p.nom === nom) ?? null;
const cercle = (s: Etat, centre: string, r: number) => {
  const c = P(s, centre);
  return c ? (s.montage.cercles.find((x) => x.centre === c.id && Math.abs(x.r - r) < 0.01) ?? null) : null;
};
/** Sommet construit à `ra` cm de A et `rb` cm de B. */
const sommet = (s: Etat, ra: number, rb: number) => s.montage.points.find((p) => !p.fixe && Math.abs(dist(p, A0) - ra) < 0.02 && Math.abs(dist(p, B0) - rb) < 0.02) ?? null;
const C = (s: Etat) => sommet(s, 4, 3);
const longueur = (s: Etat, a: string, b: string) => s.mesures.find((m) => m.donnees?.type === 'longueur' && (m.donnees.objets === `[${a}${b}]` || m.donnees.objets === `[${b}${a}]`)) ?? null;
const angle = (s: Etat, a: string, o: string, b: string) => s.mesures.find((m) => m.donnees?.type === 'angle' && (m.donnees.objets === `angle ${a}${o}${b}` || m.donnees.objets === `angle ${b}${o}${a}`)) ?? null;

export const polygones6e: DefinitionExperience<Figure, ResultatGeometrie, MesureGeometrie> = {
  id: 'polygones-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'constructions-geometriques',
  modele: { id: 'constructions-geometriques', version: '1.1.0', documentation: 'docs/lab/modeles/constructions-geometriques.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G6',
  chapitreTitre: 'G6 · Polygones',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g6-polygones',
  titre: 'Construire un triangle connaissant ses trois côtés',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment construire exactement un triangle dont on connaît les trois côtés, et que peut-on dire de lui ?',
  objectifs: ['Construire un triangle de côtés donnés à la règle et au compas.', 'Calculer le périmètre d’un polygone.', 'Reconnaître un triangle rectangle au rapporteur.', 'Découvrir qu’un triangle n’existe pas toujours (défi).'],
  competences: ['Suivre un programme de construction', 'Utiliser le compas pour reporter une longueur', 'Contrôler par la mesure'],
  prerequis: ['Cercle de centre et de rayon donnés (G2)', 'Mesurer un angle (G5)'],
  materiel: [
    { equipement: 'compas', quantite: 1, role: 'Reporter les longueurs AC et BC.' },
    { equipement: 'regle', quantite: 1, role: 'Régler l’écartement du compas ; mesurer.' },
    { equipement: 'rapporteur', quantite: 1, role: 'Mesurer un angle du triangle.' },
  ],
  securite: ['La pointe du compas pique : manipule-le fermé en dehors des tracés (en classe).'],
  hypothese: { question: 'On connaît AB = 5 cm, AC = 4 cm et BC = 3 cm. Combien de triangles différents peut-on construire au-dessus de [AB] ?', propositions: ['Un seul', 'Deux', 'Une infinité'] },
  protocole: [
    { id: 'instruments', titre: 'Découvre les instruments', consigne: 'Touche « Compas réglé » et « Mesurer un angle » dans la trousse pour lire leur mode d’emploi.', aide: 'Le compas se règle sur la règle graduée.', fait: (s) => ['compas', 'regle', 'rapporteur'].every((x) => s.vus.includes(x)) },
    { id: 'cercle-A', titre: 'Reporte AC = 4 cm', consigne: 'Règle le compas sur 4 cm dans Réglages, puis touche A : C est sur ce cercle.', aide: 'Outil « Compas réglé ».', fait: (s) => cercle(s, 'A', 4) !== null },
    { id: 'cercle-B', titre: 'Reporte BC = 3 cm', consigne: 'Règle le compas sur 3 cm, puis touche B.', aide: 'C est aussi sur ce cercle.', fait: (s) => cercle(s, 'B', 3) !== null },
    { id: 'sommet', titre: 'Place C', consigne: 'Avec l’outil « Point », place C au point commun des deux cercles, au-dessus de [AB].', aide: 'Le point s’accroche à l’intersection.', fait: (s) => { const c = C(s); return !!c && c.y < A0.y; } },
    { id: 'cotes', titre: 'Contrôle les côtés', consigne: 'Mesure AC et BC à la règle et enregistre les deux mesures.', aide: 'Outil « Mesurer ».', fait: (s) => { const c = C(s); return !!c && !!longueur(s, 'A', c.nom) && !!longueur(s, 'B', c.nom); } },
    { id: 'angle', titre: 'Mesure l’angle en C', consigne: 'Mesure l’angle de sommet C (touche A, puis C, puis B) et enregistre.', aide: 'Outil « Mesurer un angle ».', fait: (s) => { const c = C(s); return !!c && !!angle(s, 'A', c.nom, 'B'); } },
  ],
  questions: [
    { id: 'perimetre', question: 'Quel est le périmètre du triangle ABC ?', type: 'nombre', unite: 'cm', tolerance: 0.001, attendu: () => 12, explication: 'Le périmètre est la somme des longueurs des côtés : 5 + 4 + 3 = 12 cm.' },
    { id: 'angle-C', question: 'Combien mesure l’angle en C ?', type: 'nombre', unite: '°', tolerance: 0.001, attendu: (s) => { const c = C(s); return c ? (angle(s, 'A', c.nom, 'B')?.donnees?.valeur ?? null) : null; }, explication: 'Lis le rapporteur au degré.' },
    { id: 'nature', question: 'Le triangle ABC est…', type: 'choix', options: ['isocèle', 'équilatéral', 'rectangle en C', 'quelconque'], correct: 2, explication: 'Son angle en C mesure 90° : il est rectangle en C.' },
  ],
  conclusionAttendue: 'Pour construire un triangle dont on connaît les trois côtés, on trace un côté, puis deux arcs de cercle centrés en ses extrémités, de rayons les deux autres longueurs : le troisième sommet est à leur intersection. Le périmètre est la somme des longueurs des côtés. Un triangle n’existe que si chaque côté est plus petit que la somme des deux autres.',
  defis: [
    {
      id: 'equilateral',
      titre: 'Le triangle équilatéral',
      enonce: 'Construis un point E tel que le triangle ABE soit équilatéral (trois côtés de 5 cm).',
      reussi: (s) => {
        const e = sommet(s, 5, 5);
        return e ? { ok: true, message: `Bravo : ${e.nom} est à 5 cm de A et de B. Ses trois angles mesurent 60°.` } : { ok: false, message: 'Pas encore : il faut un point à 5 cm de A et à 5 cm de B.' };
      },
    },
    {
      id: 'impossible',
      titre: 'Le triangle impossible',
      enonce: 'Essaie de construire un triangle ABF avec AF = 2 cm et BF = 2 cm. Trace les deux cercles, puis vérifie.',
      reussi: (s) => {
        const ok = cercle(s, 'A', 2) && cercle(s, 'B', 2);
        return ok ? { ok: true, message: 'Les deux cercles ne se coupent pas : 2 + 2 = 4 est plus petit que 5. Ce triangle n’existe pas.' } : { ok: false, message: 'Trace d’abord le cercle de centre A et celui de centre B, de rayon 2 cm.' };
      },
    },
  ],
  limites: ['La feuille est parfaite : les cercles se coupent exactement.', 'Le compas se règle au millimètre près.'],
  pistesLibres: ['Construis le symétrique de C par rapport à (AB) : le triangle obtenu est-il le même ?', 'Construis un triangle isocèle de base [AB].'],
  exercicesComplementaires: [
    { titre: 'Périmètre', enonce: 'Un carré a un périmètre de 18 cm. Quelle est la longueur de son côté ?', reponse: '18 ÷ 4 = 4,5 cm.' },
    { titre: 'Existe-t-il ?', enonce: 'Peut-on construire un triangle de côtés 3 cm, 4 cm et 8 cm ?', reponse: 'Non : 3 + 4 = 7 est plus petit que 8.' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.objets ?? '—', m.donnees?.valeur != null ? `${nombreFr(m.donnees.valeur, m.donnees.unite === '°' ? 0 : 1)} ${m.donnees.unite}` : '—']);
    const c = C(s);
    const v = c ? angle(s, 'A', c.nom, 'B')?.donnees?.valeur : null;
    return { colonnes: ['n°', 'Mesure', 'Lecture'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation: v != null ? [`L’angle en C mesure ${v}° : le triangle ${v === 90 ? 'est rectangle en C' : 'n’est pas rectangle en C'}.`] : [] };
  },
  figureAttendue: () => ({
    label: 'Figure attendue : segment AB de 5 cm, arcs de rayons 4 cm (centre A) et 3 cm (centre B), sommet C au point commun',
    note: 'Le troisième sommet est à l’intersection des deux arcs.',
    elements: [
      { t: 'ligne', x1: 40, y1: 100, x2: 165, y2: 100 },
      { t: 'chemin', d: 'M130.6 57.7 A100 100 0 0 0 104.3 23.4', couleur: '#1553c1' },
      { t: 'chemin', d: 'M139.3 29.5 A75 75 0 0 0 103.6 57', couleur: '#1f9d4c' },
      { t: 'chemin', d: 'M40 100 L120 40 L165 100', couleur: '#0a2257' },
      { t: 'point', x: 120, y: 40 },
      { t: 'texte', x: 30, y: 112, s: 'A' },
      { t: 'texte', x: 167, y: 112, s: 'B' },
      { t: 'texte', x: 116, y: 32, s: 'C' },
    ],
  }),
  montageInitial: () => montage(),
  boite: () => ({ ajoutables: ['point', 'regle', 'compasMesure', 'compas', 'longueur', 'angle3'], restrictions: [] }),
};
