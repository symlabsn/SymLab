/**
 * Mathématiques 6e, chapitre G1 « Introduction à la géométrie » (référentiel `maths-6e`,
 * fascicule ADEM 6e v10.17). Atelier : droite passant par deux points, points alignés,
 * appartenance à une droite ou à un segment, milieu d'un segment. Contenu original SymLab, à
 * relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import type { Figure, Point } from '../models/geometrie/modele';
import { norme, passePar } from '../models/geometrie/modele';
import type { MesureGeometrie, ResultatGeometrie } from '../models/geometrie/moteur';
import { nombreFr } from '../core/unites';

type Etat = EtatSession<Figure, ResultatGeometrie, MesureGeometrie>;

const pt = (id: string, x: number, y: number): Point => ({ id, nom: id, x, y, fixe: true });
const base = { droites: [], cercles: [], instrument: null, outilsUtilises: [], compteur: 0 };
// A et B à 6 cm l'un de l'autre, direction (0,8 ; −0,6). C est sur (AB) au-delà de B ; D ne l'est pas.
const A0 = { x: 3, y: 9 };
const B0 = { x: A0.x + 6 * 0.8, y: A0.y - 6 * 0.6 };
const C0 = { x: A0.x + 9.5 * 0.8, y: A0.y - 9.5 * 0.6 };
const D0 = { x: 12, y: 7 };
const MILIEU = { x: (A0.x + B0.x) / 2, y: (A0.y + B0.y) / 2 };

function montageInitial(mode: string, defiId: string | null): Figure {
  if (mode === 'defi' && defiId === 'six-droites') return { ...base, points: [pt('P', 4, 3), pt('Q', 13, 2.5), pt('R', 14, 9), pt('S', 5, 8.5)] };
  return { ...base, points: [pt('A', A0.x, A0.y), pt('B', B0.x, B0.y), pt('C', C0.x, C0.y), pt('D', D0.x, D0.y)] };
}

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => norme(a.x - b.x, a.y - b.y);
const P = (s: Etat, nom: string) => s.montage.points.find((p) => p.nom === nom) ?? null;
const droiteAB = (s: Etat) => s.montage.droites.find((d) => passePar(d, A0) && passePar(d, B0)) ?? null;
const milieu = (s: Etat) => s.montage.points.find((p) => !p.fixe && dist(p, MILIEU) < 0.02) ?? null;
const longueur = (s: Etat, a: string, b: string) => s.mesures.find((m) => m.donnees?.type === 'longueur' && (m.donnees.objets === `[${a}${b}]` || m.donnees.objets === `[${b}${a}]`)) ?? null;
/** Point placé sur (AB) mais hors du segment [AB]. */
const horsSegment = (s: Etat) => {
  const d = droiteAB(s);
  if (!d) return null;
  return s.montage.points.find((p) => !p.fixe && passePar(d, p) && Math.abs(dist(p, A0) + dist(p, B0) - 6) > 0.05) ?? null;
};

export const alignement6e: DefinitionExperience<Figure, ResultatGeometrie, MesureGeometrie> = {
  id: 'alignement-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'constructions-geometriques',
  modele: { id: 'constructions-geometriques', version: '1.1.0', documentation: 'docs/lab/modeles/constructions-geometriques.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G1',
  chapitreTitre: 'G1 · Introduction à la géométrie',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g1-introduction-a-la-geometrie',
  titre: 'Droites, points alignés et milieu d’un segment',
  dureeMinutes: 30,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment savoir si des points sont alignés, et comment placer exactement le milieu d’un segment ?',
  objectifs: ['Tracer la droite qui passe par deux points.', 'Reconnaître des points alignés.', 'Distinguer droite et segment : appartenir à (AB) mais pas à [AB].', 'Placer le milieu d’un segment et le vérifier par la mesure.'],
  competences: ['Utiliser la règle', 'Employer les notations (AB), [AB], AB', 'Contrôler par la mesure'],
  prerequis: ['Mesurer une longueur au millimètre'],
  materiel: [
    { equipement: 'regle', quantite: 1, role: 'Tracer une droite ; mesurer au millimètre.' },
    { equipement: 'compas', quantite: 1, role: 'Reporter une longueur sur une droite.' },
  ],
  securite: [],
  hypothese: { question: 'À l’œil, lequel des points C et D est sur la droite (AB) ?', propositions: ['C', 'D', 'les deux', 'aucun'] },
  protocole: [
    { id: 'regle', titre: 'Découvre la règle', consigne: 'Touche la règle dans la trousse pour lire son mode d’emploi.', aide: 'Il s’affiche dans Réglages.', fait: (s) => s.vus.includes('regle') },
    { id: 'droite', titre: 'Trace la droite (AB)', consigne: 'Avec la règle, touche A puis B : la droite (AB) est tracée. Par deux points passe une seule droite.', aide: 'Une droite n’a pas d’extrémités : elle sort de la feuille.', fait: (s) => droiteAB(s) !== null },
    { id: 'alignes', titre: 'Observe C et D', consigne: 'Regarde quels points la droite (AB) traverse. Pour en être sûr, trace aussi (AC) : si elle se confond avec (AB), A, B et C sont alignés.', aide: 'Règle : touche A puis C.', fait: (s) => { const a = P(s, 'A'); const c = P(s, 'C'); return !!a && !!c && s.montage.droites.some((d) => passePar(d, a) && passePar(d, c)); } },
    { id: 'milieu', titre: 'Place le milieu de [AB]', consigne: 'Mesure AB, règle le compas sur la moitié, pointe en A : place M où l’arc coupe [AB].', aide: 'Outils « Mesurer », « Compas réglé », puis « Point ».', fait: (s) => milieu(s) !== null },
    { id: 'verifier', titre: 'Vérifie : AM = MB', consigne: 'Mesure AM et MB et enregistre les deux mesures.', aide: 'Le milieu est à égale distance des extrémités.', fait: (s) => { const m = milieu(s); return !!m && !!longueur(s, 'A', m.nom) && !!longueur(s, m.nom, 'B'); } },
    { id: 'hors-segment', titre: 'Sur la droite, hors du segment', consigne: 'Place un point E sur (AB) mais en dehors du segment [AB].', aide: 'Outil « Point » sur la droite, au-delà de A ou de B.', fait: (s) => horsSegment(s) !== null },
  ],
  questions: [
    { id: 'alignes', question: 'Quels points sont alignés avec A et B ?', type: 'choix', options: ['C seulement', 'D seulement', 'C et D', 'aucun'], correct: 0, explication: 'C est sur (AB) : A, B et C sont alignés. D n’est pas sur (AB).' },
    { id: 'AM', question: 'Combien mesure AM ?', type: 'nombre', unite: 'cm', tolerance: 0.001, attendu: (s) => { const m = milieu(s); return m ? (longueur(s, 'A', m.nom)?.donnees?.valeur ?? null) : null; }, explication: 'AM = AB ÷ 2 = 6 ÷ 2 = 3 cm.' },
    { id: 'appartient', question: 'Le point E appartient…', type: 'choix', options: ['à la droite (AB) et au segment [AB]', 'à la droite (AB) mais pas au segment [AB]', 'ni à l’un ni à l’autre'], correct: 1, explication: 'On écrit E ∈ (AB) et E ∉ [AB].' },
  ],
  conclusionAttendue: 'Par deux points passe une seule droite. Des points sont alignés s’ils sont sur une même droite. Le segment [AB] est la partie de la droite (AB) limitée par A et B ; sa longueur se note AB. Le milieu M de [AB] est sur [AB] et vérifie AM = MB = AB ÷ 2.',
  defis: [
    {
      id: 'six-droites',
      titre: 'Combien de droites ?',
      enonce: 'Trace toutes les droites qui passent par deux des quatre points P, Q, R et S. Combien en trouves-tu ?',
      reussi: (s) => {
        const pts = ['P', 'Q', 'R', 'S'].map((n) => P(s, n)!);
        let n = 0;
        for (let i = 0; i < 4; i += 1) for (let j = i + 1; j < 4; j += 1) if (s.montage.droites.some((d) => passePar(d, pts[i]) && passePar(d, pts[j]))) n += 1;
        return n === 6 ? { ok: true, message: 'Six droites : (PQ), (PR), (PS), (QR), (QS), (RS). Trois des points ne sont jamais alignés.' } : { ok: false, message: `Tu en as tracé ${n} sur 6.` };
      },
    },
    {
      id: 'milieu-compas',
      titre: 'Le milieu sans mesurer',
      enonce: 'Place le milieu de [AB] sans règle graduée ni compas réglé : construis la médiatrice de [AB] au compas.',
      reussi: (s) => {
        const m = milieu(s);
        const mesure = s.mesures.some((x) => x.donnees?.type === 'longueur');
        return m && !mesure ? { ok: true, message: `Bravo : ${m.nom} est le milieu de [AB], trouvé sans mesurer.` } : { ok: false, message: m ? 'Le milieu est placé, mais avec une mesure : recommence sans mesurer.' : 'Le milieu n’est pas encore placé.' };
      },
    },
  ],
  limites: ['La feuille est parfaite : les tracés sont exacts.', 'Un point posé près d’une droite ou d’une intersection s’y accroche.'],
  pistesLibres: ['Place trois points alignés, puis un quatrième qui ne l’est pas.', 'Trace la demi-droite d’origine A passant par B : quels points lui appartiennent ?'],
  exercicesComplementaires: [
    { titre: 'Milieu', enonce: '[KL] mesure 7,4 cm et I est son milieu. Combien mesure KI ?', reponse: '7,4 ÷ 2 = 3,7 cm.' },
    { titre: 'Notations', enonce: 'Que désignent (AB), [AB) et [AB] ?', reponse: 'La droite (AB), la demi-droite d’origine A passant par B, le segment d’extrémités A et B.' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.objets ?? '—', m.donnees?.valeur != null ? `${nombreFr(m.donnees.valeur, 1)} ${m.donnees.unite}` : '—']);
    const m = milieu(s);
    const am = m ? longueur(s, 'A', m.nom)?.donnees?.valeur : null;
    const mb = m ? longueur(s, m.nom, 'B')?.donnees?.valeur : null;
    return { colonnes: ['n°', 'Segment', 'Longueur'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation: am != null && mb != null ? [`AM = ${nombreFr(am, 1)} cm et MB = ${nombreFr(mb, 1)} cm : ${am === mb ? 'M est bien le milieu' : 'M n’est pas exactement au milieu'}.`] : [] };
  },
  figureAttendue: () => ({
    label: 'Figure attendue : droite (AB) passant par C, milieu M de [AB], point D hors de la droite, point E sur (AB) hors de [AB]',
    note: 'Le segment [AB] est la partie de (AB) entre A et B.',
    elements: [
      { t: 'ligne', x1: 5, y1: 105, x2: 215, y2: 15 },
      { t: 'ligne', x1: 40, y1: 90, x2: 135, y2: 49, couleur: '#c0392b' },
      { t: 'point', x: 40, y: 90 },
      { t: 'point', x: 135, y: 49 },
      { t: 'point', x: 87.5, y: 69.5 },
      { t: 'point', x: 190, y: 26 },
      { t: 'point', x: 160, y: 95 },
      { t: 'point', x: 18, y: 99.5 },
      { t: 'texte', x: 36, y: 104, s: 'A' },
      { t: 'texte', x: 132, y: 64, s: 'B' },
      { t: 'texte', x: 84, y: 84, s: 'M' },
      { t: 'texte', x: 188, y: 42, s: 'C' },
      { t: 'texte', x: 164, y: 100, s: 'D' },
      { t: 'texte', x: 14, y: 114, s: 'E' },
    ],
  }),
  montageInitial: (mode, defiId) => montageInitial(mode, defiId),
  boite: (mode, defiId) => (mode === 'defi' && defiId === 'milieu-compas' ? { ajoutables: ['point', 'regle', 'compas'], restrictions: ['sans-mesure'] } : { ajoutables: ['point', 'regle', 'longueur', 'compasMesure', 'compas'], restrictions: [] }),
};
