/** Moteur « aires sur plaque quadrillée » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { NOMS, VERSION_MODELE_AIRES, aireExacte, carreaux, perimetre, texteDims, type Aires, type Forme } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}

export interface ResultatAires {
  pleins: number;
  partiels: number;
  /** Périmètre en cm, arrondi au centième. */
  perimetre: number;
  diagnostics: Diagnostic[];
}

export interface MesureAires {
  forme: Forme;
  dims: Record<string, number>;
  double: boolean;
  /** Le comptage des carreaux et le contour étaient affichés au moment de la mesure. */
  compte: boolean;
  contour: boolean;
  pleins: number;
  partiels: number;
  perimetre: number;
  /** Aire exacte de la forme seule, pour corriger les réponses (non affichée). */
  aire: number;
  texte: string;
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const fr = (v: number) => String(r2(v)).replace('.', ',');

export function resoudreAires(a: Aires): ResultatAires {
  const c = carreaux(a);
  const pleins = c.filter((x) => x.etat === 'plein').length;
  const partiels = c.length - pleins;
  const diagnostics: Diagnostic[] = [];
  if (a.quadrillage && partiels > 0) diagnostics.push({ code: 'encadrement', niveau: 'info', message: `Des carreaux sont coupés : l’aire est comprise entre ${pleins} cm² et ${pleins + partiels} cm².`, composants: [] });
  return { pleins, partiels, perimetre: r2(perimetre(a)), diagnostics };
}

export const moteurAires: MoteurSimulation<Aires, ResultatAires, MesureAires> = {
  id: 'aires-quadrillage',
  version: VERSION_MODELE_AIRES,
  resoudre: (montage) => ({ montage, resultat: resoudreAires(montage), evenements: [] }),
  mesurer: (a, r) => ({
    forme: a.forme,
    dims: { ...a.dims },
    double: a.double,
    compte: a.quadrillage,
    contour: a.perimetreVu,
    pleins: r.pleins,
    partiels: r.partiels,
    perimetre: r.perimetre,
    aire: aireExacte(a),
    texte: `${NOMS[a.forme]}${a.double ? ' doublé' : ''} (${texteDims(a)}) : ${r.pleins} carreau(x) entier(s), ${r.partiels} coupé(s), périmètre ${fr(r.perimetre)} cm`,
  }),
  echantillon: () => ({}),
  annonce: () => '',
};
