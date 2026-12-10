/**
 * Mathématiques 6e, chapitre G3 « Droites perpendiculaires et droites parallèles » (référentiel
 * `maths-6e`, fascicule ADEM 6e v10.17). Atelier de constructions : tracer à l'œil puis vérifier
 * au rapporteur, tracer à l'équerre, tracer une parallèle, mesurer une distance, construire une
 * médiatrice au compas. Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import type { Figure, Point } from '../models/geometrie/modele';
import { passePar, sontParalleles, sontPerpendiculaires } from '../models/geometrie/modele';
import type { MesureGeometrie, ResultatGeometrie } from '../models/geometrie/moteur';
import { nombreFr } from '../core/unites';

export type EtatGeometrie = EtatSession<Figure, ResultatGeometrie, MesureGeometrie>;

const D_ENONCE = { id: 'd', nom: '(d)', x: 1.5, y: 8.2, dx: 0.96, dy: -0.28, outil: 'enonce' as const, appuis: [], fixe: true };
const pt = (id: string, x: number, y: number): Point => ({ id, nom: id, x, y, fixe: true });

function montageInitial(mode: string, defiId: string | null): Figure {
  const base = { cercles: [], instrument: null, outilsUtilises: [], compteur: 0 };
  if (mode === 'defi' && defiId === 'mediatrice') {
    return { ...base, points: [pt('E', 5.5, 4.5), pt('F', 11.5, 6)], droites: [] };
  }
  if (mode === 'defi' && defiId === 'parallele-equerre') {
    return { ...base, points: [pt('C', 9, 2.2)], droites: [D_ENONCE] };
  }
  return { ...base, points: [pt('A', 6.5, 2.2), pt('B', 13, 3.4)], droites: [D_ENONCE] };
}

const droites = (s: EtatGeometrie) => s.montage.droites;
const P = (s: EtatGeometrie, nom: string) => s.montage.points.find((p) => p.nom === nom) ?? null;
const D = (s: EtatGeometrie) => s.montage.droites.find((d) => d.id === 'd') ?? null;
const mesuresAngle = (s: EtatGeometrie) => s.mesures.filter((m) => m.donnees?.type === 'angle' && m.donnees.valeur !== null);

/** Droite tracée à la règle seule, passant par A (la tentative « à l'œil »). */
const droiteOeil = (s: EtatGeometrie) => {
  const A = P(s, 'A');
  return A ? (droites(s).find((d) => d.outil === 'regle' && passePar(d, A)) ?? null) : null;
};
const mesureOeil = (s: EtatGeometrie) => {
  const o = droiteOeil(s);
  return o ? (mesuresAngle(s).find((m) => m.donnees!.objets.includes(o.nom) && m.donnees!.objets.includes('(d)')) ?? null) : null;
};
const perpendiculaireEquerre = (s: EtatGeometrie) => {
  const A = P(s, 'A');
  const d = D(s);
  return A && d ? (droites(s).find((x) => x.outil === 'equerre' && passePar(x, A) && sontPerpendiculaires(x, d)) ?? null) : null;
};
const paralleleParB = (s: EtatGeometrie) => {
  const B = P(s, 'B');
  const d = D(s);
  return B && d ? (droites(s).find((x) => x.id !== 'd' && passePar(x, B) && sontParalleles(x, d)) ?? null) : null;
};

export const perpendiculaires6e: DefinitionExperience<Figure, ResultatGeometrie, MesureGeometrie> = {
  id: 'perpendiculaires-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'constructions-geometriques',
  modele: { id: 'constructions-geometriques', version: '1.0.0', documentation: 'docs/lab/modeles/constructions-geometriques.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:G3',
  chapitreTitre: 'G3 · Droites perpendiculaires et droites parallèles',
  chapitreUrl: '/bibliotheque/6e/mathematiques/g3-droites-perpendiculaires-et-droites-paralleles',
  titre: 'Tracer des perpendiculaires et des parallèles',
  dureeMinutes: 40,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment être sûr que deux droites sont perpendiculaires ou parallèles, et comment les tracer ?',
  objectifs: [
    'Reconnaître, à l’aide du rapporteur, deux droites perpendiculaires.',
    'Tracer à l’équerre la perpendiculaire à une droite passant par un point.',
    'Tracer à la règle et à l’équerre la parallèle à une droite passant par un point.',
    'Mesurer la distance d’un point à une droite.',
    'Utiliser les deux propriétés des droites perpendiculaires et parallèles.',
  ],
  competences: ['Utiliser les instruments de géométrie avec précision', 'Contrôler un tracé par une mesure', 'Raisonner avec une propriété'],
  prerequis: ['Point, droite, segment et leurs notations', 'Utiliser une règle graduée'],
  materiel: [
    { equipement: 'regle', quantite: 1, role: 'Tracer une droite par deux points ; mesurer une longueur au millimètre.' },
    { equipement: 'equerre', quantite: 1, role: 'Tracer des perpendiculaires et vérifier les angles droits.' },
    { equipement: 'rapporteur', quantite: 1, role: 'Mesurer l’angle de deux droites au degré.' },
    { equipement: 'compas', quantite: 1, role: 'Tracer des cercles (médiatrice, défi).' },
  ],
  securite: ['La pointe du compas pique : manipule-le fermé en dehors des tracés (en classe).'],
  hypothese: {
    question: 'Une droite tracée « à l’œil » qui semble perpendiculaire à (d) l’est-elle vraiment ?',
    propositions: ['Oui, si elle paraît bien droite.', 'Pas forcément : il faut vérifier avec un instrument.'],
  },
  protocole: [
    { id: 'instruments', titre: 'Découvre les instruments', consigne: 'Touche la règle, l’équerre, le compas et le rapporteur dans la trousse pour lire leur mode d’emploi.', aide: 'Leur présentation s’affiche dans le panneau Réglages.', fait: (s) => ['regle', 'equerre', 'compas', 'rapporteur'].every((x) => s.vus.includes(x)) },
    { id: 'oeil', titre: 'Trace à l’œil', consigne: 'Avec l’outil « Point », place un point sous A, là où tu crois que tombe la perpendiculaire à (d). Avec la règle, trace la droite qui passe par A et ce point.', aide: 'Outil Point : touche la feuille. Outil Règle : touche A, puis ton point.', fait: (s) => droiteOeil(s) !== null },
    { id: 'verifier', titre: 'Vérifie au rapporteur', consigne: 'Avec le rapporteur, touche (d) puis ta droite. Lis l’angle et enregistre la mesure.', aide: 'Le rapporteur se pose au point où les deux droites se coupent.', fait: (s) => mesureOeil(s) !== null },
    { id: 'equerre', titre: 'Trace à l’équerre', consigne: 'Avec l’équerre, touche (d) puis le point A : la perpendiculaire à (d) passant par A est tracée.', aide: 'L’équerre glisse le long de (d) jusqu’à A.', fait: (s) => perpendiculaireEquerre(s) !== null },
    { id: 'angle-droit', titre: 'Contrôle l’angle droit', consigne: 'Mesure au rapporteur l’angle entre (d) et la perpendiculaire tracée à l’équerre, puis enregistre.', aide: 'Tu dois lire 90°.', fait: (s) => { const p = perpendiculaireEquerre(s); return !!p && mesuresAngle(s).some((m) => m.donnees!.valeur === 90 && m.donnees!.objets.includes(p.nom) && m.donnees!.objets.includes('(d)')); } },
    { id: 'parallele', titre: 'Trace une parallèle', consigne: 'Avec l’outil « Parallèle » (règle et équerre), touche (d) puis B : la parallèle à (d) passant par B est tracée.', aide: 'En classe, on fait glisser l’équerre le long de la règle.', fait: (s) => paralleleParB(s) !== null },
    { id: 'propriete', titre: 'Observe une propriété', consigne: 'Mesure l’angle entre la parallèle passant par B et la perpendiculaire passant par A, puis enregistre.', aide: 'Si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre.', fait: (s) => { const a = perpendiculaireEquerre(s); const b = paralleleParB(s); return !!a && !!b && mesuresAngle(s).some((m) => m.donnees!.valeur === 90 && m.donnees!.objets.includes(a.nom) && m.donnees!.objets.includes(b.nom)); } },
    { id: 'distance', titre: 'Mesure une distance', consigne: 'Avec l’outil « Distance », touche A puis (d) : lis la distance de A à (d) et enregistre-la.', aide: 'C’est la longueur du segment qui va de A au pied de la perpendiculaire.', fait: (s) => s.mesures.some((m) => m.donnees?.type === 'distance' && m.donnees.objets === 'A et (d)') },
  ],
  questions: [
    { id: 'angle-oeil', question: 'Quel angle as-tu lu entre (d) et ta droite tracée à l’œil ?', type: 'nombre', unite: '°', tolerance: 0.001, attendu: (s) => mesureOeil(s)?.donnees?.valeur ?? null, explication: 'Si tu ne lis pas exactement 90°, les droites ne sont pas perpendiculaires : l’œil ne suffit pas.' },
    { id: 'prop1', question: 'Deux droites perpendiculaires à une même droite sont…', type: 'choix', options: ['sécantes', 'parallèles entre elles', 'perpendiculaires entre elles'], correct: 1, explication: 'Propriété 1 : si (d₁) ⊥ (Δ) et (d₂) ⊥ (Δ), alors (d₁) // (d₂).' },
    { id: 'prop2', question: 'Si deux droites sont parallèles, une droite perpendiculaire à l’une est…', type: 'choix', options: ['parallèle à l’autre', 'perpendiculaire à l’autre', 'sans lien avec l’autre'], correct: 1, explication: 'Propriété 2 : si (d₁) // (d₂) et (Δ) ⊥ (d₁), alors (Δ) ⊥ (d₂).' },
    { id: 'distance', question: 'Quelle distance as-tu mesurée entre A et (d) ?', type: 'nombre', unite: 'cm', tolerance: 0.001, attendu: (s) => s.mesures.find((m) => m.donnees?.type === 'distance' && m.donnees.objets === 'A et (d)')?.donnees?.valeur ?? null, explication: 'La distance d’un point à une droite se mesure sur la perpendiculaire : c’est la plus courte de toutes les distances entre A et un point de (d).' },
  ],
  conclusionAttendue: 'Deux droites sont perpendiculaires quand elles se coupent en formant un angle droit (90°) ; seule une vérification à l’équerre ou au rapporteur le garantit. Deux perpendiculaires à une même droite sont parallèles, et une perpendiculaire à l’une de deux parallèles est perpendiculaire à l’autre.',
  defis: [
    { id: 'parallele-equerre', titre: 'Une parallèle avec l’équerre seule', enonce: 'Trace la parallèle à (d) passant par C sans l’outil « Parallèle » : utilise deux fois l’équerre (propriété 1).', reussi: (s) => { const C = P(s, 'C'); const d = D(s); const ok = !!C && !!d && droites(s).some((x) => x.id !== 'd' && passePar(x, C) && sontParalleles(x, d)); const triche = s.montage.outilsUtilises.includes('parallele'); return ok && !triche ? { ok: true, message: 'Bravo : deux perpendiculaires à une même droite sont parallèles.' } : { ok: false, message: triche ? 'L’outil « Parallèle » a été utilisé : recommence avec l’équerre seulement.' : 'Il n’y a pas encore de parallèle à (d) passant par C.' }; } },
    { id: 'mediatrice', titre: 'La médiatrice au compas', enonce: 'Construis la médiatrice de [EF] avec le compas et la règle : deux cercles de même rayon, centrés en E et en F, puis la droite qui passe par leurs deux points communs.', reussi: (s) => { const E = P(s, 'E'); const F = P(s, 'F'); if (!E || !F) return { ok: false, message: '' }; const M = { x: (E.x + F.x) / 2, y: (E.y + F.y) / 2 }; const ef = { id: 'ef', nom: '', x: E.x, y: E.y, dx: (F.x - E.x) / Math.hypot(F.x - E.x, F.y - E.y), dy: (F.y - E.y) / Math.hypot(F.x - E.x, F.y - E.y), outil: 'enonce' as const, appuis: [] }; const ok = droites(s).some((x) => x.outil === 'regle' && distanceOk(x, M) && sontPerpendiculairesApprox(x, ef)); const compas = s.montage.outilsUtilises.includes('compas'); return ok && compas ? { ok: true, message: `Médiatrice construite : elle coupe [EF] en son milieu, à ${nombreFr(Math.hypot(F.x - E.x, F.y - E.y) / 2, 1)} cm de E et de F.` } : { ok: false, message: compas ? 'Trace à la règle la droite qui passe par les deux points communs des cercles.' : 'Commence par les deux cercles, au compas.' }; } },
  ],
  limites: [
    'La feuille est parfaite : les instruments du modèle tracent exactement, sans épaisseur de trait.',
    'La règle se lit au millimètre et le rapporteur au degré, comme en classe.',
    'Les points se placent en touchant la feuille ; près d’une droite ou d’une intersection, ils s’y accrochent.',
  ],
  pistesLibres: [
    'Trace deux perpendiculaires à (d) et vérifie qu’elles sont parallèles.',
    'Place un point sur (d), puis trace la perpendiculaire à (d) en ce point.',
    'Construis la médiatrice de [AB] au compas, puis mesure les distances de l’un de ses points à A et à B.',
  ],
  exercicesComplementaires: [
    { titre: 'Programme de construction', enonce: 'Trace une droite (Δ) et place un point M hors de (Δ). Trace la perpendiculaire (d₁) à (Δ) passant par M, puis la perpendiculaire (d₂) à (d₁) passant par M. Que dire de (Δ) et (d₂) ?', reponse: '(Δ) et (d₂) sont toutes deux perpendiculaires à (d₁) : elles sont parallèles (propriété 1).' },
    { titre: 'Distance', enonce: 'H est le pied de la perpendiculaire à (d) passant par A, et K un autre point de (d). Compare AH et AK.', reponse: 'AH < AK : la distance de A à (d) est la plus courte.' },
  ],
  analyse: (s) => {
    const lignes = s.mesures.map((m) => [String(m.n), m.donnees?.type === 'angle' ? 'Angle (rapporteur)' : m.donnees?.type === 'distance' ? 'Distance à une droite' : 'Longueur (règle)', m.donnees?.objets ?? '—', m.donnees ? (m.donnees.valeur === null ? 'pas d’angle' : `${nombreFr(m.donnees.valeur, m.donnees.unite === '°' ? 0 : 1)} ${m.donnees.unite}`) : '—']);
    const interpretation: string[] = [];
    const o = mesureOeil(s);
    if (o?.donnees?.valeur !== undefined && o.donnees.valeur !== null) interpretation.push(o.donnees.valeur === 90 ? 'Ta droite tracée à l’œil fait 90° au degré près : bien vu, mais seule l’équerre garantit l’angle droit.' : `Ta droite tracée à l’œil fait ${o.donnees.valeur}° avec (d) : elle n’est pas perpendiculaire.`);
    if (mesuresAngle(s).some((m) => m.donnees!.valeur === 90)) interpretation.push('Les tracés à l’équerre donnent un angle droit : 90° au rapporteur.');
    return { colonnes: ['n°', 'Mesure', 'Objets', 'Lecture'], lignes, axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } }, series: [], interpretation };
  },
  montageInitial: (mode, defiId) => montageInitial(mode, defiId),
  boite: (mode, defiId) => {
    const tous = ['point', 'regle', 'equerre', 'parallele', 'compas', 'longueur', 'rapporteur', 'distance'];
    if (mode === 'defi' && defiId === 'parallele-equerre') return { ajoutables: tous.filter((x) => x !== 'parallele'), restrictions: ['sans-parallele'] };
    if (mode === 'defi' && defiId === 'mediatrice') return { ajoutables: tous.filter((x) => x !== 'equerre' && x !== 'parallele'), restrictions: ['sans-equerre'] };
    return { ajoutables: tous, restrictions: [] };
  },
};

const distanceOk = (d: { x: number; y: number; dx: number; dy: number }, M: { x: number; y: number }) => Math.abs((M.x - d.x) * d.dy - (M.y - d.y) * d.dx) < 0.05;
const sontPerpendiculairesApprox = (a: { dx: number; dy: number }, b: { dx: number; dy: number }) => Math.abs(a.dx * b.dx + a.dy * b.dy) < 0.01;
