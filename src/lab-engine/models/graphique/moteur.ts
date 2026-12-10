/** Moteur « du tableau au graphique » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { VERSION_MODELE_GRAPHIQUE, alignesOrigine, juste, valeur, type Grandeur, type Graphique, type Pt } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatGraphique {
  perimetre: number;
  aire: number;
  justes: Record<Grandeur, number>;
  faux: Record<Grandeur, number>;
  diagnostics: Diagnostic[];
}
export interface MesureGraphique {
  cote: number;
  perimetre: number;
  aire: number;
  pasY: number;
  points: Record<Grandeur, (Pt & { juste: boolean })[]>;
  alignes: Record<Grandeur, boolean | null>;
  texte: string;
}

const fr = (x: number) => String(x).replace('.', ',');
const compte = (g: Graphique, gr: Grandeur, ok: boolean) => g.points[gr].filter((p) => juste(gr, p) === ok).length;

export function resoudreGraphique(g: Graphique): ResultatGraphique {
  const faux = { perimetre: compte(g, 'perimetre', false), aire: compte(g, 'aire', false) };
  return {
    perimetre: valeur('perimetre', g.cote),
    aire: valeur('aire', g.cote),
    justes: { perimetre: compte(g, 'perimetre', true), aire: compte(g, 'aire', true) },
    faux,
    diagnostics: faux.perimetre + faux.aire ? [{ code: 'point-faux', niveau: 'attention', message: `${faux.perimetre + faux.aire} point(s) ne correspondent pas au tableau (en rouge).`, composants: ['repere-gradue'] }] : [],
  };
}

export const moteurGraphique: MoteurSimulation<Graphique, ResultatGraphique, MesureGraphique> = {
  id: 'tableau-graphique',
  version: VERSION_MODELE_GRAPHIQUE,
  resoudre: (montage) => ({ montage, resultat: resoudreGraphique(montage), evenements: [] }),
  mesurer: (g, r) => {
    const pts = (gr: Grandeur) => g.points[gr].map((p) => ({ ...p, juste: juste(gr, p) }));
    const al = (gr: Grandeur) => alignesOrigine(g.points[gr].filter((p) => juste(gr, p)));
    return {
      cote: g.cote,
      perimetre: r.perimetre,
      aire: r.aire,
      pasY: g.pasY,
      points: { perimetre: pts('perimetre'), aire: pts('aire') },
      alignes: { perimetre: al('perimetre'), aire: al('aire') },
      texte: `côté ${fr(g.cote)} cm : périmètre ${fr(r.perimetre)} cm, aire ${fr(r.aire)} cm² ; points justes : ${r.justes.aire} (aire), ${r.justes.perimetre} (périmètre)`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
