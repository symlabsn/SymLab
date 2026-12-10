/**
 * Mathématiques 6e, chapitre G2 « Le cercle » (référentiel `maths-6e`, fascicule ADEM 6e v10.17).
 * Atelier au compas : tracer un cercle de centre et de rayon donnés, mesurer rayon et diamètre,
 * situer des points (sur, à l'intérieur, à l'extérieur du cercle). Contenu original SymLab, à
 * relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import type { Cercle, Figure, Point } from '../models/geometrie/modele';
import { norme } from '../models/geometrie/modele';
import type { MesureGeometrie, ResultatGeometrie } from '../models/geometrie/moteur';
import { nombreFr } from '../core/unites';

export type EtatCercle = EtatSession<Figure, ResultatGeometrie, MesureGeometrie>;

const pt = (id: string, x: number, y: number): Point => ({ id, nom: id, x, y, fixe: true });
const O = { x: 6, y: 5.5 };
const base = { droites: [], instrument: null, outilsUtilises: [], compteur: 0 };

function montageInitial(mode: string, defiId: string | null): Figure {
  if (mode === 'defi' && defiId === 'centre-perdu') {
    // Cercle tracé sans son centre (9 ; 5,5), rayon 3,4 cm ; trois points R, S, T sur le cercle.
    const c: Cercle = { id: 'c0', nom: '(𝒞)', cx: 9, cy: 5.5, r: 3.4, centre: '', fixe: true };
    const sur = (nom: string, deg: number) => pt(nom, 9 + 3.4 * Math.cos((deg * Math.PI) / 180), 5.5 - 3.4 * Math.sin((deg * Math.PI) / 180));
    return { ...base, cercles: [c], points: [sur('R', 150), sur('S', 40), sur('T', -100)] };
  }
  const pts = [pt('O', O.x, O.y), pt('A', O.x + 3, O.y)];
  if (mode === 'defi' && defiId === 'meme-distance') return { ...base, cercles: [], points: pts };
  // M à 2 cm de O, N à 3 cm, P à 4 cm.
  return { ...base, cercles: [], points: [...pts, pt('M', O.x + 1.2, O.y + 1.6), pt('N', O.x - 1.8, O.y - 2.4), pt('P', O.x - 3.2, O.y + 2.4)] };
}

const P = (s: EtatCercle, nom: string) => s.montage.points.find((p) => p.nom === nom) ?? null;
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => norme(a.x - b.x, a.y - b.y);
const longueurs = (s: EtatCercle) => s.mesures.filter((m) => m.donnees?.type === 'longueur');
/** Mesure enregistrée du segment entre deux points nommés (dans un sens ou dans l'autre). */
const mesureDe = (s: EtatCercle, a: string, b: string) => longueurs(s).find((m) => m.donnees!.objets === `[${a}${b}]` || m.donnees!.objets === `[${b}${a}]`) ?? null;
const cercleOA = (s: EtatCercle) => {
  const o = P(s, 'O');
  return o ? (s.montage.cercles.find((c) => dist({ x: c.cx, y: c.cy }, o) < 1e-6 && Math.abs(c.r - 3) < 0.01) ?? null) : null;
};
/** Point B : l'autre extrémité du diamètre issu de A. */
const pointB = (s: EtatCercle) => {
  const a = P(s, 'A');
  const o = P(s, 'O');
  if (!a || !o) return null;
  return s.montage.points.find((p) => Math.abs(dist(p, o) - 3) < 0.02 && Math.abs(dist(p, a) - 6) < 0.05) ?? null;
};
const situation = (s: EtatCercle, nom: string) => {
  const m = mesureDe(s, 'O', nom);
  const v = m?.donnees?.valeur;
  if (v === undefined || v === null) return null;
  return v < 3 ? 0 : v === 3 ? 1 : 2;
};

export const cercle6e: DefinitionExperience<Figure, ResultatGeometrie, MesureGeometrie> = {
  id: 'cercle-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'constructions-geometriques',
  modele: { id: 'constructions-geometriques', version: '1.1.0', documentation: 'docs/lab/modeles/constructions-geometriques.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G2',
  chapitreTitre: 'G2 · Le cercle',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g2-le-cercle',
  titre: 'Tracer un cercle et situer des points',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Qu’ont en commun tous les points d’un cercle, et comment savoir si un point est sur le cercle ?',
  objectifs: [
    'Tracer au compas un cercle de centre et de rayon donnés.',
    'Mesurer un rayon et un diamètre ; relier les deux.',
    'Situer un point par rapport à un cercle en comparant sa distance au centre et le rayon.',
  ],
  competences: ['Utiliser le compas et la règle graduée', 'Contrôler par la mesure', 'Raisonner sur des distances'],
  prerequis: ['Point, droite, segment', 'Mesurer une longueur au millimètre'],
  materiel: [
    { equipement: 'compas', quantite: 1, role: 'Tracer le cercle ; reporter une longueur.' },
    { equipement: 'regle', quantite: 1, role: 'Tracer le diamètre ; mesurer au millimètre.' },
  ],
  securite: ['La pointe du compas pique : manipule-le fermé en dehors des tracés (en classe).'],
  hypothese: {
    question: 'Un point placé à 3 cm du centre d’un cercle de rayon 3 cm est-il sur le cercle ?',
    propositions: ['Oui, toujours.', 'Seulement s’il est sur un diamètre tracé.', 'Je ne sais pas encore.'],
  },
  protocole: [
    { id: 'instruments', titre: 'Découvre les instruments', consigne: 'Touche le compas et la règle dans la trousse pour lire leur mode d’emploi.', aide: 'Leur présentation s’affiche dans le panneau Réglages.', fait: (s) => ['compas', 'regle'].every((x) => s.vus.includes(x)) },
    { id: 'cercle', titre: 'Trace le cercle', consigne: 'Avec le compas, touche O (le centre) puis A : le cercle de centre O passant par A est tracé.', aide: 'Pointe sèche en O, mine en A.', fait: (s) => cercleOA(s) !== null },
    { id: 'rayon', titre: 'Mesure le rayon', consigne: 'Avec l’outil « Mesurer », touche O puis A. Lis la longueur OA et enregistre-la.', aide: 'Un rayon relie le centre à un point du cercle.', fait: (s) => mesureDe(s, 'O', 'A') !== null },
    { id: 'diametre', titre: 'Construis un diamètre', consigne: 'Trace à la règle la droite (OA). Avec l’outil « Point », place le point où elle recoupe le cercle (il s’accroche à l’intersection).', aide: 'Ce point et A sont les extrémités d’un diamètre.', fait: (s) => pointB(s) !== null },
    { id: 'mesure-diametre', titre: 'Mesure le diamètre', consigne: 'Mesure la distance entre A et ce nouveau point, puis enregistre.', aide: 'Outil « Mesurer » : touche A puis le point.', fait: (s) => { const b = pointB(s); return !!b && mesureDe(s, 'A', b.nom) !== null; } },
    { id: 'situer', titre: 'Situe M, N et P', consigne: 'Mesure OM, ON et OP et enregistre chaque mesure. Compare chaque distance au rayon.', aide: 'Plus petite que le rayon : à l’intérieur ; égale : sur le cercle ; plus grande : à l’extérieur.', fait: (s) => ['M', 'N', 'P'].every((n) => mesureDe(s, 'O', n) !== null) },
  ],
  questions: [
    { id: 'rayon', question: 'Quel est le rayon du cercle ?', type: 'nombre', unite: 'cm', tolerance: 0.001, attendu: (s) => mesureDe(s, 'O', 'A')?.donnees?.valeur ?? null, explication: 'Le rayon est la distance du centre à n’importe quel point du cercle.' },
    { id: 'diametre', question: 'Quelle longueur as-tu mesurée pour le diamètre ?', type: 'nombre', unite: 'cm', tolerance: 0.001, attendu: (s) => { const b = pointB(s); return b ? (mesureDe(s, 'A', b.nom)?.donnees?.valeur ?? null) : null; }, explication: 'Le diamètre mesure deux fois le rayon : D = 2 × r.' },
    { id: 'M', question: 'Où se trouve le point M ?', type: 'choix', options: ['à l’intérieur du cercle', 'sur le cercle', 'à l’extérieur du cercle'], correct: 0, explication: 'OM est plus petit que le rayon : M est à l’intérieur du disque.' },
    { id: 'N', question: 'Où se trouve le point N ?', type: 'choix', options: ['à l’intérieur du cercle', 'sur le cercle', 'à l’extérieur du cercle'], correct: 1, explication: 'ON est égal au rayon : N est sur le cercle.' },
    { id: 'P', question: 'Où se trouve le point P ?', type: 'choix', options: ['à l’intérieur du cercle', 'sur le cercle', 'à l’extérieur du cercle'], correct: 2, explication: 'OP est plus grand que le rayon : P est à l’extérieur du cercle.' },
  ],
  conclusionAttendue: 'Le cercle de centre O et de rayon r est formé de tous les points situés à la distance r de O. Un point est sur le cercle si sa distance au centre est égale au rayon, à l’intérieur si elle est plus petite, à l’extérieur si elle est plus grande. Un diamètre mesure deux fois le rayon.',
  defis: [
    {
      id: 'meme-distance',
      titre: 'À 3 cm de O et de A',
      enonce: 'Place un point Q situé à la fois à 3 cm de O et à 3 cm de A. Indice : chaque condition est un cercle.',
      reussi: (s) => {
        const o = P(s, 'O');
        const a = P(s, 'A');
        const q = o && a ? s.montage.points.find((p) => !p.fixe && Math.abs(dist(p, o) - 3) < 0.02 && Math.abs(dist(p, a) - 3) < 0.02) : null;
        return q ? { ok: true, message: `Bravo : ${q.nom} est sur les deux cercles de rayon 3 cm. Le triangle OA${q.nom} a ses trois côtés de 3 cm.` } : { ok: false, message: 'Aucun point n’est encore à 3 cm de O et à 3 cm de A. Trace les deux cercles de rayon 3 cm et place un point à leur intersection.' };
      },
    },
    {
      id: 'centre-perdu',
      titre: 'Le centre perdu',
      enonce: 'Le centre du cercle (𝒞) a été effacé. Retrouve-le avec la règle et le compas : les médiatrices de deux cordes [RS] et [ST] passent par le centre.',
      reussi: (s) => {
        const p = s.montage.points.find((x) => !x.fixe && dist(x, { x: 9, y: 5.5 }) < 0.06);
        return p ? { ok: true, message: `Centre retrouvé : ${p.nom} est à ${nombreFr(3.4, 1)} cm de R, de S et de T.` } : { ok: false, message: 'Pas encore de point au centre. Construis la médiatrice de [RS] et celle de [ST] au compas, puis place le point où elles se coupent.' };
      },
    },
  ],
  limites: [
    'La feuille est parfaite : le compas trace un cercle exact, sans épaisseur de trait.',
    'La règle se lit au millimètre, comme en classe : une distance lue « 3,0 cm » peut différer de quelques centièmes.',
  ],
  pistesLibres: ['Trace plusieurs cercles de même centre (cercles concentriques).', 'Trace deux diamètres et mesure-les.', 'Trace la médiatrice d’une corde et vérifie qu’elle passe par le centre.'],
  exercicesComplementaires: [
    { titre: 'Diamètre', enonce: 'Un cercle a un diamètre de 7,4 cm. Quel est son rayon ?', reponse: '7,4 ÷ 2 = 3,7 cm.' },
    { titre: 'Situer', enonce: 'Un cercle a pour centre K et pour rayon 2,5 cm. KL = 2,4 cm et KJ = 2,6 cm. Situe L et J.', reponse: 'L est à l’intérieur du cercle (2,4 < 2,5) ; J est à l’extérieur (2,6 > 2,5).' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.objets ?? '—', m.donnees?.valeur != null ? `${nombreFr(m.donnees.valeur, 1)} cm` : '—', m.donnees?.objets.includes('O') && m.donnees.valeur != null && !m.donnees.objets.includes('A') ? (m.donnees.valeur < 3 ? 'à l’intérieur' : m.donnees.valeur === 3 ? 'sur le cercle' : 'à l’extérieur') : '']);
    const interpretation: string[] = [];
    const r = mesureDe(s, 'O', 'A')?.donnees?.valeur;
    const b = pointB(s);
    const d = b ? mesureDe(s, 'A', b.nom)?.donnees?.valeur : null;
    if (r && d) interpretation.push(`Diamètre ${nombreFr(d, 1)} cm = 2 × rayon ${nombreFr(r, 1)} cm.`);
    for (const n of ['M', 'N', 'P']) {
      const v = situation(s, n);
      if (v !== null) interpretation.push(`${n} est ${['à l’intérieur du', 'sur le', 'à l’extérieur du'][v]} cercle.`);
    }
    return { colonnes: ['n°', 'Segment', 'Longueur', 'Position par rapport au cercle'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  figureAttendue: (mode, defiId) =>
    mode === 'defi' && defiId === 'centre-perdu'
      ? {
          label: 'Figure attendue : deux cordes du cercle et leurs médiatrices, qui se coupent au centre',
          note: 'La médiatrice d’une corde passe toujours par le centre du cercle.',
          elements: [
            { t: 'cercle', cx: 110, cy: 60, r: 50 },
            { t: 'ligne', x1: 67, y1: 35, x2: 148, y2: 28 },
            { t: 'ligne', x1: 148, y1: 28, x2: 101, y2: 109 },
            { t: 'ligne', x1: 104.5, y1: -2, x2: 113, y2: 95, couleur: '#1f9d4c', pointille: true },
            { t: 'ligne', x1: 70, y1: 37, x2: 170, y2: 95, couleur: '#1f9d4c', pointille: true },
            { t: 'point', x: 110, y: 60 },
          ],
        }
      : {
          label: 'Figure attendue : cercle de centre O passant par A, diamètre [AB], points M à l’intérieur, N sur le cercle, P à l’extérieur',
          note: 'Tous les points du cercle sont à la même distance du centre : le rayon.',
          elements: [
            { t: 'cercle', cx: 100, cy: 60, r: 42 },
            { t: 'ligne', x1: 58, y1: 60, x2: 142, y2: 60, couleur: '#c0392b' },
            { t: 'point', x: 100, y: 60 },
            { t: 'texte', x: 96, y: 74, s: 'O' },
            { t: 'texte', x: 146, y: 64, s: 'A' },
            { t: 'texte', x: 46, y: 64, s: 'B' },
            { t: 'point', x: 112, y: 40 },
            { t: 'texte', x: 116, y: 40, s: 'M' },
            { t: 'point', x: 75, y: 26 },
            { t: 'texte', x: 66, y: 22, s: 'N' },
            { t: 'point', x: 55, y: 100 },
            { t: 'texte', x: 44, y: 110, s: 'P' },
          ],
        },
  montageInitial: (mode, defiId) => montageInitial(mode, defiId),
  boite: (mode, defiId) => ({
    ajoutables: mode === 'defi' && defiId === 'centre-perdu' ? ['point', 'regle', 'compas'] : ['point', 'regle', 'compas', 'longueur'],
    restrictions: mode === 'defi' && defiId === 'centre-perdu' ? ['sans-mesure'] : [],
  }),
};
