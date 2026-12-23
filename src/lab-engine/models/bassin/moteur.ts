/** Moteur « bassin versant » branché sur le Scientific Simulation Engine. */
import type { MoteurSimulation } from '../../core/session';
import { ANALYSES, INFO_STATION, STATIONS, VERSION_MODELE_BASSIN, avisJuste, depasse, fumees, impact, valeurs, type Analyse, type Bassin, type Impact, type Source, type Station, type Temps } from './modele';

export interface Diagnostic {
  code: string;
  niveau: 'info' | 'attention' | 'danger';
  message: string;
  composants: string[];
}
export interface ResultatBassin {
  stations: Record<Station, { valeurs: Record<Analyse, number>; impact: Impact }>;
  fumees: number;
  diagnostics: Diagnostic[];
}
export interface MesureBassin {
  station: Station;
  heure: number;
  temps: Temps;
  /** Analyses faites sur l'échantillon ; les autres restent inconnues. */
  valeurs: Partial<Record<Analyse, number>>;
  completes: boolean;
  impact: Impact | null;
  fumees: number;
  /** Avis justes de l'élève sur cet échantillon. */
  avis: number;
  /** Sources en activité, et protégées, au moment du prélèvement. */
  actives: Source[];
  protegees: Source[];
  texte: string;
}

export function resoudreBassin(b: Bassin): ResultatBassin {
  const stations = Object.fromEntries(
    STATIONS.map((s) => {
      const v = valeurs(b, INFO_STATION[s].km);
      return [s, { valeurs: v, impact: impact(v) }];
    }),
  ) as ResultatBassin['stations'];
  return { stations, fumees: fumees(b), diagnostics: [] };
}

export const moteurBassin: MoteurSimulation<Bassin, ResultatBassin, MesureBassin> = {
  id: 'bassin-versant',
  version: VERSION_MODELE_BASSIN,
  resoudre: (montage) => ({ montage, resultat: resoudreBassin(montage), evenements: [] }),
  mesurer: (b, r) => {
    const e = b.echantillon;
    const v = Object.fromEntries(b.faites.map((a) => [a, e!.valeurs[a]])) as Partial<Record<Analyse, number>>;
    const completes = ANALYSES.every((a) => a in v);
    const st = e?.station ?? b.station;
    const alertes = b.faites.filter((a) => depasse(a, e!.valeurs[a])).length;
    return {
      station: st,
      heure: e?.heure ?? b.heure,
      temps: e?.temps ?? b.temps,
      valeurs: v,
      completes,
      impact: completes ? impact(e!.valeurs) : null,
      fumees: e?.fumees ?? r.fumees,
      avis: b.faites.filter((a) => avisJuste(b, a)).length,
      actives: e?.actives ?? [],
      protegees: e?.protegees ?? [],
      texte: e ? `${INFO_STATION[st].nom}, heure ${e.heure} : ${b.faites.length} analyse(s), ${alertes} au-delà de la limite` : `${INFO_STATION[st].nom} : aucun échantillon analysé`,
    };
  },
  echantillon: () => ({}),
  annonce: () => '',
};
