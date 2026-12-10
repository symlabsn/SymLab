/**
 * Mathématiques 6e, chapitre G4 « Symétrie orthogonale par rapport à une droite donnée »
 * (référentiel `maths-6e`, fascicule ADEM 6e v10.17). Atelier : construire le symétrique d'un
 * point à l'équerre et au compas, puis d'un triangle ; constater que les longueurs se conservent.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import type { Droite, Figure, Point } from '../models/geometrie/modele';
import { norme, projete } from '../models/geometrie/modele';
import type { MesureGeometrie, ResultatGeometrie } from '../models/geometrie/moteur';
import { nombreFr } from '../core/unites';

type Etat = EtatSession<Figure, ResultatGeometrie, MesureGeometrie>;

// Axe (d) légèrement incliné : la symétrie ne se « devine » pas au quadrillage.
const AXE: Droite = { id: 'd', nom: '(d)', x: 9.4, y: 0.5, dx: 0.1, dy: 0.995, outil: 'enonce', appuis: [], fixe: true };
const n = Math.hypot(AXE.dx, AXE.dy);
AXE.dx /= n;
AXE.dy /= n;
const pt = (id: string, x: number, y: number): Point => ({ id, nom: id, x, y, fixe: true });
const base = { cercles: [], instrument: null, outilsUtilises: [], compteur: 0 };

export const symetrique = (p: { x: number; y: number }, d: Droite = AXE) => {
  const h = projete(p, d);
  return { x: 2 * h.x - p.x, y: 2 * h.y - p.y };
};

function montageInitial(mode: string, defiId: string | null): Figure {
  if (mode === 'defi' && defiId === 'axe-cache') {
    const E = pt('E', 5, 3);
    const s = symetrique(E);
    return { ...base, droites: [], points: [E, pt('F', s.x, s.y)] };
  }
  if (mode === 'defi' && defiId === 'compas-seul') return { ...base, droites: [AXE], points: [pt('A', 6, 4.5)] };
  return { ...base, droites: [AXE], points: [pt('A', 6, 3), pt('B', 4, 7.5), pt('C', 7.5, 8.5)] };
}

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => norme(a.x - b.x, a.y - b.y);
const P = (s: Etat, nom: string) => s.montage.points.find((p) => p.nom === nom) ?? null;
/** Point construit (non donné) proche d'une position. */
const pointEn = (s: Etat, c: { x: number; y: number }, tol = 0.02) => s.montage.points.find((p) => !p.fixe && dist(p, c) < tol) ?? null;
const image = (s: Etat, nom: string) => {
  const p = P(s, nom);
  return p ? pointEn(s, symetrique(p)) : null;
};
const pied = (s: Etat) => {
  const a = P(s, 'A');
  return a ? pointEn(s, projete(a, AXE), 0.01) : null;
};
const mesure = (s: Etat, a: string, b: string) => s.mesures.find((m) => m.donnees?.type === 'longueur' && (m.donnees.objets === `[${a}${b}]` || m.donnees.objets === `[${b}${a}]`)) ?? null;

export const symetrie6e: DefinitionExperience<Figure, ResultatGeometrie, MesureGeometrie> = {
  id: 'symetrie-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'constructions-geometriques',
  modele: { id: 'constructions-geometriques', version: '1.1.0', documentation: 'docs/lab/modeles/constructions-geometriques.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G4',
  chapitreTitre: 'G4 · Symétrie orthogonale par rapport à une droite donnée',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g4-symetrie-orthogonale-par-rapport-a-une-droite-donnee',
  titre: 'Construire le symétrique d’un point et d’un triangle',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment construire exactement le symétrique d’une figure par rapport à une droite, et que conserve la symétrie ?',
  objectifs: [
    'Construire le symétrique d’un point à l’équerre et au compas.',
    'Reconnaître que l’axe est la médiatrice du segment qui joint un point à son symétrique.',
    'Constater que la symétrie conserve les longueurs.',
  ],
  competences: ['Suivre un programme de construction', 'Utiliser équerre et compas', 'Contrôler par la mesure'],
  prerequis: ['Tracer une perpendiculaire (G3)', 'Tracer un cercle (G2)'],
  materiel: [
    { equipement: 'equerre', quantite: 1, role: 'Tracer la perpendiculaire à l’axe passant par le point.' },
    { equipement: 'compas', quantite: 1, role: 'Reporter la distance de l’autre côté de l’axe.' },
    { equipement: 'regle', quantite: 1, role: 'Tracer et mesurer.' },
  ],
  securite: ['La pointe du compas pique : manipule-le fermé en dehors des tracés (en classe).'],
  hypothese: {
    question: 'Le symétrique de A par rapport à (d) est-il à la même distance de (d) que A ?',
    propositions: ['Oui, de l’autre côté, sur la perpendiculaire.', 'Non, il est plus loin.', 'Il est sur (d).'],
  },
  protocole: [
    { id: 'instruments', titre: 'Découvre les instruments', consigne: 'Touche l’équerre, le compas et la règle dans la trousse.', aide: 'Leur mode d’emploi s’affiche dans le panneau Réglages.', fait: (s) => ['equerre', 'compas', 'regle'].every((x) => s.vus.includes(x)) },
    { id: 'perpendiculaire', titre: 'Trace la perpendiculaire', consigne: 'Avec l’équerre, touche (d) puis A : la perpendiculaire à (d) passant par A est tracée.', aide: 'Le symétrique de A sera sur cette droite.', fait: (s) => { const a = P(s, 'A'); return !!a && s.montage.droites.some((x) => x.outil === 'equerre' && Math.abs((a.x - x.x) * x.dy - (a.y - x.y) * x.dx) < 1e-6); } },
    { id: 'pied', titre: 'Marque le point H', consigne: 'Avec l’outil « Point », place le point où la perpendiculaire coupe (d).', aide: 'Le point s’accroche à l’intersection.', fait: (s) => pied(s) !== null },
    { id: 'report', titre: 'Reporte la distance', consigne: 'Au compas, touche ce point puis A : le cercle passe par A et recoupe la perpendiculaire de l’autre côté de (d).', aide: 'Pointe sèche sur (d), mine sur A.', fait: (s) => { const h = pied(s); return !!h && s.montage.cercles.some((c) => c.centre === h.id); } },
    { id: 'image-A', titre: 'Place A′', consigne: 'Place le point où le cercle recoupe la perpendiculaire, de l’autre côté de (d) : c’est le symétrique de A.', aide: 'Outil « Point » sur l’intersection.', fait: (s) => image(s, 'A') !== null },
    { id: 'distances', titre: 'Compare les distances', consigne: 'Mesure la distance de A au point de (d), puis celle du point de (d) au symétrique. Enregistre les deux.', aide: 'Outil « Mesurer ».', fait: (s) => { const h = pied(s); const a2 = image(s, 'A'); return !!h && !!a2 && !!mesure(s, 'A', h.nom) && !!mesure(s, h.nom, a2.nom); } },
    { id: 'triangle', titre: 'Construis les symétriques de B et C', consigne: 'Recommence pour B et pour C.', aide: 'Équerre, point au pied, compas, point.', fait: (s) => image(s, 'B') !== null && image(s, 'C') !== null },
    { id: 'longueurs', titre: 'Compare AB et son image', consigne: 'Mesure AB, puis la longueur entre les symétriques de A et de B. Enregistre les deux.', aide: 'La symétrie conserve les longueurs.', fait: (s) => { const a2 = image(s, 'A'); const b2 = image(s, 'B'); return !!a2 && !!b2 && !!mesure(s, 'A', 'B') && !!mesure(s, a2.nom, b2.nom); } },
  ],
  questions: [
    { id: 'AB', question: 'Quelle longueur as-tu mesurée pour AB ?', type: 'nombre', unite: 'cm', tolerance: 0.001, attendu: (s) => mesure(s, 'A', 'B')?.donnees?.valeur ?? null, explication: 'Lis la règle au millimètre.' },
    { id: 'image-AB', question: 'Et pour le segment image de [AB] ?', type: 'nombre', unite: 'cm', tolerance: 0.001, attendu: (s) => { const a2 = image(s, 'A'); const b2 = image(s, 'B'); return a2 && b2 ? (mesure(s, a2.nom, b2.nom)?.donnees?.valeur ?? null) : null; }, explication: 'La même longueur : la symétrie conserve les longueurs.' },
    { id: 'axe', question: 'Pour le segment qui joint A à son symétrique, la droite (d) est…', type: 'choix', options: ['une droite quelconque qui le coupe', 'sa médiatrice', 'parallèle à lui'], correct: 1, explication: '(d) est perpendiculaire au segment et passe par son milieu : c’est sa médiatrice.' },
  ],
  conclusionAttendue: 'Le symétrique A′ de A par rapport à (d) est sur la perpendiculaire à (d) passant par A, de l’autre côté, à la même distance de (d) : (d) est la médiatrice de [AA′]. La symétrie orthogonale conserve les longueurs (et les angles) : le triangle image a les mêmes mesures.',
  defis: [
    {
      id: 'axe-cache',
      titre: 'L’axe caché',
      enonce: 'F est le symétrique de E par rapport à une droite effacée. Retrouve l’axe : trace-le à la règle.',
      reussi: (s) => {
        const ok = s.montage.droites.some((x) => Math.abs(x.dx * AXE.dy - x.dy * AXE.dx) < 1e-3 && Math.abs((AXE.x - x.x) * x.dy - (AXE.y - x.y) * x.dx) < 0.02);
        return ok ? { ok: true, message: 'Axe retrouvé : c’est la médiatrice de [EF].' } : { ok: false, message: 'Pas encore : l’axe est la médiatrice de [EF]. Construis-la au compas, puis trace-la à la règle.' };
      },
    },
    {
      id: 'compas-seul',
      titre: 'Au compas seulement',
      enonce: 'Construis le symétrique de A par rapport à (d) sans équerre : place deux points sur (d) et trace deux cercles passant par A.',
      reussi: (s) => {
        const a = P(s, 'A');
        const a2 = a ? pointEn(s, symetrique(a)) : null;
        const triche = s.montage.outilsUtilises.some((o) => o === 'equerre' || o === 'parallele');
        return a2 && !triche ? { ok: true, message: `Bravo : ${a2.nom} est à la même distance que A de chacun des deux points de (d).` } : { ok: false, message: triche ? 'L’équerre a été utilisée : recommence au compas seulement.' : 'Le symétrique de A n’est pas encore placé.' };
      },
    },
  ],
  limites: ['La feuille est parfaite : les instruments du modèle tracent exactement, sans épaisseur de trait.', 'La règle se lit au millimètre.'],
  pistesLibres: ['Construis le symétrique d’un point situé sur (d) : que remarques-tu ?', 'Mesure un angle du triangle et l’angle image (rapporteur).'],
  exercicesComplementaires: [
    { titre: 'Point sur l’axe', enonce: 'Quel est le symétrique d’un point M situé sur l’axe (d) ?', reponse: 'M lui-même : un point de l’axe est son propre symétrique.' },
    { titre: 'Longueur', enonce: '[KL] mesure 4,7 cm. Combien mesure son symétrique [K′L′] ?', reponse: '4,7 cm : la symétrie conserve les longueurs.' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.objets ?? '—', m.donnees?.valeur != null ? `${nombreFr(m.donnees.valeur, 1)} ${m.donnees.unite}` : '—']);
    const interpretation: string[] = [];
    const a2 = image(s, 'A');
    const b2 = image(s, 'B');
    const ab = mesure(s, 'A', 'B')?.donnees?.valeur;
    const ab2 = a2 && b2 ? mesure(s, a2.nom, b2.nom)?.donnees?.valeur : null;
    if (ab != null && ab2 != null) interpretation.push(`AB = ${nombreFr(ab, 1)} cm et son image ${nombreFr(ab2, 1)} cm : ${ab === ab2 ? 'les longueurs sont conservées' : 'vérifie tes points'}.`);
    return { colonnes: ['n°', 'Segment', 'Longueur'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  figureAttendue: () => ({
    label: 'Figure attendue : triangle ABC, axe (d), triangle symétrique A′B′C′, perpendiculaire codée de A à A′',
    note: 'Chaque point et son symétrique sont sur une même perpendiculaire à (d), à égale distance de (d).',
    elements: [
      { t: 'ligne', x1: 110, y1: 2, x2: 110, y2: 118 },
      { t: 'texte', x: 114, y: 14, s: '(d)' },
      { t: 'chemin', d: 'M70 30 L50 85 L88 95 Z', couleur: '#1553c1' },
      { t: 'chemin', d: 'M150 30 L170 85 L132 95 Z', couleur: '#1f9d4c' },
      { t: 'ligne', x1: 70, y1: 30, x2: 150, y2: 30, couleur: '#c0392b', pointille: true },
      { t: 'chemin', d: 'M110 30 L110 36 L116 36 L116 30', couleur: '#c0392b' },
      { t: 'texte', x: 62, y: 26, s: 'A' },
      { t: 'texte', x: 152, y: 26, s: 'A′' },
      { t: 'texte', x: 40, y: 90, s: 'B' },
      { t: 'texte', x: 172, y: 90, s: 'B′' },
      { t: 'texte', x: 86, y: 106, s: 'C' },
      { t: 'texte', x: 126, y: 106, s: 'C′' },
    ],
  }),
  montageInitial: (mode, defiId) => montageInitial(mode, defiId),
  boite: (mode, defiId) => {
    const tous = ['point', 'regle', 'equerre', 'compas', 'longueur', 'rapporteur', 'distance'];
    if (mode === 'defi' && defiId === 'compas-seul') return { ajoutables: ['point', 'regle', 'compas'], restrictions: ['sans-equerre'] };
    if (mode === 'defi' && defiId === 'axe-cache') return { ajoutables: ['point', 'regle', 'compas'], restrictions: ['sans-mesure'] };
    return { ajoutables: tous, restrictions: [] };
  },
};
