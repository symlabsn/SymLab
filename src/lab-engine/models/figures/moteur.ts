/** Moteur « figures mobiles » : mesures de la figure et phrase relevée par l'élève. */
import type { MoteurSimulation } from '../../core/session';
import * as F from './modele';

export interface ResultatFigures {
  noms: string[];
  cotes: { nom: string; valeur: number }[];
  angles: { nom: string; valeur: number }[];
  diagonales: { nom: string; valeur: number }[];
  perimetre: number;
  aire: number;
  hauteur: number | null;
  nature: string;
  quadri: F.AnalyseQuadri | null;
  triangle: F.AnalyseTriangle | null;
  /** Une mesure paraît remarquable sur l'instrument, mais le calcul montre que non. */
  presque: string | null;
  diagnostics: never[];
}

export interface MesureFigures {
  famille: F.Famille;
  variante: F.Variante;
  nature: F.Famille;
  natures: string[];
  points: F.Pt[];
  cotes: number[];
  angles: number[];
  diagonales: number[];
  perimetre: number;
  aire: number;
  hauteur: number | null;
  /** Ce qui était affiché sur la planche au moment du relevé. */
  montrer: F.Affichage[];
  rigide: boolean;
  centre: F.Pt;
  texte: string;
  /** Symétrie : longueurs OA et OA′, A′ bien placé, image montrée, demi-tour joué, figure confondue. */
  symetrie: { oa: number; oa2: number; juste: boolean; image: boolean; tour: boolean; confondue: boolean; figure: F.FigureSym } | null;
}

const NOM_TRIANGLE = { isocele: 'isocèle', equilateral: 'équilatéral', rectangle: 'rectangle' } as const;

export function resoudreFigures(p: F.Planche): ResultatFigures {
  const n = p.points.length;
  const noms = F.NOMS.slice(0, n);
  const tri = n === 3 ? F.analyserTriangle(p.points) : null;
  const quadri = n === 4 ? F.analyserQuadri(p.points) : null;
  const cotes = p.points.map((a, i) => ({ nom: noms[i] + noms[(i + 1) % n], valeur: F.distance(a, p.points[(i + 1) % n]) }));
  const mesuresAngles = quadri ? quadri.angles : tri ? tri.angles : [];
  const angles = mesuresAngles.map((valeur, i) => ({ nom: noms[i], valeur }));
  const diagonales = quadri ? [{ nom: 'AC', valeur: quadri.diagonales[0] }, { nom: 'BD', valeur: quadri.diagonales[1] }] : [];
  let nature: string = F.NOM_FAMILLE[p.famille];
  if (quadri) nature = quadri.croise ? 'quadrilatère croisé' : F.NOM_FAMILLE[F.natureDe(p.points)];
  if (tri) {
    const l = tri.nature.includes('equilateral') ? (['equilateral'] as const) : tri.nature;
    nature = l.length ? `triangle ${l.map((x) => NOM_TRIANGLE[x]).join(' et ')}` : 'triangle quelconque';
  }
  const faux = angles.find((a) => F.lire(a.valeur, 1) === 90 && Math.abs(a.valeur - 90) > 1e-6);
  const bases = quadri && (quadri.paralleles[0] || p.famille === 'trapeze');
  return {
    noms,
    cotes,
    angles,
    diagonales,
    perimetre: F.perimetre(p.points),
    aire: F.aire(p.points),
    hauteur: bases ? F.hauteurBases(p.points).h : null,
    nature,
    quadri,
    triangle: tri,
    presque: faux ? `L’angle ${faux.nom} paraît droit au rapporteur, mais il mesure ${F.nf(faux.valeur, 2)}°. Active « Caler sur le quadrillage » pour être précis.` : null,
    diagnostics: [],
  };
}

function mesurer(p: F.Planche, r: ResultatFigures): MesureFigures {
  const nature = p.points.length === 4 ? F.natureDe(p.points) : p.famille;
  const sym = p.famille === 'symetrie';
  const oa = F.distance(p.centre, p.points[0]);
  const juste = F.essaiJuste(p);
  const symetrie = sym ? { oa, oa2: F.distance(p.centre, p.essai), juste, image: p.image, tour: p.tour, confondue: F.aCentreDeSymetrie(p.points, p.centre), figure: p.figure } : null;
  const texte = sym
    ? `OA = ${F.cm(oa)} et OA′ = ${F.cm(symetrie!.oa2)}${juste ? ' : A′ est le symétrique de A' : ' : A′ n’est pas le symétrique de A'}${p.image ? ' ; image tracée' : ''}`
    : `${r.nature} : ${r.cotes.map((c) => `${c.nom} = ${F.cm(c.valeur)}`).join(', ')} ; angles ${r.angles.map((a) => F.deg(a.valeur)).join(', ')}`;
  return {
    famille: p.famille,
    variante: p.variante,
    nature,
    natures: r.quadri?.natures ?? r.triangle?.nature ?? [],
    points: p.points,
    cotes: r.cotes.map((c) => c.valeur),
    angles: r.angles.map((a) => a.valeur),
    diagonales: r.diagonales.map((d) => d.valeur),
    perimetre: r.perimetre,
    aire: r.aire,
    hauteur: r.hauteur,
    montrer: p.montrer,
    rigide: p.rigide,
    centre: p.centre,
    texte,
    symetrie,
  };
}

export const moteurFigures: MoteurSimulation<F.Planche, ResultatFigures, MesureFigures> = {
  id: 'figures-mobiles',
  version: F.VERSION_MODELE_FIGURES,
  resoudre: (montage) => ({ montage, resultat: resoudreFigures(montage), evenements: [] }),
  mesurer,
  echantillon: () => ({}),
  annonce: () => '',
};
