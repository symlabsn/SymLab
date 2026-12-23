/** Moteur « angles » : ce que l'élève relève sur la planche. */
import type { MoteurSimulation } from '../../core/session';
import * as A from './modele';

export interface ResultatAngles {
  aob: number;
  boc: number;
  aoc: number;
  angles: number[];
  paralleles: boolean;
  diagnostics: never[];
}
export interface MesureAngles {
  station: 'point' | 'secante';
  aob: number;
  boc: number;
  d1: number;
  d2: number;
  s: number;
  angles: number[];
  paire: { n: number[]; relation: A.Relation; mesures: number[] } | null;
  paralleles: boolean;
  texte: string;
}

export const resoudreAngles = (a: A.Angles): ResultatAngles => ({
  aob: a.rayons[1] - a.rayons[0],
  boc: a.rayons[2] - a.rayons[1],
  aoc: a.rayons[2] - a.rayons[0],
  angles: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => A.mesureAngle(a, n)),
  paralleles: A.parallelesOui(a),
  diagnostics: [],
});

function mesurer(a: A.Angles, r: ResultatAngles): MesureAngles {
  const paire = a.paire.length === 2 ? { n: [...a.paire].sort(), relation: A.relationDe(a.paire[0], a.paire[1]), mesures: a.paire.map((n) => A.mesureAngle(a, n)) } : null;
  const point = a.station === 'point';
  const nom = A.nomSomme(r.aoc);
  const texte = point
    ? `AOB = ${r.aob}°, BOC = ${r.boc}°, AOC = ${r.aoc}°${nom ? ` : angles ${nom}` : ''}`
    : `${r.paralleles ? '(d1) et (d2) parallèles' : '(d1) et (d2) non parallèles'}${paire ? ` ; angles ${paire.n.join(' et ')} (${A.NOM_RELATION[paire.relation]}) : ${paire.mesures.map((m) => `${m}°`).join(' et ')}` : ` ; angle 1 : ${r.angles[0]}°, angle 5 : ${r.angles[4]}°`}`;
  return { station: point ? 'point' : 'secante', aob: r.aob, boc: r.boc, d1: a.d1, d2: a.d2, s: a.s, angles: r.angles, paire, paralleles: r.paralleles, texte };
}

export const moteurAngles: MoteurSimulation<A.Angles, ResultatAngles, MesureAngles> = {
  id: 'angles-droites',
  version: A.VERSION_MODELE_ANGLES,
  resoudre: (montage) => ({ montage, resultat: resoudreAngles(montage), evenements: [] }),
  mesurer,
  echantillon: () => ({}),
  annonce: () => '',
};
