/** Moteur « pavé droit » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { FACES, VERSION_MODELE_PAVE, capacite, dimensionsFace, type Pave } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatPave {
  faces: number;
  aretes: number;
  sommets: number;
  /** Aire du patron (cm²), somme des aires des six faces. */
  airePatron: number;
  pleine: boolean;
  /** Cubes par couche et nombre de couches complètes. */
  parCouche: number;
  couches: number;
  diagnostics: Diagnostic[];
}

/** Observation enregistrée : dimensions et cubes comptés. Le volume est le nombre de cubes d'une boîte pleine. */
export interface MesurePave {
  L: number;
  l: number;
  h: number;
  cubes: number;
  pleine: boolean;
  airePatron: number;
  texte: string;
}

export function resoudrePave(p: Pave): ResultatPave {
  const airePatron = FACES.reduce((s, f) => {
    const [a, b] = dimensionsFace(p, f);
    return s + a * b;
  }, 0);
  const parCouche = p.L * p.l;
  const diagnostics: Diagnostic[] = [];
  if (p.depliage > 0 && p.depliage < 1) diagnostics.push({ code: 'mi-deplie', niveau: 'info', message: 'La boîte est à moitié dépliée : va jusqu’au bout pour voir le patron à plat.', composants: [] });
  if (p.cubes > 0 && p.cubes < capacite(p) && p.cubes % parCouche === 0) diagnostics.push({ code: 'couche-pleine', niveau: 'info', message: `Couche complète : ${parCouche} cubes par couche (${p.L} × ${p.l}).`, composants: [] });
  return { faces: 6, aretes: 12, sommets: 8, airePatron, pleine: p.cubes === capacite(p), parCouche, couches: Math.floor(p.cubes / parCouche), diagnostics };
}

export const moteurPave: MoteurSimulation<Pave, ResultatPave, MesurePave> = {
  id: 'pave-droit',
  version: VERSION_MODELE_PAVE,
  resoudre: (montage) => ({ montage, resultat: resoudrePave(montage), evenements: [] }),
  mesurer: (p, r) => ({
    L: p.L,
    l: p.l,
    h: p.h,
    cubes: p.cubes,
    pleine: r.pleine,
    airePatron: r.airePatron,
    texte: `pavé ${p.L} × ${p.l} × ${p.h} cm : ${p.cubes} cube(s)${r.pleine ? ', boîte pleine' : ''}`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};
