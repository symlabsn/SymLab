/**
 * Mathématiques 6e, chapitre G5 « Angles » (référentiel `maths-6e`, fascicule ADEM 6e v10.17).
 * Atelier au rapporteur : mesurer un angle, reconnaître sa nature, construire un angle de mesure
 * donnée et sa bissectrice ; défi de la somme des angles d'un triangle. Contenu original SymLab,
 * à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import type { Droite, Figure, Point } from '../models/geometrie/modele';
import { angleDroites, passePar } from '../models/geometrie/modele';
import type { MesureGeometrie, ResultatGeometrie } from '../models/geometrie/moteur';
import { nombreFr } from '../core/unites';

type Etat = EtatSession<Figure, ResultatGeometrie, MesureGeometrie>;

const pt = (id: string, x: number, y: number): Point => ({ id, nom: id, x, y, fixe: true });
const base = { cercles: [], instrument: null, outilsUtilises: [], compteur: 0 };
const rad = (d: number) => (d * Math.PI) / 180;
// Angle AOC de 125° (obtus).
const O = { x: 3, y: 8 };
const C = { x: O.x + 3.5 * Math.cos(rad(125)), y: O.y - 3.5 * Math.sin(rad(125)) };
// Triangle DEF : 60° en D, 45° en E, donc 75° en F.
const F = { x: 2 + 5.8564 * 0.5, y: 9 - 5.8564 * Math.sin(rad(60)) };
const D_DEFI: Droite = { id: 'd', nom: '(d)', x: 2, y: 8, dx: 1, dy: 0, outil: 'enonce', appuis: [], fixe: true };

/** Côté donné par l'énoncé : demi-droite d'origine `o` passant par `a`. */
function demi(id: string, nom: string, o: { x: number; y: number }, a: { x: number; y: number }): Droite {
  const l = Math.hypot(a.x - o.x, a.y - o.y);
  return { id, nom, x: o.x, y: o.y, dx: (a.x - o.x) / l, dy: (a.y - o.y) / l, outil: 'enonce', appuis: [], fixe: true, demi: true };
}

function montageInitial(mode: string, defiId: string | null): Figure {
  if (mode === 'defi' && defiId === 'triangle') {
    const Dp = { x: 2, y: 9 };
    const Ep = { x: 10, y: 9 };
    const seg = (id: string, nom: string, a: { x: number; y: number }, b: { x: number; y: number }) => ({ ...demi(id, nom, a, b), jusqua: b });
    return { ...base, droites: [seg('de', '[DE]', Dp, Ep), seg('ef', '[EF]', Ep, F), seg('fd', '[FD]', F, Dp)], points: [pt('D', 2, 9), pt('E', 10, 9), pt('F', F.x, F.y)] };
  }
  if (mode === 'defi' && defiId === 'angle-droit') return { ...base, droites: [D_DEFI], points: [pt('K', 9, 8), pt('L', 14, 8)] };
  const cotes: Droite[] = [demi('oa', '[OA)', O, { x: O.x + 4, y: O.y }), demi('oc', '[OC)', O, C), demi('st', '[ST)', { x: 10, y: 10 }, { x: 15, y: 10 })];
  return { ...base, droites: cotes, points: [pt('O', O.x, O.y), pt('A', O.x + 4, O.y), pt('C', C.x, C.y), pt('S', 10, 10), pt('T', 15, 10)] };
}

const angles = (s: Etat) => s.mesures.filter((m) => m.donnees?.type === 'angle' && m.donnees.objets.startsWith('angle ') && m.donnees.valeur !== null);
/** Mesure enregistrée de l'angle de sommet `o` entre les points `a` et `b` (dans un sens ou l'autre). */
const angle = (s: Etat, a: string, o: string, b: string) => angles(s).find((m) => m.donnees!.objets === `angle ${a}${o}${b}` || m.donnees!.objets === `angle ${b}${o}${a}`) ?? null;
const P = (s: Etat, nom: string) => s.montage.points.find((p) => p.nom === nom) ?? null;
/** Côté construit au rapporteur depuis S, à `deg` degrés de [ST). */
const cote = (s: Etat, deg: number) => {
  const S = P(s, 'S');
  const T = P(s, 'T');
  if (!S || !T) return null;
  const ref: Droite = { id: 'st', nom: '', x: S.x, y: S.y, dx: 1, dy: 0, outil: 'enonce', appuis: [] };
  return s.montage.droites.find((d) => d.outil === 'rapporteur' && passePar(d, S) && Math.abs(angleDroites(d, ref) - Math.min(deg, 180 - deg)) < 1e-6) ?? null;
};
const extremite = (s: Etat, d: Droite | null) => (d ? (s.montage.points.find((p) => p.id === d.appuis[1]) ?? null) : null);

export const angles6e: DefinitionExperience<Figure, ResultatGeometrie, MesureGeometrie> = {
  id: 'angles-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'constructions-geometriques',
  modele: { id: 'constructions-geometriques', version: '1.1.0', documentation: 'docs/lab/modeles/constructions-geometriques.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G5',
  chapitreTitre: 'G5 · Angles',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g5-angles',
  titre: 'Mesurer et construire des angles au rapporteur',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment mesurer un angle, reconnaître sa nature et construire un angle de mesure donnée ?',
  objectifs: ['Mesurer un angle au rapporteur, au degré près.', 'Reconnaître un angle aigu, droit, obtus ou plat.', 'Construire un angle de mesure donnée et sa bissectrice.', 'Découvrir la somme des angles d’un triangle (défi).'],
  competences: ['Utiliser le rapporteur', 'Contrôler une construction par la mesure', 'Calculer avec des mesures d’angles'],
  prerequis: ['Point, droite, demi-droite', 'Angle droit (équerre)'],
  materiel: [
    { equipement: 'rapporteur', quantite: 1, role: 'Mesurer un angle au degré ; construire un angle de mesure donnée.' },
    { equipement: 'regle', quantite: 1, role: 'Tracer les côtés.' },
  ],
  securite: [],
  hypothese: { question: 'L’angle AOC te paraît-il plus petit ou plus grand qu’un angle droit ?', propositions: ['Plus petit (aigu)', 'Égal (droit)', 'Plus grand (obtus)'] },
  protocole: [
    { id: 'rapporteur', titre: 'Découvre le rapporteur', consigne: 'Touche « Mesurer un angle » dans la trousse et lis le mode d’emploi du rapporteur.', aide: 'Le centre du rapporteur se place sur le sommet, le zéro sur un côté.', fait: (s) => s.vus.includes('rapporteur') },
    { id: 'mesurer', titre: 'Mesure l’angle AOC', consigne: 'Avec « Mesurer un angle », touche A, puis le sommet O, puis C. Lis la mesure et enregistre-la.', aide: 'Le sommet se touche toujours en deuxième.', fait: (s) => angle(s, 'A', 'O', 'C') !== null },
    { id: 'construire', titre: 'Construis un angle de 50°', consigne: 'Choisis « Construire un angle », règle la mesure sur 50° dans Réglages, puis touche le sommet S et le point T.', aide: 'Le second côté est tracé au rapporteur, à 50° de [ST).', fait: (s) => cote(s, 50) !== null },
    { id: 'verifier', titre: 'Vérifie ta construction', consigne: 'Mesure l’angle construit (T, S, puis le nouveau point) et enregistre la mesure.', aide: 'Tu dois lire 50°.', fait: (s) => { const b = extremite(s, cote(s, 50)); return !!b && angle(s, 'T', 'S', b.nom)?.donnees?.valeur === 50; } },
    { id: 'bissectrice', titre: 'Trace la bissectrice', consigne: 'Construis depuis S un angle de 25° à partir de [ST) : ce côté partage l’angle de 50° en deux angles égaux.', aide: 'Règle la mesure sur 25°, puis touche S et T.', fait: (s) => cote(s, 25) !== null },
    { id: 'moities', titre: 'Contrôle les deux moitiés', consigne: 'Mesure l’angle entre la bissectrice et le côté à 50°, puis enregistre.', aide: 'Les deux angles doivent mesurer 25°.', fait: (s) => { const b = extremite(s, cote(s, 50)); const m = extremite(s, cote(s, 25)); return !!b && !!m && angle(s, m.nom, 'S', b.nom)?.donnees?.valeur === 25; } },
  ],
  questions: [
    { id: 'AOC', question: 'Combien mesure l’angle AOC ?', type: 'nombre', unite: '°', tolerance: 0.001, attendu: (s) => angle(s, 'A', 'O', 'C')?.donnees?.valeur ?? null, explication: 'Lis la graduation qui part de zéro sur le côté [OA).' },
    { id: 'nature', question: 'Quelle est la nature de l’angle AOC ?', type: 'choix', options: ['aigu', 'droit', 'obtus', 'plat'], correct: 2, explication: 'Il mesure entre 90° et 180° : il est obtus.' },
    { id: 'supplementaire', question: 'Quelle est la mesure de son supplémentaire ?', type: 'nombre', unite: '°', tolerance: 0.001, attendu: (s) => { const v = angle(s, 'A', 'O', 'C')?.donnees?.valeur; return v == null ? null : 180 - v; }, explication: 'Deux angles supplémentaires ont pour somme 180°.' },
    { id: 'complementaire', question: 'Quelle est la mesure du complémentaire de l’angle de 50° ?', type: 'nombre', unite: '°', tolerance: 0.001, attendu: () => 40, explication: 'Deux angles complémentaires ont pour somme 90° : 90 − 50 = 40°.' },
  ],
  conclusionAttendue: 'Un angle se mesure au rapporteur en degrés : le centre sur le sommet, le zéro sur un côté. Un angle est aigu (moins de 90°), droit (90°), obtus (entre 90° et 180°) ou plat (180°). La bissectrice partage un angle en deux angles de même mesure.',
  defis: [
    {
      id: 'triangle',
      titre: 'Les angles du triangle',
      enonce: 'Mesure les trois angles du triangle DEF et enregistre chaque mesure. Que vaut leur somme ?',
      reussi: (s) => {
        const d = angle(s, 'E', 'D', 'F')?.donnees?.valeur;
        const e = angle(s, 'D', 'E', 'F')?.donnees?.valeur;
        const f = angle(s, 'D', 'F', 'E')?.donnees?.valeur;
        if (d == null || e == null || f == null) return { ok: false, message: 'Il manque au moins une des trois mesures (sommet D, E puis F).' };
        return { ok: d + e + f === 180, message: `${d}° + ${e}° + ${f}° = ${d + e + f}°. Dans tout triangle, la somme des angles vaut 180°.` };
      },
    },
    {
      id: 'angle-droit',
      titre: 'Un angle droit sans équerre',
      enonce: 'Construis au rapporteur la perpendiculaire à (d) passant par K.',
      reussi: (s) => {
        const K = P(s, 'K');
        const ok = !!K && s.montage.droites.some((x) => x.outil === 'rapporteur' && passePar(x, K) && Math.abs(angleDroites(x, D_DEFI) - 90) < 1e-6);
        return ok ? { ok: true, message: 'Bravo : un angle de 90° construit au rapporteur donne une perpendiculaire.' } : { ok: false, message: 'Pas encore : règle la mesure sur 90°, touche K puis L.' };
      },
    },
  ],
  limites: ['Le rapporteur se lit au degré près, comme en classe.', 'La feuille est parfaite : les côtés construits sont exacts.'],
  pistesLibres: ['Construis un angle plat (180°).', 'Construis deux angles adjacents complémentaires (par exemple 35° et 55°).'],
  exercicesComplementaires: [
    { titre: 'Supplémentaire', enonce: 'Un angle mesure 73°. Quelle est la mesure de son supplémentaire ? de son complémentaire ?', reponse: '180 − 73 = 107° ; 90 − 73 = 17°.' },
    { titre: 'Triangle', enonce: 'Dans un triangle, deux angles mesurent 48° et 67°. Combien mesure le troisième ?', reponse: '180 − (48 + 67) = 65°.' },
  ],
  analyse: (s) => {
    const nature = (v: number) => (v < 90 ? 'aigu' : v === 90 ? 'droit' : v < 180 ? 'obtus' : 'plat');
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.objets ?? '—', m.donnees?.valeur != null ? `${nombreFr(m.donnees.valeur, m.donnees.unite === '°' ? 0 : 1)} ${m.donnees.unite}` : '—', m.donnees?.unite === '°' && m.donnees.valeur != null ? nature(m.donnees.valeur) : '']);
    const v = angle(s, 'A', 'O', 'C')?.donnees?.valeur;
    return { colonnes: ['n°', 'Angle', 'Mesure', 'Nature'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation: v != null ? [`L’angle AOC mesure ${v}° : il est ${nature(v)}.`] : [] };
  },
  figureAttendue: (mode, defiId) =>
    mode === 'defi' && defiId === 'triangle'
      ? { label: 'Triangle DEF et ses trois angles', note: 'Mesure chaque angle en plaçant le centre du rapporteur sur le sommet.', elements: [{ t: 'chemin', d: 'M30 100 L190 100 L89 0 Z' }, { t: 'texte', x: 18, y: 112, s: 'D' }, { t: 'texte', x: 192, y: 112, s: 'E' }, { t: 'texte', x: 92, y: 12, s: 'F' }] }
      : {
          label: 'Figure attendue : angle AOC obtus ; angle TSB de 50° et sa bissectrice',
          note: 'La bissectrice partage l’angle en deux angles égaux.',
          elements: [
            { t: 'ligne', x1: 50, y1: 95, x2: 100, y2: 95 },
            { t: 'ligne', x1: 50, y1: 95, x2: 25, y2: 55 },
            { t: 'texte', x: 44, y: 110, s: 'O' },
            { t: 'texte', x: 98, y: 108, s: 'A' },
            { t: 'texte', x: 16, y: 52, s: 'C' },
            { t: 'ligne', x1: 130, y1: 95, x2: 210, y2: 95 },
            { t: 'ligne', x1: 130, y1: 95, x2: 175, y2: 41, couleur: '#1553c1' },
            { t: 'ligne', x1: 130, y1: 95, x2: 195, y2: 65, couleur: '#1f9d4c', pointille: true },
            { t: 'texte', x: 124, y: 110, s: 'S' },
            { t: 'texte', x: 204, y: 108, s: 'T' },
          ],
        },
  montageInitial: (mode, defiId) => montageInitial(mode, defiId),
  boite: (mode, defiId) => {
    if (mode === 'defi' && defiId === 'angle-droit') return { ajoutables: ['point', 'construireAngle', 'angle3', 'rapporteur'], restrictions: ['sans-equerre'] };
    return { ajoutables: ['point', 'regle', 'angle3', 'construireAngle', 'longueur'], restrictions: [] };
  },
};
