/** Moteur « roches sédimentaires » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { GRAINS, TYPES_GRAIN, VERSION_MODELE_SEDIMENTS, ZONES, couche, empiler, estRoche, originesJustes, roche, sablesJustes, testsDe, trier, typeGrain, usure, vitesse, type Agent, type Classe, type Depot, type IdRoche, type Poste, type Sediments, type Strate, type TypeCouche, type TypeGrain } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatSediments {
  depots: Record<Classe, Depot>;
  /** Vitesse de l'eau (m/s) au milieu de chaque zone. */
  vitesses: number[];
  usure: number;
  type: TypeGrain;
  strates: Strate[];
  roche: boolean;
  diagnostics: Diagnostic[];
}
export interface MesureSediments {
  poste: Poste;
  debit: number;
  pente: number;
  lache: boolean;
  depots: Record<Classe, Depot>;
  vitesses: number[];
  agent: Agent;
  km: number;
  type: TypeGrain;
  sablesJustes: number;
  pile: TypeCouche[];
  enfoui: number;
  enRoche: boolean;
  epaisseur: number;
  roche: IdRoche;
  tests: number;
  originesJustes: boolean;
  texte: string;
}
const arrondi = (x: number, n = 1) => Math.round(x * 10 ** n) / 10 ** n;
const fr = (x: number) => x.toLocaleString('fr-FR');
export const resoudreSediments = (s: Sediments): ResultatSediments => ({
  depots: trier(s.debit, s.pente),
  vitesses: ZONES.map((z) => vitesse(s.debit, s.pente, (z.de + Math.min(1, z.a)) / 2)),
  usure: usure(s.agent, s.km),
  type: typeGrain(s.agent, s.km),
  strates: empiler(s.pile, s.enfoui),
  roche: estRoche(s.enfoui),
  diagnostics: [],
});
export const nomZone = (id: string) => ZONES.find((z) => z.id === id)!.nom.toLowerCase();
export const moteurSediments: MoteurSimulation<Sediments, ResultatSediments, MesureSediments> = {
  id: 'roches-sedimentaires',
  version: VERSION_MODELE_SEDIMENTS,
  resoudre: (montage) => ({ montage, resultat: resoudreSediments(montage), evenements: [] }),
  mesurer: (s, r) => {
    const noms = s.pile.map((t) => (r.roche ? couche(t).roche : couche(t).depot));
    const texte = {
      voyage: `Débit ${fr(s.debit)} m³/s, pente ${fr(s.pente)} % : ${s.lache ? GRAINS.map((g) => `${g.nom.toLowerCase()} ${nomZone(r.depots[g.id].zone)}`).join(', ') : 'grains non lâchés'}`,
      grains: `Grain après ${fr(s.km)} km dans ${s.agent === 'eau' ? 'l’eau' : 'le vent'} : ${TYPES_GRAIN[r.type].nom.toLowerCase()} ; ${sablesJustes(s)} sable${sablesJustes(s) > 1 ? 's' : ''} reconnu${sablesJustes(s) > 1 ? 's' : ''} sur 3`,
      bassin: s.pile.length ? `De la base au sommet : ${noms.join(', ')} ; enfouissement ${fr(s.enfoui)} m` : 'Bassin vide',
      roches: `${roche(s.roche).nom} : ${testsDe(s, s.roche).length} test${testsDe(s, s.roche).length > 1 ? 's' : ''} sur 4`,
    }[s.poste];
    return {
      poste: s.poste,
      debit: s.debit,
      pente: s.pente,
      lache: s.lache,
      depots: Object.fromEntries(GRAINS.map((g) => [g.id, { ...r.depots[g.id], s: arrondi(r.depots[g.id].s, 3) }])) as Record<Classe, Depot>,
      vitesses: r.vitesses.map((v) => arrondi(v, v < 0.1 ? 3 : 1)),
      agent: s.agent,
      km: s.km,
      type: r.type,
      sablesJustes: sablesJustes(s),
      pile: s.pile,
      enfoui: s.enfoui,
      enRoche: r.roche,
      epaisseur: arrondi(r.strates.at(-1)?.a ?? 0),
      roche: s.roche,
      tests: s.faits.length,
      originesJustes: originesJustes(s),
      texte,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
